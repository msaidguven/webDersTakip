import { NextRequest, NextResponse } from 'next/server';
import { requireStudioAdmin } from '@/app/studio/auth/studioAdminAuth';

const GEMINI_TTS_MODEL = 'gemini-2.5-flash-preview-tts';
const SAMPLE_RATE = 24000;

function createWavFromPcm16(pcmData: Uint8Array, sampleRate = SAMPLE_RATE, channels = 1): Uint8Array {
  const headerSize = 44;
  const wav = new Uint8Array(headerSize + pcmData.length);
  const view = new DataView(wav.buffer);

  const writeStr = (offset: number, str: string) => {
    for (let i = 0; i < str.length; i++) {
      wav[offset + i] = str.charCodeAt(i);
    }
  };

  writeStr(0, 'RIFF');
  view.setUint32(4, 36 + pcmData.length, true);
  writeStr(8, 'WAVE');
  writeStr(12, 'fmt ');
  view.setUint32(16, 16, true); // PCM chunk size
  view.setUint16(20, 1, true); // PCM format
  view.setUint16(22, channels, true);
  view.setUint32(24, sampleRate, true);
  view.setUint32(28, sampleRate * channels * 2, true); // byte rate
  view.setUint16(32, channels * 2, true); // block align
  view.setUint16(34, 16, true); // bits per sample
  writeStr(36, 'data');
  view.setUint32(40, pcmData.length, true);
  wav.set(pcmData, headerSize);

  return wav;
}

const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));

