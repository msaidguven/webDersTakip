import { NextRequest, NextResponse } from 'next/server';
import { requireStudioAdmin } from '@/app/studio/auth/studioAdminAuth';
import { synthesizeWithAzureTts } from '@/app/studio/tts/azureSpeechService';
import type { AzureTurkishVoiceId, TtsAudioFormat } from '@/app/studio/tts/types';

export async function POST(request: NextRequest) {
  const auth = await requireStudioAdmin();
  if (!auth.ok) return auth.response;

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
    const body = (await request.json()) as {
      ssmlText?: string;
      voice?: AzureTurkishVoiceId;
      rate?: string;
      pitch?: string;
      format?: TtsAudioFormat;
      fps?: number;
      forceRefresh?: boolean;
    };

    const ssmlText = body.ssmlText;
    if (!ssmlText || typeof ssmlText !== 'string') {
      return NextResponse.json({ error: 'ssmlText alanı zorunludur.' }, { status: 400 });
    }

    // <bookmark mark="..."/> etiketlerini [[bookmark:...]] olarak koruyup merkezi motora aktar
    const normalizedInput = ssmlText
      .replace(/<\/?speak[^>]*>/gi, '')
      .replace(/<\/?voice[^>]*>/gi, '')
      .replace(/<bookmark\s+mark=["']([^"']+)["']\s*\/>/gi, '[[bookmark:$1]]')
      .replace(/<[^>]+>/g, ' ')
      .replace(/\s+/g, ' ')
      .trim();

    const result = await synthesizeWithAzureTts({
      text: normalizedInput,
      voice: body.voice ?? 'tr-TR-AhmetNeural',
      rate: body.rate,
      pitch: body.pitch,
      format: body.format ?? 'mp3',
      fps: body.fps ?? 30,
      forceRefresh: body.forceRefresh,
    });

    const bookmarks = result.bookmarkTimings.map((bm) => ({
      id: bm.mark,
      timeSec: bm.timeSec,
      sceneId: bm.mark,
      label: bm.description || bm.mark,
    }));

    return NextResponse.json({
      configured: true,
      fromCache: result.fromCache,
      cacheKey: result.cacheKey,
      voice: result.voice,
      mimeType: result.mimeType,
      audioBase64: Buffer.from(result.audioBuffer).toString('base64'),
      publicAudioUrl: result.publicAudioUrl,
      durationInSeconds: result.durationSec,
      durationMs: result.durationMs,
      bookmarks,
      bookmarkTimings: result.bookmarkTimings,
      wordTimings: result.wordTimings,
      sentenceTimings: result.sentenceTimings,
      ssmlWithBookmarks: result.ssml,
      integrity: result.integrity,
      message: `Azure Neural TTS (${result.voice}) ile ${result.wordTimings.length} kelime ve ${result.bookmarkTimings.length} yer imi zamanlaması üretildi.`,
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
