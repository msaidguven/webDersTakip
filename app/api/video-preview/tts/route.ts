import crypto from 'node:crypto';
import { NextRequest, NextResponse } from 'next/server';
import { buildPreviewTtsHashPayload } from '@/app/src/video-preview/ttsHashPayload';
import { encodeMp3 } from '@/app/src/lib/narration/encodeMp3';
import { createGeminiEngine, synthesizeGeminiPcm } from '@/app/src/lib/narration/geminiTts';
import { mp3DurationSeconds } from '@/app/src/lib/narration/mp3';
import { TTS_SAMPLE_RATE, trimSilence } from '@/app/src/lib/narration/pcm';
import { downloadFromR2, getR2PublicUrl, isR2Configured, uploadToR2 } from '@/app/src/lib/r2Storage';
import { synthesizeWithAzureTts } from '@/app/studio/tts/azureSpeechService';
import type { AzureTurkishVoiceId } from '@/app/studio/tts/types';

export const runtime = 'nodejs';

const R2_TTS_PREFIX = 'video-preview-tts';
const MAX_TTS_TEXT_CHARS = 2500;
const MAX_TTS_SEGMENTS = 12;
const MAX_SEGMENT_PAUSE_SEC = 15;
const RATE_LIMIT_WINDOW_MS = 60_000;
const RATE_LIMIT_MAX_UNCACHED_PER_MIN = 45;

interface SynthesizedAudioResult {
  audioBytes: Uint8Array;
  durationSec: number;
  fromCache: boolean;
  wordTimings: Array<{ word: string; startSec: number; endSec: number }>;
  audioUrl?: string;
  storage?: 'r2';
}

// Deduplicates concurrent synthesis requests for the exact same r2Hash so
// multiple guests opening an uncached video simultaneously trigger Azure/Gemini once.
const inFlightSynthesis = new Map<string, Promise<SynthesizedAudioResult>>();

// Sliding-window rate limiter per client IP applied ONLY on R2 cache misses (real TTS cost).
const uncachedHitsByIp = new Map<string, number[]>();

function getClientIp(request: NextRequest): string {
  const fwd = request.headers.get('x-forwarded-for');
  if (fwd) {
    const first = fwd.split(',')[0]?.trim();
    if (first) return first;
  }
  return request.headers.get('x-real-ip')?.trim() || 'unknown';
}

function consumeUncachedQuota(ip: string, cost = 1): boolean {
  const now = Date.now();
  const cutoff = now - RATE_LIMIT_WINDOW_MS;
  const recent = (uncachedHitsByIp.get(ip) || []).filter((ts) => ts > cutoff);
  if (recent.length + cost > RATE_LIMIT_MAX_UNCACHED_PER_MIN) {
    uncachedHitsByIp.set(ip, recent);
    return false;
  }
  for (let i = 0; i < cost; i++) recent.push(now);
  uncachedHitsByIp.set(ip, recent);
  if (uncachedHitsByIp.size > 500) {
    for (const [k, list] of uncachedHitsByIp.entries()) {
      if (list.every((ts) => ts <= cutoff)) uncachedHitsByIp.delete(k);
    }
  }
  return true;
}

interface R2TtsMetadata {
  durationSec: number;
  voice: string;
  rate: string;
  audioKey?: string;
  wordTimings: Array<{ word: string; startSec: number; endSec: number }>;
  createdAt: string;
}

function buildAudioContentKey(r2Hash: string, audioBytes: Uint8Array): string {
  const contentHash = crypto.createHash('sha256').update(audioBytes).digest('hex').slice(0, 8);
  return `${R2_TTS_PREFIX}/${r2Hash}-${contentHash}.mp3`;
}

const R2_META_CACHE_CONTROL = 'public, max-age=60, must-revalidate';

function buildPreviewTtsHash(params: {
  voice: string;
  rate: string;
  style?: string;
  text: string;
  segments: NarrationSegmentInput[];
}): string {
  const payload = buildPreviewTtsHashPayload(params);
  return crypto.createHash('sha256').update(payload).digest('hex').slice(0, 24);
}

interface NarrationSegmentInput {
  text: string;
  pauseAfterSec?: number;
}