async function synthesizeGeminiSegment(
  text: string,
  apiKey: string,
  voiceName: string
): Promise<{ pcm: Uint8Array; durationSec: number }> {
  const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/${GEMINI_TTS_MODEL}:generateContent?key=${encodeURIComponent(apiKey)}`;

  const prompt = `Bir 6. sınıf öğretmeni gibi sıcak, net, akıcı ve anlaşılır Türkçe ile oku. İngilizce teknik terimleri doğal telaffuzla oku:\n\n${text}`;

  let res: Response | null = null;
  let lastErrText = '';

  for (let attempt = 0; attempt < 4; attempt++) {
    res = await fetch(endpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        contents: [{ parts: [{ text: prompt }] }],
        generationConfig: {
          responseModalities: ['AUDIO'],
          speechConfig: {
            voiceConfig: {
              prebuiltVoiceConfig: {
                voiceName,
              },
            },
          },
        },
      }),
      cache: 'no-store',
    });

    if (res.ok) break;
    lastErrText = await res.text();

    if (res.status === 429 && attempt < 3) {
      const m = lastErrText.match(/retry in\s+(\d+(?:\.\d+)?)s/i);
      const waitSec = m ? Math.ceil(Number(m[1])) + 2 : 22;
      await sleep(waitSec * 1000);
      continue;
    }

    throw new Error(`Gemini TTS ${res.status}: ${lastErrText.slice(0, 900)}`);
  }

  if (!res || !res.ok) {
    throw new Error(`Gemini TTS 429: ${lastErrText.slice(0, 900)}`);
  }

  const json = await res.json();
  const part = json?.candidates?.[0]?.content?.parts?.find((p: { inlineData?: { data?: string } }) => p?.inlineData?.data);
  if (!part?.inlineData?.data) {
    throw new Error('Gemini TTS ses verisi döndürmedi.');
  }

  const rawBytes = Uint8Array.from(Buffer.from(part.inlineData.data, 'base64'));
  const mime: string = part.inlineData.mimeType || '';

  // If WAV header already present, strip 44 bytes to concatenate cleanly
  const isWav = mime.includes('wav') || (rawBytes[0] === 0x52 && rawBytes[1] === 0x49);
  const pcm = isWav ? rawBytes.slice(44) : rawBytes;

  // Add 250ms silence padding between scenes
  const padBytes = Math.round(SAMPLE_RATE * 0.25) * 2;
  const padded = new Uint8Array(pcm.length + padBytes);
  padded.set(pcm, 0);

  const durationSec = padded.length / (SAMPLE_RATE * 2);
  return { pcm: padded, durationSec };
}

export async function POST(request: NextRequest) {
  const auth = await requireStudioAdmin();
  if (!auth.ok) return auth.response;

  try {
    const body = (await request.json()) as {
      ssmlText?: string;
      apiKey?: string;
      voiceName?: string;
    };

    const apiKey = (
      body.apiKey ||
      process.env.GEMINI_API_KEY_VIDEOSES1 ||
      process.env.GEMINI_API_KEY ||
      process.env.GOOGLE_AI_API_KEY ||
      ''
    ).trim();
    if (!apiKey) {
      return NextResponse.json(
        {
          configured: false,
          message:
            'GEMINI_API_KEY tanımlı değil. Google AI Studio (aistudio.google.com/apikey) üzerinden ücretsiz anahtar alıp yapıştırabilir veya .env.local dosyasına ekleyebilirsiniz.',
        },
        { status: 400 }
      );
    }

    const ssmlText = body.ssmlText || '';
    const voiceName = body.voiceName || 'Kore';

    const cleanInner = ssmlText
      .replace(/<\/?speak[^>]*>/gi, '')
      .replace(/<\/?voice[^>]*>/gi, '')
      .trim();

    const bookmarkRegex = /<bookmark\s+mark=["']([^"']+)["']\s*\/>/gi;
    const matches = [...cleanInner.matchAll(bookmarkRegex)];

    const segments: { mark: string; text: string }[] = [];
    if (matches.length === 0) {
      const plain = cleanInner.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
      if (plain) segments.push({ mark: 'scene_1', text: plain });
    } else {
      for (let i = 0; i < matches.length; i++) {
        const m = matches[i];
        const start = (m.index ?? 0) + m[0].length;
        const end = i + 1 < matches.length ? (matches[i + 1].index ?? cleanInner.length) : cleanInner.length;
        const text = cleanInner.slice(start, end).replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
        if (text) segments.push({ mark: m[1], text });
      }
    }

    if (segments.length === 0) {
      return NextResponse.json({ error: 'Seslendirilecek metin bulunamadı.' }, { status: 400 });
    }

    // Single-request mode: 1 API call for the entire lesson (fits 10 videos/day on Free Tier)
    const combinedText = segments.map((s) => s.text).join(' ... ');
    const { pcm, durationSec } = await synthesizeGeminiSegment(combinedText, apiKey, voiceName);

    const totalChars = segments.reduce((sum, s) => sum + Math.max(1, s.text.length), 0);
    const bookmarks: { id: string; timeSec: number; sceneId: string; label: string }[] = [];
    let cursorSec = 0;

    for (const seg of segments) {
      const share = Math.max(1, seg.text.length) / totalChars;
      const segDur = durationSec * share;
      bookmarks.push({
        id: seg.mark,
        timeSec: Number(cursorSec.toFixed(2)),
        sceneId: seg.mark,
        label: seg.text.slice(0, 42) + (seg.text.length > 42 ? '…' : ''),
      });
      cursorSec += segDur;
    }

    const wavBuffer = createWavFromPcm16(pcm, SAMPLE_RATE, 1);

    return NextResponse.json({
      configured: true,
      audioBase64: Buffer.from(wavBuffer).toString('base64'),
      mimeType: 'audio/wav',
      durationInSeconds: Number(durationSec.toFixed(2)),
      bookmarks,
      message: `Gemini 2.5 Flash TTS (${voiceName}) ile ${segments.length} sahne tek istekte seslendirildi (${durationSec.toFixed(1)} sn).`,
    });
  } catch (err) {
    return NextResponse.json(
      {
        configured: true,
        message: err instanceof Error ? err.message : 'Gemini TTS hatası.',
      },
      { status: 500 }
    );
  }
}
