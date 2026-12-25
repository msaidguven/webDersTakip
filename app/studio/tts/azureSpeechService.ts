import * as sdk from 'microsoft-cognitiveservices-speech-sdk';
import { mp3DurationSeconds } from '@/app/src/lib/narration/mp3';
import { AZURE_TURKISH_VOICES, buildPedagogicalSsml } from './ssmlBuilder';
import {
  DEFAULT_VIDEO_FPS,
  msToFrames,
  msToSec,
  normalizeAzureTimings,
  TICKS_PER_MILLISECOND,
  ticksToMs,
  validateTimingIntegrity,
} from './timingEngine';
import { buildTtsCacheKey, readTtsFromCache, writeTtsToCache } from './ttsCache';
import type {
  AzureTurkishVoiceId,
  RawAzureBookmarkEvent,
  RawAzureVisemeEvent,
  RawAzureWordEvent,
  TtsAudioFormat,
  TtsSynthesisRequest,
  TtsSynthesisResult,
} from './types';

function assertServerSide() {
  if (typeof window !== 'undefined') {
    throw new Error('Azure Speech SDK servisi yalnızca güvenli sunucu ortamında çalıştırılabilir.');
  }
}

function getAzureCredentials(): { key: string; region: string } {
  assertServerSide();
  const key = process.env.AZURE_SPEECH_KEY?.trim();
  const region = process.env.AZURE_SPEECH_REGION?.trim();
  if (!key || !region) {
    throw new Error(
      'Azure Speech kimlik bilgileri (AZURE_SPEECH_KEY / AZURE_SPEECH_REGION) sunucuda tanımlı değil.'
    );
  }
  return { key, region };
}

function measureWavDurationSec(wavBytes: Uint8Array): number {
  if (wavBytes.length <= 44) return 0;
  const view = new DataView(wavBytes.buffer, wavBytes.byteOffset, wavBytes.byteLength);
  const byteRate = view.getUint32(28, true);
  if (byteRate <= 0) return 0;
  return (wavBytes.length - 44) / byteRate;
}

function concatenateWavBuffers(buffers: Uint8Array[]): Uint8Array {
  if (buffers.length === 1) return buffers[0];
  const header = buffers[0].slice(0, 44);
  const pcmChunks = buffers.map((b) => (b.length > 44 ? b.slice(44) : new Uint8Array(0)));
  const totalPcmLen = pcmChunks.reduce((acc, c) => acc + c.length, 0);
  const merged = new Uint8Array(44 + totalPcmLen);
  merged.set(header, 0);
  let offset = 44;
  for (const chunk of pcmChunks) {
    merged.set(chunk, offset);
    offset += chunk.length;
  }
  const view = new DataView(merged.buffer);
  view.setUint32(4, 36 + totalPcmLen, true);
  view.setUint32(40, totalPcmLen, true);
  return merged;
}

function concatenateMp3Buffers(buffers: Uint8Array[]): Uint8Array {
  if (buffers.length === 1) return buffers[0];
  const totalLength = buffers.reduce((acc, b) => acc + b.length, 0);
  const merged = new Uint8Array(totalLength);
  let offset = 0;
  for (const b of buffers) {
    merged.set(b, offset);
    offset += b.length;
  }
  return merged;
}

interface SingleChunkSynthesisOutput {
  audioBytes: Uint8Array;
  audioDurationTicks: number;
  rawWords: RawAzureWordEvent[];
  rawBookmarks: RawAzureBookmarkEvent[];
  rawVisemes: RawAzureVisemeEvent[];
}