/**
 * Generates silent MPEG-2 Layer III (24kHz, 48kbps, Mono) frames matching Azure's
 * Audio24Khz48KBitRateMonoMp3 output so HTMLAudioElement plays exact thinking pauses.
 * Frame duration = 576 / 24000 = 0.024s, frame size = 144 bytes.
 */
function buildSilentMp3Pause(seconds: number): { bytes: Uint8Array; actualSec: number } {
  const frameCount = Math.max(0, Math.round(seconds / 0.024));
  if (frameCount === 0) {
    return { bytes: new Uint8Array(0), actualSec: 0 };
  }
  const frameLen = 144;
  const bytes = new Uint8Array(frameCount * frameLen);
  for (let i = 0; i < frameCount; i++) {
    const offset = i * frameLen;
    bytes[offset] = 0xff;
    bytes[offset + 1] = 0xf3;
    bytes[offset + 2] = 0x64;
    bytes[offset + 3] = 0xc0;
  }
  return { bytes, actualSec: frameCount * 0.024 };
}

const GEMINI_TTS_MODEL = 'gemini-2.5-flash-preview-tts';
const ALLOWED_GEMINI_VOICES = new Set([
  'gemini:Kore',
  'gemini:Puck',
  'gemini:Zephyr',
  'gemini:Aoede',
  'gemini:Charon',
]);

function getGeminiTtsApiKeys(): string[] {
  // Dedicated video-audio keys come first so we never burn the student RAG key (GEMINI_API_KEY).
  const dedicated = [
    process.env.GEMINI_API_KEY_VIDEOSES1,
    process.env.GEMINI_API_KEY_VIDEOSES2,
  ];
  const fallback = [
    process.env.GEMINI_API_KEY,
    process.env.GOOGLE_AI_API_KEY,
  ];
  const seen = new Set<string>();
  const dedicatedKeys: string[] = [];
  for (const raw of dedicated) {
    const trimmed = raw?.trim();
    if (trimmed && !seen.has(trimmed)) {
      seen.add(trimmed);
      dedicatedKeys.push(trimmed);
    }
  }
  if (dedicatedKeys.length > 0) return dedicatedKeys;

  const fallbackKeys: string[] = [];
  for (const raw of fallback) {
    const trimmed = raw?.trim();
    if (trimmed && !seen.has(trimmed)) {
      seen.add(trimmed);
      fallbackKeys.push(trimmed);
    }
  }
  return fallbackKeys;
}

/** Weights spoken text length with extra room for sentence-ending pauses. */
function estimateSpokenWeight(text: string): number {
  const cleaned = text.trim();
  const base = Math.max(8, cleaned.length);
  const sentenceStops = (cleaned.match(/[.!?…]+/g) || []).length;
  const commas = (cleaned.match(/[,;:]/g) || []).length;
  return base + sentenceStops * 6 + commas * 2.5;
}

/**
 * Splits a single concatenated Gemini PCM waveform into `unitTexts.length` slices
 * by matching the N-1 boundaries to the best RMS silence gaps using DP alignment.
 */
