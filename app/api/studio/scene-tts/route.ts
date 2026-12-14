import crypto from 'node:crypto';
import { NextRequest, NextResponse } from 'next/server';
import { mp3DurationSeconds } from '@/app/src/lib/narration/mp3';
import { toSpeech } from '@/app/src/lib/narration/speech';
import { estimateChunkStarts } from '@/app/src/lib/narration/timing';
import {
  buildSyncCuesFromNarration,
  splitTurkishSentences,
} from '@/app/studio/engine/sceneGenerator';
import { SentenceTiming } from '@/app/studio/types/scenePlan';

const AZURE_OUTPUT_FORMAT = 'audio-24khz-48kbitrate-mono-mp3';
const DEFAULT_AZURE_VOICE = 'tr-TR-AhmetNeural';
const GEMINI_TTS_MODEL = 'gemini-2.5-flash-preview-tts';
const GEMINI_SAMPLE_RATE = 24000;

const escapeXml = (s: string) =>
  s
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');

async function synthesizeAzureSentence(
  text: string,
  key: string,
  region: string,
  voice: string
): Promise<Uint8Array> {
  const silence =
    '<mstts:silence type="Leading-exact" value="0ms"/><mstts:silence type="Tailing-exact" value="220ms"/>';
  const ssml = `<speak version="1.0" xmlns="http://www.w3.org/2001/10/synthesis" xmlns:mstts="https://www.w3.org/2001/mstts" xml:lang="tr-TR"><voice name="${escapeXml(voice)}">${silence}${escapeXml(text)}</voice></speak>`;

  const res = await fetch(`https://${region}.tts.speech.microsoft.com/cognitiveservices/v1`, {
    method: 'POST',
    headers: {
      'Ocp-Apim-Subscription-Key': key,
      'Content-Type': 'application/ssml+xml',
      'X-Microsoft-OutputFormat': AZURE_OUTPUT_FORMAT,
      'User-Agent': 'derstakip-scene-tts',
    },
    body: ssml,
    cache: 'no-store',
  });

  if (!res.ok) {
    const err = await res.text();
    throw new Error(`Azure TTS ${res.status}: ${err.slice(0, 260)}`);
  }

  return new Uint8Array(await res.arrayBuffer());
}

function createWavFromPcm16(pcmData: Uint8Array, sampleRate = GEMINI_SAMPLE_RATE): Uint8Array {
  const headerSize = 44;
  const wav = new Uint8Array(headerSize + pcmData.length);
  const view = new DataView(wav.buffer);
  const writeStr = (offset: number, str: string) => {
    for (let i = 0; i < str.length; i++) wav[offset + i] = str.charCodeAt(i);
  };
  writeStr(0, 'RIFF');
  view.setUint32(4, 36 + pcmData.length, true);
  writeStr(8, 'WAVE');
  writeStr(12, 'fmt ');
  view.setUint32(16, 16, true);
  view.setUint16(20, 1, true);
  view.setUint16(22, 1, true);
  view.setUint32(24, sampleRate, true);
  view.setUint32(28, sampleRate * 2, true);
  view.setUint16(32, 2, true);
  view.setUint16(34, 16, true);
  writeStr(36, 'data');
  view.setUint32(40, pcmData.length, true);
  wav.set(pcmData, headerSize);
  return wav;
}