async function synthesizeSsmlChunkOnce(params: {
  ssml: string;
  key: string;
  region: string;
  format: TtsAudioFormat;
}): Promise<SingleChunkSynthesisOutput> {
  const speechConfig = sdk.SpeechConfig.fromSubscription(params.key, params.region);
  speechConfig.speechSynthesisOutputFormat =
    params.format === 'wav'
      ? sdk.SpeechSynthesisOutputFormat.Riff24Khz16BitMonoPcm
      : sdk.SpeechSynthesisOutputFormat.Audio24Khz48KBitRateMonoMp3;
  speechConfig.setProperty(sdk.PropertyId.SpeechServiceResponse_RequestSentenceBoundary, 'true');

  const synthesizer = new sdk.SpeechSynthesizer(speechConfig);
  const rawWords: RawAzureWordEvent[] = [];
  const rawBookmarks: RawAzureBookmarkEvent[] = [];
  const rawVisemes: RawAzureVisemeEvent[] = [];

  synthesizer.wordBoundary = (_sender, event) => {
    rawWords.push({
      text: event.text ?? '',
      audioOffsetTicks: Number(event.audioOffset) || 0,
      durationTicks: Number(event.duration) || 0,
      boundaryType: String(event.boundaryType ?? 'WordBoundary'),
      textOffset: typeof event.textOffset === 'number' ? event.textOffset : -1,
      wordLength: typeof event.wordLength === 'number' ? event.wordLength : 0,
    });
  };

  synthesizer.bookmarkReached = (_sender, event) => {
    rawBookmarks.push({
      mark: event.text ?? '',
      audioOffsetTicks: Number(event.audioOffset) || 0,
    });
  };

  synthesizer.visemeReceived = (_sender, event) => {
    rawVisemes.push({
      visemeId: Number(event.visemeId) || 0,
      audioOffsetTicks: Number(event.audioOffset) || 0,
    });
  };

  try {
    return await new Promise<SingleChunkSynthesisOutput>((resolve, reject) => {
      synthesizer.speakSsmlAsync(
        params.ssml,
        (result) => {
          if (result.reason === sdk.ResultReason.SynthesizingAudioCompleted) {
            const audioBytes = new Uint8Array(result.audioData);
            if (audioBytes.length < 128) {
              reject(new Error('Azure Speech SDK boş ses verisi döndürdü.'));
              return;
            }
            resolve({
              audioBytes,
              audioDurationTicks: Number(result.audioDuration) || 0,
              rawWords,
              rawBookmarks,
              rawVisemes,
            });
            return;
          }

          if (result.reason === sdk.ResultReason.Canceled) {
            const cancellation = sdk.CancellationDetails.fromResult(result);
            reject(
              new Error(
                `Azure Speech SDK iptal edildi (${cancellation.reason}): ${cancellation.errorDetails || result.errorDetails || 'Bilinmeyen hata'}`
              )
            );
            return;
          }

          reject(new Error(`Azure Speech SDK beklenmeyen durum: ${result.reason}`));
        },
        (err) => {
          reject(new Error(`Azure Speech SDK hatası: ${String(err)}`));
        }
      );
    });
  } finally {
    synthesizer.close();
  }
}

async function synthesizeChunkWithRetry(params: {
  ssml: string;
  key: string;
  region: string;
  format: TtsAudioFormat;
  maxAttempts?: number;
}): Promise<SingleChunkSynthesisOutput> {
  const maxAttempts = params.maxAttempts ?? 3;
  let lastError: unknown;

  for (let attempt = 1; attempt <= maxAttempts; attempt++) {
    try {
      return await synthesizeSsmlChunkOnce(params);
    } catch (err) {
      lastError = err;
      const msg = err instanceof Error ? err.message : String(err);
      const isAuthError = /401|403|Authentication|Unauthorized/i.test(msg);
      const isBadSsml = /400|Invalid|XML|SSML/i.test(msg);
      if (isAuthError || isBadSsml || attempt === maxAttempts) {
        throw err;
      }
      await new Promise((r) => setTimeout(r, 1200 * attempt));
    }
  }

  throw lastError instanceof Error ? lastError : new Error('Azure TTS sentezleme başarısız.');
}

/**
 * Merkezi Azure Neural TTS + Gerçek Zamanlama Sentez Servisi.
 * - Sunucu tarafında çalışır, API anahtarlarını istemciye sızdırmaz.
 * - WordBoundary, SentenceBoundary, BookmarkReached ve VisemeReceived olaylarını toplar.
 * - İçerik + ses profili + SSML sürümü hash'i ile önbellekler.
 */
