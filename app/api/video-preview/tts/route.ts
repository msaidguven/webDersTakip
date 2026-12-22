import { NextRequest, NextResponse } from 'next/server';
import { mp3DurationSeconds } from '@/app/src/lib/narration/mp3';
import { synthesizeWithAzureTts } from '@/app/studio/tts/azureSpeechService';
import type { AzureTurkishVoiceId } from '@/app/studio/tts/types';

export const runtime = 'nodejs';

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

export async function POST(request: NextRequest) {
  try {
    const body = (await request.json()) as {
      sceneId?: string;
      text?: string;
      segments?: NarrationSegmentInput[];
      voice?: AzureTurkishVoiceId;
      rate?: string;
    };

    const sceneId = (body.sceneId || '').trim();
    const text = (body.text || '').trim();
    const segments = Array.isArray(body.segments)
      ? body.segments.filter((s) => typeof s?.text === 'string' && s.text.trim().length > 0)
      : [];
    const ALLOWED_VOICES: AzureTurkishVoiceId[] = [
      'tr-TR-Elif:MAI-Voice-2.1',
      'tr-TR-Aydin:MAI-Voice-2.1',
      'tr-TR-Grant:MAI-Voice-2.1',
      'tr-TR-Harper:MAI-Voice-2.1',
    ];
    const voice: AzureTurkishVoiceId =
      body.voice && ALLOWED_VOICES.includes(body.voice) ? body.voice : 'tr-TR-Elif:MAI-Voice-2.1';
    const isHd = voice.includes(':');
    const rate = body.rate || (isHd ? '0%' : '-2%');

    if (!sceneId || (!text && segments.length === 0)) {
      return NextResponse.json(
        { ok: false, error: 'sceneId ve text alanları zorunludur.' },
        { status: 400 }
      );
    }

    if (!process.env.AZURE_SPEECH_KEY?.trim() || !process.env.AZURE_SPEECH_REGION?.trim()) {
      return NextResponse.json(
        {
          ok: false,
          error:
            'Sunucuda AZURE_SPEECH_KEY veya AZURE_SPEECH_REGION tanımlı değil. Lütfen .env.local ayarlarını kontrol edin.',
        },
        { status: 503 }
      );
    }

    if (segments.length > 0) {
      const parts: Uint8Array[] = [];
      const mergedTimings: Array<{ word: string; startSec: number; endSec: number }> = [];
      let cursorSec = 0;
      let allCached = true;

      for (let i = 0; i < segments.length; i++) {
        const seg = segments[i];
        const segResult = await synthesizeWithAzureTts({
          sceneId: `${sceneId}__seg${i}`,
          text: seg.text.trim(),
          voice,
          rate,
          pitch: '0%',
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

      const totalDurationSec = Number((mp3DurationSeconds(mergedBuffer) || cursorSec).toFixed(2));
      const audioBase64 = Buffer.from(mergedBuffer).toString('base64');

      return NextResponse.json({
        ok: true,
        sceneId,
        voice,
        mimeType: 'audio/mpeg',
        audioBase64,
        durationSec: totalDurationSec,
        fromCache: allCached,
        wordCount: mergedTimings.length,
        wordTimings: mergedTimings,
      });
    }

    const result = await synthesizeWithAzureTts({
      sceneId,
      text,
      voice,
      rate,
      pitch: '0%',
      format: 'mp3',
      leadingSilenceMs: isHd ? 0 : 200,
      tailingSilenceMs: isHd ? 0 : 300,
      autoPedagogicalPauses: !isHd,
    });

    const audioBase64 = Buffer.from(result.audioBuffer).toString('base64');

    return NextResponse.json({
      ok: true,
      sceneId,
      voice,
      mimeType: 'audio/mpeg',
      audioBase64,
      durationSec: result.durationSec,
      fromCache: result.fromCache,
      wordCount: result.wordTimings.length,
      wordTimings: result.wordTimings.map((w) => ({
        word: w.word,
        startSec: w.startSec,
        endSec: w.endSec,
      })),
    });
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Azure TTS seslendirme sırasında bir hata oluştu.';
    return NextResponse.json({ ok: false, error: message }, { status: 500 });
  }
}