function splitPcmIntoUnits(rawPcm: Int16Array, unitTexts: string[]): Int16Array[] {
  const pcm = trimSilence(rawPcm);
  if (unitTexts.length <= 1) return [pcm];

  const windowSec = 0.025; // 25ms windows
  const winSamples = Math.max(1, Math.round(TTS_SAMPLE_RATE * windowSec));
  const numWindows = Math.floor(pcm.length / winSamples);
  if (numWindows < unitTexts.length * 8) {
    return unitTexts.map((_, i) => {
      const start = Math.floor((pcm.length * i) / unitTexts.length);
      const end = Math.floor((pcm.length * (i + 1)) / unitTexts.length);
      return pcm.subarray(start, end);
    });
  }

  const rms = new Float32Array(numWindows);
  let maxRms = 0;
  for (let w = 0; w < numWindows; w++) {
    const off = w * winSamples;
    let sumSq = 0;
    for (let j = 0; j < winSamples; j++) {
      const s = pcm[off + j] / 32768;
      sumSq += s * s;
    }
    const val = Math.sqrt(sumSq / winSamples);
    rms[w] = val;
    if (val > maxRms) maxRms = val;
  }

  // Silence gaps (>= 175ms below relative RMS threshold)
  const threshold = Math.max(0.008, maxRms * 0.05);
  const gaps: Array<{ midSample: number; durSec: number }> = [];
  let silentStart = -1;
  for (let w = 0; w < numWindows; w++) {
    if (rms[w] < threshold) {
      if (silentStart === -1) silentStart = w;
    } else if (silentStart !== -1) {
      const runLen = w - silentStart;
      if (runLen >= 7 && silentStart > 6 && w < numWindows - 6) {
        gaps.push({
          midSample: Math.floor(((silentStart + w) / 2) * winSamples),
          durSec: runLen * windowSec,
        });
      }
      silentStart = -1;
    }
  }

  const weights = unitTexts.map(estimateSpokenWeight);
  const totalWeight = weights.reduce((a, b) => a + b, 0) || 1;
  const targets: number[] = [];
  let acc = 0;
  for (let i = 0; i < unitTexts.length - 1; i++) {
    acc += weights[i];
    targets.push((acc / totalWeight) * pcm.length);
  }

  // Greedy-with-monotonicity DP to pick the N-1 best silence gaps near expected ratios
  const kCount = targets.length;
  const boundaries: number[] = [];
  if (gaps.length >= kCount) {
    const gLen = gaps.length;
    const dp: number[][] = Array.from({ length: kCount }, () => Array(gLen).fill(Infinity));
    const parent: number[][] = Array.from({ length: kCount }, () => Array(gLen).fill(-1));
    const totalSamples = pcm.length;

    const gapCost = (bIdx: number, gIdx: number) => {
      const g = gaps[gIdx];
      const normDist = Math.abs(g.midSample - targets[bIdx]) / totalSamples;
      // Strongly reward longer real pauses between scenes/segments
      const pauseBonus = Math.min(0.65, g.durSec) * 0.42;
      return normDist * 2.2 - pauseBonus;
    };

    for (let g = 0; g < gLen; g++) {
      dp[0][g] = gapCost(0, g);
    }
    for (let b = 1; b < kCount; b++) {
      for (let g = b; g < gLen; g++) {
        let bestPrev = Infinity;
        let bestIdx = -1;
        for (let p = b - 1; p < g; p++) {
          if (dp[b - 1][p] < bestPrev) {
            bestPrev = dp[b - 1][p];
            bestIdx = p;
          }
        }
        if (bestIdx !== -1) {
          dp[b][g] = bestPrev + gapCost(b, g);
          parent[b][g] = bestIdx;
        }
      }
    }
    let lastG = kCount - 1;
    for (let g = kCount; g < gLen; g++) {
      if (dp[kCount - 1][g] < dp[kCount - 1][lastG]) lastG = g;
    }
    const chosen = Array<number>(kCount);
    let cur = lastG;
    for (let b = kCount - 1; b >= 0; b--) {
      chosen[b] = gaps[cur].midSample;
      cur = parent[b][cur];
    }
    boundaries.push(...chosen);
  } else {
    // Fallback to weighted positions if fewer silence gaps were detected
    boundaries.push(...targets.map((t) => Math.floor(t)));
  }

  const slices: Int16Array[] = [];
  let start = 0;
  for (const b of boundaries) {
    slices.push(trimSilence(pcm.subarray(start, b)));
    start = b;
  }
  slices.push(trimSilence(pcm.subarray(start)));
  return slices;
}

async function mergeSegmentsWithPauses(
  segmentPcms: Int16Array[],
  segments: NarrationSegmentInput[]
): Promise<{ bytes: Uint8Array; durationSec: number }> {
  const parts: Uint8Array[] = [];
  let cursorSec = 0;
  for (let i = 0; i < segments.length; i++) {
    const segPcm = segmentPcms[i];
    const segMp3 = await encodeMp3(segPcm, TTS_SAMPLE_RATE);
    const segDur = mp3DurationSeconds(segMp3) || segPcm.length / TTS_SAMPLE_RATE;
    parts.push(segMp3);
    cursorSec += segDur;

    const pauseSec = Number(segments[i].pauseAfterSec || 0);
    if (pauseSec > 0) {
      const silence = buildSilentMp3Pause(pauseSec);
      if (silence.bytes.length > 0) {
        parts.push(silence.bytes);
        cursorSec += silence.actualSec;
      }
    }
  }
  const totalLen = parts.reduce((acc, p) => acc + p.length, 0);
  const merged = new Uint8Array(totalLen);
  let offset = 0;
  for (const p of parts) {
    merged.set(p, offset);
    offset += p.length;
  }
  return {
    bytes: merged,
    durationSec: Number((mp3DurationSeconds(merged) || cursorSec).toFixed(2)),
  };
}

