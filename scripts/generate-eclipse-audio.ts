import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import plan from '../docs/tutulma-sahne-plani.json';

const root = process.cwd();
const envPath = path.join(root, '.env.local');
const envText = fs.existsSync(envPath) ? fs.readFileSync(envPath, 'utf8') : '';
const readEnvKey = (name: string) =>
  process.env[name] || envText.match(new RegExp(`^\\s*${name}\\s*=\\s*["']?([^\\r\\n"']+)`, 'm'))?.[1]?.trim();

// Kullanıcı kuralı: Seslendirme anahtarı yalnızca GEMINI_API_KEY_VIDEOSES1 üzerinden okunur.
const apiKey = readEnvKey('GEMINI_API_KEY_VIDEOSES1');
if (!apiKey) {
  throw new Error(
    'GEMINI_API_KEY_VIDEOSES1 is missing in .env.local (or environment). Add GEMINI_API_KEY_VIDEOSES1 before generating Gemini TTS audio.'
  );
}

const outDir = path.join(root, 'public/studio/audio/projects/eclipse-topic');
fs.mkdirSync(outDir, { recursive: true });

const putString = (view: DataView, offset: number, value: string) => {
  for (let i = 0; i < value.length; i++) view.setUint8(offset + i, value.charCodeAt(i));
};

const wavFromPcm = (pcm: Uint8Array, sampleRate: number) => {
  const wav = new Uint8Array(44 + pcm.length);
  const v = new DataView(wav.buffer);
  putString(v, 0, 'RIFF');
  v.setUint32(4, 36 + pcm.length, true);
  putString(v, 8, 'WAVE');
  putString(v, 12, 'fmt ');
  v.setUint32(16, 16, true);
  v.setUint16(20, 1, true);
  v.setUint16(22, 1, true);
  v.setUint32(24, sampleRate, true);
  v.setUint32(28, sampleRate * 2, true);
  v.setUint16(32, 2, true);
  v.setUint16(34, 16, true);
  putString(v, 36, 'data');
  v.setUint32(40, pcm.length, true);
  wav.set(pcm, 44);
  return wav;
};

interface SentenceTiming {
  index: number;
  text: string;
  startSec: number;
  endSec: number;
}

interface WordTiming {
  text: string;
  startMs: number;
  endMs: number;
}

// WAV PCM enerji analizi ile cümle ve kelime zamanlamalarını çıkarır
function extractAcousticTimings(
  wavBuf: Buffer,
  narration: string,
  totalDurationSec: number
): { sentences: SentenceTiming[]; words: WordTiming[] } {
  const rawSentences = narration
    .split(/(?<=[.!?])\s+/)
    .map((s) => s.trim())
    .filter(Boolean);

  // WAV header (44 bytes) sonrası 16-bit PCM örnekleri
  const pcmStart = wavBuf.subarray(0, 4).toString() === 'RIFF' ? 44 : 0;
  const sampleCount = Math.floor((wavBuf.length - pcmStart) / 2);
  const frameSec = 0.05; // 50ms pencereler
  const samplesPerWindow = Math.max(1, Math.floor((sampleCount / Math.max(0.1, totalDurationSec)) * frameSec));

  const windowRms: number[] = [];
  for (let i = pcmStart; i + 1 < wavBuf.length; i += samplesPerWindow * 2) {
    let sumSq = 0;
    let count = 0;
    for (let j = i; j + 1 < Math.min(wavBuf.length, i + samplesPerWindow * 2); j += 2) {
      const sample = wavBuf.readInt16LE(j) / 32768;
      sumSq += sample * sample;
      count++;
    }
    windowRms.push(count > 0 ? Math.sqrt(sumSq / count) : 0);
  }

  // Sessizlik aralıklarını tespit et (>= 200ms düşük enerji)
  const silenceMidpointsSec: number[] = [];
  let silentRun = 0;
  const threshold = 0.015;
  for (let w = 0; w < windowRms.length; w++) {
    if (windowRms[w] < threshold) {
      silentRun++;
    } else {
      if (silentRun >= 4 && w - silentRun > 4 && w < windowRms.length - 4) {
        const midWindow = w - silentRun / 2;
        silenceMidpointsSec.push(Number((midWindow * frameSec).toFixed(3)));
      }
      silentRun = 0;
    }
  }

  // Cümle sınırlarını akustik sessizlik noktalarıyla veya kelime ağırlığıyla eşleştir
  const totalChars = rawSentences.reduce((sum, s) => sum + s.length, 0) || 1;
  const boundaries: number[] = [0];
  let cursor = 0;
  for (let i = 0; i < rawSentences.length - 1; i++) {
    cursor += (rawSentences[i].length / totalChars) * totalDurationSec;
    const nearest = silenceMidpointsSec.find((p) => Math.abs(p - cursor) < 1.1 && p > boundaries[boundaries.length - 1] + 0.5);
    boundaries.push(Number((nearest ?? cursor).toFixed(3)));
  }
  boundaries.push(Number(totalDurationSec.toFixed(3)));

  const sentences: SentenceTiming[] = rawSentences.map((text, idx) => ({
    index: idx,
    text,
    startSec: boundaries[idx],
    endSec: boundaries[idx + 1],
  }));

  const words: WordTiming[] = [];
  for (const s of sentences) {
    const tokens = s.text.split(/\s+/).filter(Boolean);
    const sChars = tokens.reduce((sum, t) => sum + t.length, 0) || 1;
    let wCursor = s.startSec * 1000;
    const sDurMs = Math.max(100, (s.endSec - s.startSec) * 1000);
    for (const tok of tokens) {
      const wDur = (tok.length / sChars) * sDurMs;
      words.push({
        text: tok,
        startMs: Math.round(wCursor),
        endMs: Math.round(wCursor + wDur),
      });
      wCursor += wDur;
    }
  }

  return { sentences, words };
}

