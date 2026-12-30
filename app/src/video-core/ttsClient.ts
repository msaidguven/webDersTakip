import { buildPreviewTtsHashPayload } from '@/app/src/video-preview/ttsHashPayload';
import { DEFAULT_VIDEO_TTS_RATE } from './types';

const R2_TTS_PREFIX = 'video-preview-tts';
const R2_PUBLIC_BASE_URL = (process.env.NEXT_PUBLIC_R2_PUBLIC_BASE_URL || '')
  .trim()
  .replace(/\/+$/, '');

export interface ResolvedSentenceAudio {
  url: string;
  durationSec?: number;
}

async function computeTtsHash(voice: string, rate: string, text: string): Promise<string> {
  const payload = buildPreviewTtsHashPayload({ voice, rate, text });
  const encoded = new TextEncoder().encode(payload);
  const digest = await crypto.subtle.digest('SHA-256', encoded);
  return Array.from(new Uint8Array(digest))
    .map((b) => b.toString(16).padStart(2, '0'))
    .join('')
    .slice(0, 24);
}

/** R2 önbelleğinde mevcut ses kaydını arar; yeni TTS isteği tetiklemez. */
export async function lookupCachedSentenceAudio(
  voice: string,
  text: string,
  rate = DEFAULT_VIDEO_TTS_RATE,
): Promise<ResolvedSentenceAudio | null> {
  if (!R2_PUBLIC_BASE_URL || typeof crypto === 'undefined' || !crypto.subtle) return null;
  const trimmed = text.trim();
  if (!trimmed) return null;
  try {
    const hash = await computeTtsHash(voice, rate, trimmed);
    const metaRes = await fetch(`${R2_PUBLIC_BASE_URL}/${R2_TTS_PREFIX}/${hash}.json`, {
      method: 'GET',
      cache: 'force-cache',
    });
    if (!metaRes.ok) return null;
    const meta = (await metaRes.json()) as { audioKey?: string; durationSec?: number };
    if (typeof meta.audioKey === 'string' && meta.audioKey.trim()) {
      return {
        url: `${R2_PUBLIC_BASE_URL}/${meta.audioKey.replace(/^\/+/, '')}`,
        durationSec:
          typeof meta.durationSec === 'number' && meta.durationSec > 0
            ? meta.durationSec
            : undefined,
      };
    }
    return null;
  } catch {
    return null;
  }
}

/** Yalnızca kullanıcı önizleme sayfasından tıkladığında çağrılır; Azure TTS + R2 kullanır. */
export async function synthesizeSentenceAudio(
  voice: string,
  text: string,
  rate = DEFAULT_VIDEO_TTS_RATE,
  sceneId = 'video-lesson-segment',
): Promise<ResolvedSentenceAudio | null> {
  const trimmed = text.trim();
  if (!trimmed) return null;
  const cached = await lookupCachedSentenceAudio(voice, trimmed, rate);
  if (cached) return cached;

  const res = await fetch('/api/video-preview/tts', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ sceneId, voice, rate, text: trimmed }),
  });
  if (!res.ok) {
    const errText = await res.text().catch(() => '');
    throw new Error(errText || `HTTP ${res.status}`);
  }

  const data = (await res.json()) as {
    audioUrl?: string;
    audioBase64?: string;
    durationSec?: number;
  };
  if (typeof data.audioUrl === 'string' && data.audioUrl.trim()) {
    return {
      url: data.audioUrl,
      durationSec: typeof data.durationSec === 'number' && data.durationSec > 0 ? data.durationSec : undefined,
    };
  }
  if (typeof data.audioBase64 === 'string' && data.audioBase64.trim()) {
    return {
      url: `data:audio/mpeg;base64,${data.audioBase64}`,
      durationSec: typeof data.durationSec === 'number' && data.durationSec > 0 ? data.durationSec : undefined,
    };
  }
  return null;
}
