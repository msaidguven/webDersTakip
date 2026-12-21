import crypto from 'node:crypto';
import { NextRequest, NextResponse } from 'next/server';
import { requireStudioAdmin } from '@/app/studio/auth/studioAdminAuth';
import { toSpeech } from '@/app/src/lib/narration/speech';
import { estimateChunkStarts } from '@/app/src/lib/narration/timing';
import {
  buildSyncCuesFromNarration,
  splitTurkishSentences,
} from '@/app/studio/engine/sceneGenerator';
import { synthesizeWithAzureTts } from '@/app/studio/tts/azureSpeechService';
import { assembleSceneSyncFromTts, extractSceneBookmarkCues } from '@/app/studio/tts/speechVisualSync';
import type { AzureTurkishVoiceId, SsmlBookmarkCue, TtsAudioFormat } from '@/app/studio/tts/types';
import { DEFAULT_COMPAT_SCENE_PARAMS } from '@/app/studio/schema/projectCompatibility';
import { SceneDefinition, SentenceTiming } from '@/app/studio/types/scenePlan';

const DEFAULT_AZURE_VOICE: AzureTurkishVoiceId = 'tr-TR-AhmetNeural';
const GEMINI_TTS_MODEL = 'gemini-2.5-flash-preview-tts';
const GEMINI_SAMPLE_RATE = 24000;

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
  const auth = await requireStudioAdmin();
  if (!auth.ok) return auth.response;

  try {
    const body = (await request.json()) as {
      sceneId?: string;
      narrationText?: string;
      provider?: 'azure' | 'gemini';
      voice?: string;
      rate?: string;
      pitch?: string;
      format?: TtsAudioFormat;
      fps?: number;
      onScreenTexts?: string[];
      highlights?: string[];
      bookmarks?: SsmlBookmarkCue[];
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

    // 1) Azure Neural TTS: Speech SDK WordBoundary + SentenceBoundary + SSML Bookmark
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

      const ALLOWED_AZURE_VOICES: AzureTurkishVoiceId[] = [
        'tr-TR-EmelNeural',
        'tr-TR-AhmetNeural',
        'en-US-AvaMultilingualNeural',
        'en-US-AndrewMultilingualNeural',
      ];
      const azureVoice: AzureTurkishVoiceId = ALLOWED_AZURE_VOICES.includes(
        voice as AzureTurkishVoiceId
      )
        ? (voice as AzureTurkishVoiceId)
        : DEFAULT_AZURE_VOICE;
      const sceneStub: SceneDefinition = {
        id: body.sceneId || 'scene_tts',
        title: body.sceneId || 'Sahne',
        section: 'Studio',
        animationType: 'dynamic-lesson-scene',
        startTime: 0,
        duration: 8,
        narrationText: spokenText,
        onScreenTexts,
        highlights,
        params: DEFAULT_COMPAT_SCENE_PARAMS,
        overlays: { titleText: 'Sahne', explanationText: rawNarration },
        elements: [],
      };

      const bookmarkCues = extractSceneBookmarkCues(sceneStub, body.bookmarks);
      const ttsResult = await synthesizeWithAzureTts({
        text: spokenText,
        sceneId: sceneStub.id,
        voice: azureVoice,
        rate: body.rate,
        pitch: body.pitch,
        format: body.format ?? 'mp3',
        fps: body.fps ?? 30,
        emphasisWords: highlights,
        highlights,
        bookmarks: bookmarkCues,
        sceneStartBookmark: `${sceneStub.id}_enter`,
        autoPedagogicalPauses: true,
        forceRefresh: body.force,
      });

      const assembly = assembleSceneSyncFromTts(sceneStub, ttsResult);

      return NextResponse.json({
        configured: true,
        skipped: false,
        fromCache: ttsResult.fromCache,
        provider: 'azure',
        voice: ttsResult.voice,
        textHash: ttsResult.cacheKey,
        mimeType: ttsResult.mimeType,
        audioBase64: Buffer.from(ttsResult.audioBuffer).toString('base64'),
        publicAudioUrl: ttsResult.publicAudioUrl,
        durationSec: ttsResult.durationSec,
        durationMs: ttsResult.durationMs,
        timingSource: 'measured',
        sentenceTimings: ttsResult.sentenceTimings,
        wordTimings: ttsResult.wordTimings,
        bookmarkTimings: ttsResult.bookmarkTimings,
        ssmlWithBookmarks: ttsResult.ssml,
        syncCues: assembly.syncCues,
        integrity: ttsResult.integrity,
        message: `Azure Neural TTS (${ttsResult.voice}) ile ${ttsResult.wordTimings.length} kelime ve ${ttsResult.bookmarkTimings.length} bookmark kesin zamanlamayla seslendirildi (${ttsResult.durationSec} sn).`,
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
