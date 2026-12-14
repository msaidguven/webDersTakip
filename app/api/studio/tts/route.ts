import { NextRequest, NextResponse } from 'next/server';
import { mp3DurationSeconds } from '@/app/src/lib/narration/mp3';

const OUTPUT_FORMAT = 'audio-24khz-48kbitrate-mono-mp3';
const DEFAULT_VOICE = 'tr-TR-AhmetNeural';

const escapeXml = (s: string) =>
  s
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');

async function synthesizeSegment(text: string, key: string, region: string, voice = DEFAULT_VOICE) {
  const silence = '<mstts:silence type="Leading-exact" value="0ms"/><mstts:silence type="Tailing-exact" value="250ms"/>';
  const ssml = `<speak version="1.0" xmlns="http://www.w3.org/2001/10/synthesis" xmlns:mstts="https://www.w3.org/2001/mstts" xml:lang="tr-TR"><voice name="${escapeXml(voice)}">${silence}${escapeXml(text)}</voice></speak>`;

  const res = await fetch(`https://${region}.tts.speech.microsoft.com/cognitiveservices/v1`, {
    method: 'POST',
    headers: {
      'Ocp-Apim-Subscription-Key': key,
      'Content-Type': 'application/ssml+xml',
      'X-Microsoft-OutputFormat': OUTPUT_FORMAT,
      'User-Agent': 'derstakip-ai-studio',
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

export async function POST(request: NextRequest) {
  const key = process.env.AZURE_SPEECH_KEY;
  const region = process.env.AZURE_SPEECH_REGION;

  if (!key || !region) {
    return NextResponse.json(
      {
        configured: false,
        message:
          'Azure Speech anahtarları (AZURE_SPEECH_KEY / AZURE_SPEECH_REGION) sunucuda tanımlı değil.',
      },
      { status: 501 }
    );
  }

  try {
    const { ssmlText } = (await request.json()) as { ssmlText?: string };
    if (!ssmlText || typeof ssmlText !== 'string') {
      return NextResponse.json({ error: 'ssmlText alanı zorunludur.' }, { status: 400 });
    }

    // Parse <bookmark mark="..."/> segments to compute exact per-scene timestamps
    const cleanInner = ssmlText
      .replace(/<\/?speak[^>]*>/gi, '')
      .replace(/<\/?voice[^>]*>/gi, '')
      .trim();

    const bookmarkRegex = /<bookmark\s+mark=["']([^"']+)["']\s*\/>/gi;
    const matches = [...cleanInner.matchAll(bookmarkRegex)];

    if (matches.length === 0) {
      const plain = cleanInner.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
      const mp3 = await synthesizeSegment(plain, key, region);
      const durationInSeconds = Number(mp3DurationSeconds(mp3).toFixed(2));
      return NextResponse.json({
        configured: true,
        audioBase64: Buffer.from(mp3).toString('base64'),
        durationInSeconds,
        bookmarks: [],
        message: 'Azure TTS seslendirmesi başarıyla üretildi.',
      });
    }

    const segments: { mark: string; text: string }[] = [];
    for (let i = 0; i < matches.length; i++) {
      const m = matches[i];
      const start = (m.index ?? 0) + m[0].length;
      const end = i + 1 < matches.length ? (matches[i + 1].index ?? cleanInner.length) : cleanInner.length;
      const text = cleanInner
        .slice(start, end)
        .replace(/<[^>]+>/g, ' ')
        .replace(/\s+/g, ' ')
        .trim();
      if (text) {
        segments.push({ mark: m[1], text });
      }
    }

    const buffers: Uint8Array[] = [];
    const bookmarks: { id: string; timeSec: number; sceneId: string; label: string }[] = [];
    let cursorSec = 0;

    for (const seg of segments) {
      const mp3 = await synthesizeSegment(seg.text, key, region);
      const dur = mp3DurationSeconds(mp3);
      bookmarks.push({
        id: seg.mark,
        timeSec: Number(cursorSec.toFixed(2)),
        sceneId: seg.mark,
        label: seg.text.slice(0, 42) + (seg.text.length > 42 ? '…' : ''),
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

    return NextResponse.json({
      configured: true,
      audioBase64: Buffer.from(merged).toString('base64'),
      durationInSeconds: Number(cursorSec.toFixed(2)),
      bookmarks,
      message: `Azure TTS (${DEFAULT_VOICE}) ile ${segments.length} sahne için ses ve yer imleri üretildi.`,
    });
  } catch (err) {
    return NextResponse.json(
      {
        configured: true,
        message: err instanceof Error ? err.message : 'Azure TTS sentezleme hatası.',
      },
      { status: 500 }
    );
  }
}
