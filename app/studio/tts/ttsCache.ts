import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { SSML_VERSION } from './ssmlBuilder';
import type {
  AzureTurkishVoiceId,
  NormalizedBookmarkTiming,
  NormalizedSentenceTiming,
  NormalizedWordTiming,
  TimingIntegrityReport,
  TtsAudioFormat,
  TtsSynthesisResult,
  VisemeTiming,
} from './types';

const CACHE_ROOT = path.resolve(process.cwd(), '.cache', 'studio-tts');
const PUBLIC_AUDIO_CACHE_DIR = path.resolve(process.cwd(), 'public', 'studio', 'audio', 'cache');

interface CachedTimingMetadata {
  cacheKey: string;
  provider: 'azure-speech-sdk';
  voice: AzureTurkishVoiceId;
  format: TtsAudioFormat;
  mimeType: 'audio/mpeg' | 'audio/wav';
  fps: number;
  durationMs: number;
  durationSec: number;
  durationFrames: number;
  ssml: string;
  wordTimings: NormalizedWordTiming[];
  sentenceTimings: NormalizedSentenceTiming[];
  bookmarkTimings: NormalizedBookmarkTiming[];
  visemeTimings: VisemeTiming[];
  integrity: TimingIntegrityReport;
  createdAt: string;
}

export function buildTtsCacheKey(params: {
  ssml: string;
  voice: AzureTurkishVoiceId;
  rate: string;
  pitch: string;
  format: TtsAudioFormat;
  fps: number;
}): string {
  const payload = JSON.stringify({
    v: SSML_VERSION,
    voice: params.voice,
    rate: params.rate,
    pitch: params.pitch,
    format: params.format,
    fps: params.fps,
    ssml: params.ssml,
  });
  return crypto.createHash('sha256').update(payload).digest('hex').slice(0, 24);
}

function getCachePaths(cacheKey: string, format: TtsAudioFormat) {
  const ext = format === 'wav' ? 'wav' : 'mp3';
  return {
    metaPath: path.join(CACHE_ROOT, `${cacheKey}.json`),
    audioPath: path.join(CACHE_ROOT, `${cacheKey}.${ext}`),
    publicAudioPath: path.join(PUBLIC_AUDIO_CACHE_DIR, `${cacheKey}.${ext}`),
    publicAudioUrl: `/studio/audio/cache/${cacheKey}.${ext}`,
  };
}

export function readTtsFromCache(
  cacheKey: string,
  format: TtsAudioFormat
): TtsSynthesisResult | null {
  try {
    const paths = getCachePaths(cacheKey, format);
    if (!fs.existsSync(paths.metaPath) || !fs.existsSync(paths.audioPath)) {
      return null;
    }

    const meta = JSON.parse(fs.readFileSync(paths.metaPath, 'utf8')) as CachedTimingMetadata;
    const audioBuffer = new Uint8Array(fs.readFileSync(paths.audioPath));
    if (audioBuffer.length < 128) return null;

    if (!fs.existsSync(paths.publicAudioPath)) {
      fs.mkdirSync(PUBLIC_AUDIO_CACHE_DIR, { recursive: true });
      fs.writeFileSync(paths.publicAudioPath, audioBuffer);
    }

    return {
      ...meta,
      fromCache: true,
      audioBuffer,
      audioFilePath: paths.publicAudioPath,
      publicAudioUrl: paths.publicAudioUrl,
    };
  } catch {
    return null;
  }
}

export function writeTtsToCache(result: TtsSynthesisResult): TtsSynthesisResult {
  try {
    fs.mkdirSync(CACHE_ROOT, { recursive: true });
    fs.mkdirSync(PUBLIC_AUDIO_CACHE_DIR, { recursive: true });

    const paths = getCachePaths(result.cacheKey, result.format);
    fs.writeFileSync(paths.audioPath, result.audioBuffer);
    fs.writeFileSync(paths.publicAudioPath, result.audioBuffer);

    const meta: CachedTimingMetadata = {
      cacheKey: result.cacheKey,
      provider: result.provider,
      voice: result.voice,
      format: result.format,
      mimeType: result.mimeType,
      fps: result.fps,
      durationMs: result.durationMs,
      durationSec: result.durationSec,
      durationFrames: result.durationFrames,
      ssml: result.ssml,
      wordTimings: result.wordTimings,
      sentenceTimings: result.sentenceTimings,
      bookmarkTimings: result.bookmarkTimings,
      visemeTimings: result.visemeTimings,
      integrity: result.integrity,
      createdAt: new Date().toISOString(),
    };
    fs.writeFileSync(paths.metaPath, JSON.stringify(meta, null, 2), 'utf8');

    return {
      ...result,
      audioFilePath: paths.publicAudioPath,
      publicAudioUrl: paths.publicAudioUrl,
    };
  } catch {
    return result;
  }
}