async function synthesizeGeminiWholeScene(
  text: string,
  apiKey: string,
  voiceName: string
): Promise<{ wav: Uint8Array; durationSec: number }> {
  const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/${GEMINI_TTS_MODEL}:generateContent?key=${encodeURIComponent(apiKey)}`;
  const prompt = `Sınıfta ders anlatan sıcak, akıcı ve anlaşılır bir öğretmen gibi Türkçe oku:\n\n${text}`;
  const res = await fetch(endpoint, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      contents: [{ parts: [{ text: prompt }] }],
      generationConfig: {
        responseModalities: ['AUDIO'],
        speechConfig: {
          voiceConfig: {
            prebuiltVoiceConfig: { voiceName },
          },
        },
      },
    }),
    cache: 'no-store',
  });

  if (!res.ok) {
    const err = await res.text();
    throw new Error(`Gemini TTS ${res.status}: ${err.slice(0, 320)}`);
  }

  const json = await res.json();
  const part = json?.candidates?.[0]?.content?.parts?.find(
    (p: { inlineData?: { data?: string } }) => p?.inlineData?.data
  );
  if (!part?.inlineData?.data) {
    throw new Error('Gemini TTS ses verisi döndürmedi.');
  }

  const rawBytes = Uint8Array.from(Buffer.from(part.inlineData.data, 'base64'));
  const mime: string = part.inlineData.mimeType || '';
  const isWav = mime.includes('wav') || (rawBytes[0] === 0x52 && rawBytes[1] === 0x49);
  const pcm = isWav ? rawBytes.slice(44) : rawBytes;
  const padBytes = Math.round(GEMINI_SAMPLE_RATE * 0.25) * 2;
  const padded = new Uint8Array(pcm.length + padBytes);
  padded.set(pcm, 0);
  const durationSec = padded.length / (GEMINI_SAMPLE_RATE * 2);
  return { wav: createWavFromPcm16(padded), durationSec };
}

export async function POST(request: NextRequest) {
  try {
    const body = (await request.json()) as {
      sceneId?: string;
      narrationText?: string;
      provider?: 'azure' | 'gemini';
      voice?: string;
      onScreenTexts?: string[];
      highlights?: string[];
      existingHash?: string;
      force?: boolean;
    };

    const rawNarration = (body.narrationText || '').trim();
    if (!rawNarration) {
      return NextResponse.json({ error: 'Seslendirilecek anlatım metni boş olamaz.' }, { status: 400 });
    }

    const azureKey = process.env.AZURE_SPEECH_KEY;
    const azureRegion = process.env.AZURE_SPEECH_REGION;
    const geminiKey =
      process.env.GEMINI_API_KEY_VIDEOSES1 ||
      process.env.GEMINI_API_KEY ||
      process.env.GOOGLE_AI_API_KEY;

    const requestedProvider = body.provider || (azureKey && azureRegion ? 'azure' : 'gemini');
    const voice =
      body.voice ||
      (requestedProvider === 'azure' ? DEFAULT_AZURE_VOICE : 'Kore');

    // Convert formulas, symbols and abbreviations into natural spoken Turkish
    const spokenText = toSpeech(rawNarration);
    const textHash = crypto
      .createHash('sha256')
      .update(`${requestedProvider}:${voice}:${spokenText}`)
      .digest('hex')
      .slice(0, 16);

    // Avoid redundant TTS API calls when scene narration & voice have not changed
    if (!body.force && body.existingHash && body.existingHash === textHash) {
      return NextResponse.json({
        skipped: true,
        textHash,
        message: 'Sahne metni değişmediği için mevcut ses önbelleği korundu.',
      });
    }

    const rawSentences = splitTurkishSentences(rawNarration);
    const sentences = rawSentences.length > 0 ? rawSentences : [rawNarration];
    const onScreenTexts = Array.isArray(body.onScreenTexts) ? body.onScreenTexts : [];
    const highlights = Array.isArray(body.highlights) ? body.highlights : [];

    // 1) Azure Neural TTS: sentence-by-sentence exact measured timing
    if (requestedProvider === 'azure') {
      if (!azureKey || !azureRegion) {
        return NextResponse.json(
          {
            configured: false,
            error:
              'Azure Speech anahtarları (AZURE_SPEECH_KEY / AZURE_SPEECH_REGION) tanımlı değil.',
          },
          { status: 501 }
        );
      }

      const buffers: Uint8Array[] = [];
      const sentenceTimings: SentenceTiming[] = [];
      let cursorSec = 0;

      for (let i = 0; i < sentences.length; i++) {
        const displaySentence = sentences[i];
        const spokenSentence = toSpeech(displaySentence);
        const mp3 = await synthesizeAzureSentence(spokenSentence, azureKey, azureRegion, voice);
        const dur = mp3DurationSeconds(mp3);
        const startSec = Number(cursorSec.toFixed(2));
        const endSec = Number((cursorSec + dur).toFixed(2));
        sentenceTimings.push({
          index: i,
          text: displaySentence,
          startSec,
          endSec,
          timingMode: 'measured',
        });
        buffers.push(mp3);
        cursorSec += dur;
      }

      const totalLength = buffers.reduce((acc, b) => acc + b.length, 0);
      const merged = new Uint8Array(totalLength);
      let offset = 0;
      for (const b of buffers) {
        merged.set(b, offset);
        offset += b.length;
      }

      const durationSec = Number(cursorSec.toFixed(2));
      const syncCues = buildSyncCuesFromNarration(
        rawNarration,
        onScreenTexts,
        highlights,
        durationSec,
        sentenceTimings
      );

      return NextResponse.json({
        configured: true,
        skipped: false,
        provider: 'azure',
        voice,
        textHash,
        mimeType: 'audio/mpeg',
        audioBase64: Buffer.from(merged).toString('base64'),
        durationSec,
        timingSource: 'measured',
        sentenceTimings,
        syncCues,
        message: `Azure Neural TTS (${voice}) ile ${sentences.length} cümle kesin zamanlamayla seslendirildi (${durationSec} sn).`,
      });
    }

    // 2) Gemini TTS fallback (single call per scene, weighted estimated sentence timings)
    if (!geminiKey) {
      return NextResponse.json(
        {
          configured: false,
          error: 'GEMINI_API_KEY veya AZURE_SPEECH_KEY tanımlı değil.',
        },
        { status: 501 }
      );
    }

    const { wav, durationSec: rawDur } = await synthesizeGeminiWholeScene(
      spokenText,
      geminiKey,
      voice
    );
    const durationSec = Number(rawDur.toFixed(2));
    const spokenSentences = sentences.map((s) => toSpeech(s));
    const starts = estimateChunkStarts(spokenSentences, durationSec, 0.25);

    const sentenceTimings: SentenceTiming[] = sentences.map((s, idx) => ({
      index: idx,
      text: s,
      startSec: starts[idx] ?? 0,
      endSec: idx + 1 < starts.length ? starts[idx + 1] : durationSec,
      timingMode: 'estimated',
    }));

    const syncCues = buildSyncCuesFromNarration(
      rawNarration,
      onScreenTexts,
      highlights,
      durationSec,
      sentenceTimings
    );

    return NextResponse.json({
      configured: true,
      skipped: false,
      provider: 'gemini',
      voice,
      textHash,
      mimeType: 'audio/wav',
      audioBase64: Buffer.from(wav).toString('base64'),
      durationSec,
      timingSource: 'estimated',
      sentenceTimings,
      syncCues,
      message: `Gemini TTS (${voice}) ile sahne seslendirildi (${durationSec} sn, cümle zamanları tahminî).`,
    });
  } catch (err) {
    return NextResponse.json(
      {
        error: err instanceof Error ? err.message : 'Sahne seslendirmesi üretilemedi.',
      },
      { status: 500 }
    );
  }
}