const sleep = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

(async () => {
  const durations: Record<string, number> = {};
  const timings: Record<string, { sentences: SentenceTiming[]; words: WordTiming[] }> = {};
  const probePath = path.join(root, 'node_modules/@remotion/compositor-win32-x64-msvc/ffprobe.exe');

  for (const scene of plan.scenes) {
    const file = path.join(outDir, `${scene.id}.wav`);
    const prompt = `Bir 6. sınıf fen bilimleri öğretmeni gibi Türkçe, sıcak, anlaşılır ve akıcı oku. Yalnızca verilen anlatımı seslendir:\n${scene.narration}`;

    let response: Response | null = null;
    let errText = '';
    for (let attempt = 0; attempt < 4; attempt++) {
      response = await fetch(
        'https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash-preview-tts:generateContent',
        {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', 'x-goog-api-key': apiKey },
          body: JSON.stringify({
            contents: [{ parts: [{ text: prompt }] }],
            generationConfig: {
              responseModalities: ['AUDIO'],
              speechConfig: { voiceConfig: { prebuiltVoiceConfig: { voiceName: 'Kore' } } },
            },
          }),
        }
      );
      if (response.ok) break;
      errText = await response.text();
      if (response.status === 429 && attempt < 3) {
        const m = errText.match(/retry in\s+(\d+(?:\.\d+)?)s/i);
        const waitSec = m ? Math.ceil(Number(m[1])) + 2 : 25;
        console.log(`${scene.id}: 429 rate limit, waiting ${waitSec}s...`);
        await sleep(waitSec * 1000);
        continue;
      }
      throw new Error(`Gemini TTS ${response.status} for ${scene.id}: ${errText.slice(0, 300)}`);
    }

    if (!response || !response.ok) {
      throw new Error(`Gemini TTS failed for ${scene.id}: ${errText.slice(0, 300)}`);
    }

    const body = (await response.json()) as {
      candidates?: { content?: { parts?: { inlineData?: { data?: string; mimeType?: string } }[] } }[];
    };
    const audio = body.candidates?.[0]?.content?.parts?.find((p) => p.inlineData?.data)?.inlineData;
    if (!audio?.data) throw new Error(`Gemini returned no audio for ${scene.id}`);

    const raw = Buffer.from(audio.data, 'base64');
    const sampleRate = Number(audio.mimeType?.match(/rate=(\d+)/)?.[1] || 24000);
    const isWav = raw.subarray(0, 4).toString() === 'RIFF';
    const wav = isWav ? raw : Buffer.from(wavFromPcm(raw, sampleRate));
    fs.writeFileSync(file, wav);

    const duration = Number(
      execFileSync(probePath, ['-v', 'error', '-show_entries', 'format=duration', '-of', 'default=noprint_wrappers=1:nokey=1', file], {
        encoding: 'utf8',
      }).trim()
    );
    durations[scene.id] = duration;
    timings[scene.id] = extractAcousticTimings(wav, scene.narration, duration);
    console.log(`${scene.id}: ${duration.toFixed(2)}s (${timings[scene.id].sentences.length} sentences)`);
  }

  fs.writeFileSync(path.join(outDir, 'durations.json'), JSON.stringify(durations, null, 2));
  fs.writeFileSync(path.join(outDir, 'timings.json'), JSON.stringify(timings, null, 2));
  console.log(`Gemini TTS audio, durations.json, and timings.json saved in ${outDir}`);
})().catch((error: unknown) => {
  console.error(error instanceof Error ? error.message : error);
  process.exitCode = 1;
});