export async function synthesizeWithAzureTts(
  request: TtsSynthesisRequest
): Promise<TtsSynthesisResult> {
  assertServerSide();

  const rawText = (request.text || '').trim();
  if (!rawText) {
    throw new Error('Seslendirilecek metin boş olamaz.');
  }

  const voice: AzureTurkishVoiceId = request.voice ?? 'tr-TR-AhmetNeural';
  const profile = AZURE_TURKISH_VOICES[voice] ?? AZURE_TURKISH_VOICES['tr-TR-AhmetNeural'];
  const rate = request.rate ?? profile.defaultRate;
  const pitch = request.pitch ?? profile.defaultPitch;
  const format: TtsAudioFormat = request.format ?? 'mp3';
  const fps = Math.max(1, request.fps ?? DEFAULT_VIDEO_FPS);

  const ssmlResult = buildPedagogicalSsml({
    text: rawText,
    voice,
    rate,
    pitch,
    style: request.style,
    leadingSilenceMs: request.leadingSilenceMs ?? 120,
    tailingSilenceMs: request.tailingSilenceMs ?? 250,
    emphasisWords: request.emphasisWords,
    bookmarks: request.bookmarks,
    autoPedagogicalPauses: request.autoPedagogicalPauses,
    sceneStartBookmark: request.sceneStartBookmark,
  });

  if (!ssmlResult.validation.valid) {
    throw new Error(`SSML doğrulama hatası: ${ssmlResult.validation.errors.join(' | ')}`);
  }

  const cacheKey = buildTtsCacheKey({
    ssml: ssmlResult.ssml,
    voice,
    rate,
    pitch,
    format,
    fps,
  });

  if (request.useCache !== false && !request.forceRefresh) {
    const cached = readTtsFromCache(cacheKey, format);
    if (cached) {
      return cached;
    }
  }

  const { key, region } = getAzureCredentials();

  const audioChunks: Uint8Array[] = [];
  const allWords: RawAzureWordEvent[] = [];
  const allBookmarks: RawAzureBookmarkEvent[] = [];
  const allVisemes: RawAzureVisemeEvent[] = [];

  let cumulativeOffsetTicks = 0;

  for (const chunkSsml of ssmlResult.chunks) {
    const chunkOut = await synthesizeChunkWithRetry({
      ssml: chunkSsml,
      key,
      region,
      format,
    });

    for (const w of chunkOut.rawWords) {
      allWords.push({
        ...w,
        audioOffsetTicks: w.audioOffsetTicks + cumulativeOffsetTicks,
      });
    }
    for (const bm of chunkOut.rawBookmarks) {
      allBookmarks.push({
        ...bm,
        audioOffsetTicks: bm.audioOffsetTicks + cumulativeOffsetTicks,
      });
    }
    for (const v of chunkOut.rawVisemes) {
      allVisemes.push({
        ...v,
        audioOffsetTicks: v.audioOffsetTicks + cumulativeOffsetTicks,
      });
    }

    audioChunks.push(chunkOut.audioBytes);

    const chunkMeasuredSec =
      format === 'wav'
        ? measureWavDurationSec(chunkOut.audioBytes)
        : mp3DurationSeconds(chunkOut.audioBytes);
    const chunkTicks =
      chunkOut.audioDurationTicks > 0
        ? chunkOut.audioDurationTicks
        : Math.round(chunkMeasuredSec * 1000 * TICKS_PER_MILLISECOND);

    cumulativeOffsetTicks += chunkTicks;
  }

  const audioBuffer =
    format === 'wav' ? concatenateWavBuffers(audioChunks) : concatenateMp3Buffers(audioChunks);

  const measuredAudioSec =
    format === 'wav' ? measureWavDurationSec(audioBuffer) : mp3DurationSeconds(audioBuffer);
  const sdkDurationMs = ticksToMs(cumulativeOffsetTicks);
  const durationMs =
    measuredAudioSec > 0
      ? Math.round(measuredAudioSec * 1000 * 100) / 100
      : sdkDurationMs;
  const durationSec = msToSec(durationMs);
  const durationFrames = Math.max(1, msToFrames(durationMs, fps));

  const bookmarkObjectMap: Record<string, string> = {};
  const bookmarkDescMap: Record<string, string> = {};
  for (const cue of request.bookmarks ?? []) {
    if (cue.targetObjectId) {
      bookmarkObjectMap[cue.mark] = cue.targetObjectId;
    }
    if (cue.description) {
      bookmarkDescMap[cue.mark] = cue.description;
    }
  }

  const normalized = normalizeAzureTimings({
    rawWords: allWords,
    rawBookmarks: allBookmarks,
    rawVisemes: allVisemes,
    plainText: ssmlResult.plainText,
    sceneId: request.sceneId,
    fps,
    highlights: request.highlights ?? request.emphasisWords,
    bookmarkObjectMap,
  });

  for (const bm of normalized.bookmarkTimings) {
    if (!bm.description && bookmarkDescMap[bm.mark]) {
      bm.description = bookmarkDescMap[bm.mark];
    }
  }

  const integrity = validateTimingIntegrity({
    audioDurationMs: durationMs,
    wordTimings: normalized.wordTimings,
    sentenceTimings: normalized.sentenceTimings,
    bookmarkTimings: normalized.bookmarkTimings,
    expectedBookmarks: ssmlResult.declaredBookmarks,
  });

  const isMaiVoice = voice.includes(':MAI-Voice-');
  const hasAudioWithoutWords =
    isMaiVoice && audioBuffer.length > 200 && durationMs > 0 && normalized.wordTimings.length === 0;
  if (!integrity.valid && !hasAudioWithoutWords) {
    throw new Error(
      `Zamanlama bütünlüğü doğrulaması başarısız: ${integrity.errors.join(' | ')}`
    );
  }

  const result: TtsSynthesisResult = {
    cacheKey,
    fromCache: false,
    provider: 'azure-speech-sdk',
    voice,
    format,
    mimeType: format === 'wav' ? 'audio/wav' : 'audio/mpeg',
    fps,
    audioBuffer,
    durationMs,
    durationSec,
    durationFrames,
    ssml: ssmlResult.ssml,
    wordTimings: normalized.wordTimings,
    sentenceTimings: normalized.sentenceTimings,
    bookmarkTimings: normalized.bookmarkTimings,
    visemeTimings: normalized.visemeTimings,
    integrity,
  };

  return request.useCache !== false ? writeTtsToCache(result) : result;
}