interface BatchSceneItem {
  sceneId: string;
  text: string;
  segments?: NarrationSegmentInput[];
}

export async function POST(request: NextRequest) {
  try {
    const body = (await request.json()) as {
      mode?: 'single' | 'batch';
      items?: BatchSceneItem[];
      sceneId?: string;
      text?: string;
      segments?: NarrationSegmentInput[];
      voice?: string;
      rate?: string;
      style?: string;
    };

    const ALLOWED_AZURE_VOICES: AzureTurkishVoiceId[] = [
      'tr-TR-Elif:MAI-Voice-2.1',
      'tr-TR-Aydin:MAI-Voice-2.1',
      'tr-TR-Grant:MAI-Voice-2.1',
      'tr-TR-Harper:MAI-Voice-2.1',
    ];
    const ALLOWED_STYLES = new Set([
      'excited',
      'cheerful',
      'friendly',
      'curious',
      'encouraging',
      'friendlycheerful',
    ]);
    const requestedVoice = (body.voice || '').trim();
    const isGeminiVoice = ALLOWED_GEMINI_VOICES.has(requestedVoice);
    const voice = isGeminiVoice
      ? requestedVoice
      : ALLOWED_AZURE_VOICES.includes(requestedVoice as AzureTurkishVoiceId)
        ? (requestedVoice as AzureTurkishVoiceId)
        : 'tr-TR-Grant:MAI-Voice-2.1';
    const isHd = voice.includes(':');
    const rate = body.rate || (isHd ? '0%' : '-2%');
    const rawStyle = typeof body.style === 'string' ? body.style.trim().toLowerCase() : '';
    const style = !isGeminiVoice && rawStyle && ALLOWED_STYLES.has(rawStyle) ? rawStyle : undefined;
    const r2Enabled = isR2Configured();

    // Batch mode for Gemini TTS: synthesizes all uncached scenes + segments of a Short
    // in ONE single API request, splits by RMS silence alignment, and caches each scene in R2.
    if (body.mode === 'batch' && isGeminiVoice && Array.isArray(body.items) && body.items.length > 0) {
      const apiKeys = getGeminiTtsApiKeys();
      if (apiKeys.length === 0) {
        return NextResponse.json(
          {
            ok: false,
            error:
              'Sunucuda GEMINI_API_KEY_VIDEOSES1 veya GEMINI_API_KEY_VIDEOSES2 tanımlı değil. Lütfen .env.local ayarlarını kontrol edin.',
          },
          { status: 503 }
        );
      }

      const geminiVoiceName = voice.slice('gemini:'.length);
      type PreparedItem = {
        sceneId: string;
        text: string;
        segments: NarrationSegmentInput[];
        r2Hash: string;
        r2Mp3Key: string;
        r2MetaKey: string;
      };

      const prepared: PreparedItem[] = body.items
        .map((raw) => {
          const sId = (raw?.sceneId || '').trim();
          const sText = (raw?.text || '').trim();
          const sSegs = Array.isArray(raw?.segments)
            ? raw.segments.filter((s) => typeof s?.text === 'string' && s.text.trim().length > 0)
            : [];
          const r2Hash = buildPreviewTtsHash({ voice, rate, style, text: sText, segments: sSegs });
          return {
            sceneId: sId,
            text: sText,
            segments: sSegs,
            r2Hash,
            r2Mp3Key: `${R2_TTS_PREFIX}/${r2Hash}.mp3`,
            r2MetaKey: `${R2_TTS_PREFIX}/${r2Hash}.json`,
          };
        })
        .filter((it) => it.sceneId && (it.text || it.segments.length > 0));

      if (
        prepared.length > 25 ||
        prepared.some(
          (it) =>
            (it.segments.length > 0
              ? it.segments.reduce((sum, s) => sum + s.text.trim().length, 0)
              : it.text.length) > MAX_TTS_TEXT_CHARS ||
            it.segments.length > MAX_TTS_SEGMENTS ||
            it.segments.some((s) => Number(s.pauseAfterSec || 0) > MAX_SEGMENT_PAUSE_SEC)
        )
      ) {
        return NextResponse.json(
          { ok: false, error: 'Toplu seslendirme isteği izin verilen sahne veya metin sınırını aşıyor.' },
          { status: 400 }
        );
      }

      const results: Array<{
        sceneId: string;
        voice: string;
        mimeType: string;
        audioUrl?: string;
        audioBase64?: string;
        durationSec: number;
        fromCache: boolean;
        wordTimings: Array<{ word: string; startSec: number; endSec: number }>;
      }> = [];
      const uncached: PreparedItem[] = [];

      for (const item of prepared) {
        let hit = false;
        if (r2Enabled) {
          try {
            const metaBuf = await downloadFromR2(item.r2MetaKey);
            if (metaBuf) {
              const meta = JSON.parse(metaBuf.toString('utf8')) as Partial<R2TtsMetadata>;
              if (typeof meta.durationSec === 'number' && meta.durationSec > 0) {
                const resolvedMp3Key =
                  typeof meta.audioKey === 'string' && meta.audioKey.trim()
                    ? meta.audioKey.trim().replace(/^\/+/, '')
                    : item.r2Mp3Key;
                results.push({
                  sceneId: item.sceneId,
                  voice,
                  mimeType: 'audio/mpeg',
                  audioUrl: getR2PublicUrl(resolvedMp3Key),
                  durationSec: meta.durationSec,
                  fromCache: true,
                  wordTimings: Array.isArray(meta.wordTimings) ? meta.wordTimings : [],
                });
                hit = true;
              }
            }
          } catch (r2Err) {
            console.warn('[video-preview/tts batch] R2 cache okuma hatası:', r2Err);
          }
        }
        if (!hit) uncached.push(item);
      }

      if (uncached.length > 0) {
        if (!consumeUncachedQuota(getClientIp(request), uncached.length)) {
          return NextResponse.json(
            {
              ok: false,
              error: 'Çok fazla yeni seslendirme isteği gönderildi. Lütfen kısa bir süre sonra tekrar deneyin.',
            },
            { status: 429 }
          );
        }
        const flatUnits: string[] = [];
        const unitRanges: Array<{ start: number; count: number }> = [];
        for (const item of uncached) {
          const start = flatUnits.length;
          if (item.segments.length > 0) {
            for (const seg of item.segments) flatUnits.push(seg.text.trim());
            unitRanges.push({ start, count: item.segments.length });
          } else {
            flatUnits.push(item.text);
            unitRanges.push({ start, count: 1 });
          }
        }

        // Single Gemini TTS API call for all uncached scenes & segments!
        const combinedText = flatUnits.join('\n\n\n');
        const combinedPcm = await synthesizeGeminiPcm(combinedText, {
          apiKeys,
          model: GEMINI_TTS_MODEL,
          voice: geminiVoiceName,
        });
        const unitPcms = splitPcmIntoUnits(combinedPcm, flatUnits);

        for (let i = 0; i < uncached.length; i++) {
          const item = uncached[i];
          const range = unitRanges[i];
          const itemPcms = unitPcms.slice(range.start, range.start + range.count);

          let finalBytes: Uint8Array;
          let finalDur: number;
          if (item.segments.length > 0) {
            const merged = await mergeSegmentsWithPauses(itemPcms, item.segments);
            finalBytes = merged.bytes;
            finalDur = merged.durationSec;
          } else {
            finalBytes = await encodeMp3(itemPcms[0], TTS_SAMPLE_RATE);
            finalDur = Number((mp3DurationSeconds(finalBytes) || itemPcms[0].length / TTS_SAMPLE_RATE).toFixed(2));
          }

          if (r2Enabled) {
            try {
              const versionedMp3Key = buildAudioContentKey(item.r2Hash, finalBytes);
              const metaPayload: R2TtsMetadata = {
                durationSec: finalDur,
                voice,
                rate,
                audioKey: versionedMp3Key,
                wordTimings: [],
                createdAt: new Date().toISOString(),
              };
              await Promise.all([
                uploadToR2(versionedMp3Key, finalBytes, 'audio/mpeg'),
                uploadToR2(
                  item.r2MetaKey,
                  JSON.stringify(metaPayload),
                  'application/json',
                  R2_META_CACHE_CONTROL
                ),
              ]);
              results.push({
                sceneId: item.sceneId,
                voice,
                mimeType: 'audio/mpeg',
                audioUrl: getR2PublicUrl(versionedMp3Key),
                durationSec: finalDur,
                fromCache: false,
                wordTimings: [],
              });
              continue;
            } catch (r2UploadErr) {
              console.warn('[video-preview/tts batch] R2 yükleme hatası:', r2UploadErr);
            }
          }

          results.push({
            sceneId: item.sceneId,
            voice,
            mimeType: 'audio/mpeg',
            audioBase64: Buffer.from(finalBytes).toString('base64'),
            durationSec: finalDur,
            fromCache: false,
            wordTimings: [],
          });
        }
      }

      return NextResponse.json({
        ok: true,
        mode: 'batch',
        apiCallsUsed: uncached.length > 0 ? 1 : 0,
        synthesizedCount: uncached.length,
        cachedCount: results.filter((r) => r.fromCache).length,
        results,
      });
    }

    const sceneId = (body.sceneId || '').trim();
    const text = (body.text || '').trim();
    const segments = Array.isArray(body.segments)
      ? body.segments.filter((s) => typeof s?.text === 'string' && s.text.trim().length > 0)
      : [];

    if (!sceneId || (!text && segments.length === 0)) {
      return NextResponse.json(
        { ok: false, error: 'sceneId ve text alanları zorunludur.' },
        { status: 400 }
      );
    }

    const totalChars =
      segments.length > 0
        ? segments.reduce((sum, s) => sum + s.text.trim().length, 0)
        : text.length;
    if (
      totalChars > MAX_TTS_TEXT_CHARS ||
      segments.length > MAX_TTS_SEGMENTS ||
      segments.some((s) => Number(s.pauseAfterSec || 0) > MAX_SEGMENT_PAUSE_SEC)
    ) {
      return NextResponse.json(
        { ok: false, error: 'Seslendirme metni veya segment sayısı izin verilen sınırı aşıyor.' },
        { status: 400 }
      );
    }

    const r2Hash = buildPreviewTtsHash({ voice, rate, style, text, segments });
    const r2Mp3Key = `${R2_TTS_PREFIX}/${r2Hash}.mp3`;
    const r2MetaKey = `${R2_TTS_PREFIX}/${r2Hash}.json`;

    if (r2Enabled) {
      try {
        const metaBuf = await downloadFromR2(r2MetaKey);
        if (metaBuf) {
          const meta = JSON.parse(metaBuf.toString('utf8')) as Partial<R2TtsMetadata>;
          if (typeof meta.durationSec === 'number' && meta.durationSec > 0) {
            const wordTimings = Array.isArray(meta.wordTimings) ? meta.wordTimings : [];
            const resolvedMp3Key =
              typeof meta.audioKey === 'string' && meta.audioKey.trim()
                ? meta.audioKey.trim().replace(/^\/+/, '')
                : r2Mp3Key;
            return NextResponse.json({
              ok: true,
              sceneId,
              voice,
              mimeType: 'audio/mpeg',
              audioUrl: getR2PublicUrl(resolvedMp3Key),
              durationSec: meta.durationSec,
              fromCache: true,
              storage: 'r2',
              wordCount: wordTimings.length,
              wordTimings,
            });
          }
        }
      } catch (r2Err) {
        console.warn('[video-preview/tts] R2 cache okuma hatası, senteze geçiliyor:', r2Err);
      }
    }

    // If another request is already synthesizing the exact same r2Hash, await it instead of
    // firing a duplicate Azure/Gemini TTS call.
    const existingFlight = inFlightSynthesis.get(r2Hash);
    if (existingFlight) {
      const shared = await existingFlight;
      if (shared.audioUrl) {
        return NextResponse.json({
          ok: true,
          sceneId,
          voice,
          mimeType: 'audio/mpeg',
          audioUrl: shared.audioUrl,
          durationSec: shared.durationSec,
          fromCache: true,
          storage: shared.storage ?? 'r2',
          wordCount: shared.wordTimings.length,
          wordTimings: shared.wordTimings,
        });
      }
      return NextResponse.json({
        ok: true,
        sceneId,
        voice,
        mimeType: 'audio/mpeg',
        audioBase64: Buffer.from(shared.audioBytes).toString('base64'),
        durationSec: shared.durationSec,
        fromCache: shared.fromCache,
        wordCount: shared.wordTimings.length,
        wordTimings: shared.wordTimings,
      });
    }

    const clientIp = getClientIp(request);
    if (!consumeUncachedQuota(clientIp, 1)) {
      return NextResponse.json(
        {
          ok: false,
          error: 'Çok fazla yeni seslendirme isteği gönderildi. Lütfen kısa bir süre sonra tekrar deneyin.',
        },
        { status: 429 }
      );
    }

    const synthesisTask = (async (): Promise<SynthesizedAudioResult> => {
      let finalAudioBytes: Uint8Array;
      let finalDurationSec: number;
      let finalFromCache: boolean;
      let finalWordTimings: Array<{ word: string; startSec: number; endSec: number }>;

      if (isGeminiVoice) {
        const apiKeys = getGeminiTtsApiKeys();
        if (apiKeys.length === 0) {
          throw new Error(
            'Sunucuda GEMINI_API_KEY_VIDEOSES1 veya GEMINI_API_KEY tanımlı değil. Lütfen .env.local ayarlarını kontrol edin.'
          );
        }
        const geminiVoiceName = voice.slice('gemini:'.length);
        const engine = createGeminiEngine({
          apiKeys,
          model: GEMINI_TTS_MODEL,
          voice: geminiVoiceName,
        });

        if (segments.length > 0) {
          const segTexts = segments.map((s) => s.text.trim());
          const combinedPcm = await synthesizeGeminiPcm(segTexts.join('\n\n\n'), {
            apiKeys,
            model: GEMINI_TTS_MODEL,
            voice: geminiVoiceName,
          });
          const segPcms = splitPcmIntoUnits(combinedPcm, segTexts);
          const merged = await mergeSegmentsWithPauses(segPcms, segments);

          finalAudioBytes = merged.bytes;
          finalDurationSec = merged.durationSec;
          finalFromCache = false;
          finalWordTimings = [];
        } else {
          const out = await engine.synthesize(text);
          finalAudioBytes = out.mp3;
          finalDurationSec = Number((mp3DurationSeconds(out.mp3) || out.duration).toFixed(2));
          finalFromCache = false;
          finalWordTimings = [];
        }
      } else if (
        !process.env.AZURE_SPEECH_KEY?.trim() ||
        !process.env.AZURE_SPEECH_REGION?.trim()
      ) {
        throw new Error(
          'Sunucuda AZURE_SPEECH_KEY veya AZURE_SPEECH_REGION tanımlı değil. Lütfen .env.local ayarlarını kontrol edin.'
        );
      } else if (segments.length > 0) {
        const parts: Uint8Array[] = [];
        const mergedTimings: Array<{ word: string; startSec: number; endSec: number }> = [];
        let cursorSec = 0;
        let allCached = true;

        for (let i = 0; i < segments.length; i++) {
          const seg = segments[i];
          const segResult = await synthesizeWithAzureTts({
            sceneId: `${sceneId}__seg${i}`,
            text: seg.text.trim(),
            voice: voice as AzureTurkishVoiceId,
            rate,
            pitch: '0%',
            style,
            format: 'mp3',
            leadingSilenceMs: isHd ? 0 : 120,
            tailingSilenceMs: isHd ? 0 : 150,
            autoPedagogicalPauses: !isHd,
          });
          if (!segResult.fromCache) allCached = false;

          const segBytes = new Uint8Array(segResult.audioBuffer);
          const segDur = mp3DurationSeconds(segBytes) || segResult.durationSec;

          for (const w of segResult.wordTimings) {
            mergedTimings.push({
              word: w.word,
              startSec: Number((cursorSec + w.startSec).toFixed(3)),
              endSec: Number((cursorSec + w.endSec).toFixed(3)),
            });
          }

          parts.push(segBytes);
          cursorSec += segDur;

          const pauseSec = Number(seg.pauseAfterSec || 0);
          if (pauseSec > 0) {
            const silence = buildSilentMp3Pause(pauseSec);
            if (silence.bytes.length > 0) {
              parts.push(silence.bytes);
              cursorSec += silence.actualSec;
            }
          }
        }

        const totalLen = parts.reduce((acc, p) => acc + p.length, 0);
        const mergedBuffer = new Uint8Array(totalLen);
        let offset = 0;
        for (const p of parts) {
          mergedBuffer.set(p, offset);
          offset += p.length;
        }

        finalAudioBytes = mergedBuffer;
        finalDurationSec = Number((mp3DurationSeconds(mergedBuffer) || cursorSec).toFixed(2));
        finalFromCache = allCached;
        finalWordTimings = mergedTimings;
      } else {
        const result = await synthesizeWithAzureTts({
          sceneId,
          text,
          voice: voice as AzureTurkishVoiceId,
          rate,
          pitch: '0%',
          style,
          format: 'mp3',
          leadingSilenceMs: isHd ? 0 : 200,
          tailingSilenceMs: isHd ? 0 : 300,
          autoPedagogicalPauses: !isHd,
        });

        finalAudioBytes = new Uint8Array(result.audioBuffer);
        finalDurationSec = result.durationSec;
        finalFromCache = result.fromCache;
        finalWordTimings = result.wordTimings.map((w) => ({
          word: w.word,
          startSec: w.startSec,
          endSec: w.endSec,
        }));
      }

      if (r2Enabled) {
        try {
          const versionedMp3Key = buildAudioContentKey(r2Hash, finalAudioBytes);
          const metaPayload: R2TtsMetadata = {
            durationSec: finalDurationSec,
            voice,
            rate,
            audioKey: versionedMp3Key,
            wordTimings: finalWordTimings,
            createdAt: new Date().toISOString(),
          };
          await Promise.all([
            uploadToR2(versionedMp3Key, finalAudioBytes, 'audio/mpeg'),
            uploadToR2(
              r2MetaKey,
              JSON.stringify(metaPayload),
              'application/json',
              R2_META_CACHE_CONTROL
            ),
          ]);
          return {
            audioBytes: finalAudioBytes,
            durationSec: finalDurationSec,
            fromCache: finalFromCache,
            wordTimings: finalWordTimings,
            audioUrl: getR2PublicUrl(versionedMp3Key),
            storage: 'r2',
          };
        } catch (r2UploadErr) {
          console.warn('[video-preview/tts] R2 yükleme hatası, base64 fallback dönülüyor:', r2UploadErr);
        }
      }

      return {
        audioBytes: finalAudioBytes,
        durationSec: finalDurationSec,
        fromCache: finalFromCache,
        wordTimings: finalWordTimings,
      };
    })();

    inFlightSynthesis.set(r2Hash, synthesisTask);
    let synthResult: SynthesizedAudioResult;
    try {
      synthResult = await synthesisTask;
    } finally {
      inFlightSynthesis.delete(r2Hash);
    }

    if (synthResult.audioUrl) {
      return NextResponse.json({
        ok: true,
        sceneId,
        voice,
        mimeType: 'audio/mpeg',
        audioUrl: synthResult.audioUrl,
        durationSec: synthResult.durationSec,
        fromCache: synthResult.fromCache,
        storage: synthResult.storage ?? 'r2',
        wordCount: synthResult.wordTimings.length,
        wordTimings: synthResult.wordTimings,
      });
    }

    const audioBase64 = Buffer.from(synthResult.audioBytes).toString('base64');

    return NextResponse.json({
      ok: true,
      sceneId,
      voice,
      mimeType: 'audio/mpeg',
      audioBase64,
      durationSec: synthResult.durationSec,
      fromCache: synthResult.fromCache,
      wordCount: synthResult.wordTimings.length,
      wordTimings: synthResult.wordTimings,
    });
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Azure TTS seslendirme sırasında bir hata oluştu.';
    return NextResponse.json({ ok: false, error: message }, { status: 500 });
  }
}
