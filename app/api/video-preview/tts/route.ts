import { NextRequest, NextResponse } from 'next/server';
import { synthesizeWithAzureTts } from '@/app/studio/tts/azureSpeechService';
import type { AzureTurkishVoiceId } from '@/app/studio/tts/types';

export const runtime = 'nodejs';

export async function POST(request: NextRequest) {
  try {
    const body = (await request.json()) as {
      sceneId?: string;
      text?: string;
      voice?: AzureTurkishVoiceId;
      rate?: string;
    };

    const sceneId = (body.sceneId || '').trim();
    const text = (body.text || '').trim();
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

    if (!sceneId || !text) {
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
