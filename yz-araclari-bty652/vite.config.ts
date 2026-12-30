import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import type { Plugin } from 'vite';
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

const ALLOWED_VOICES = new Set([
  'tr-TR-Grant:MAI-Voice-2.1',
  'tr-TR-Elif:MAI-Voice-2.1',
  'tr-TR-Aydin:MAI-Voice-2.1',
  'tr-TR-Harper:MAI-Voice-2.1',
  'en-US-Ava:DragonHDOmniLatestNeural',
  'en-US-Andrew:DragonHDOmniLatestNeural',
]);
const DEFAULT_VOICE = 'tr-TR-Grant:MAI-Voice-2.1';
const MAX_TEXT_CHARS = 1200;
const OUTPUT_FORMAT = 'audio-24khz-48kbitrate-mono-mp3';
const CACHE_DIR = path.resolve(__dirname, '.azure-tts-cache');

function parseEnvFile(filePath: string): Record<string, string> {
  const out: Record<string, string> = {};
  if (!fs.existsSync(filePath)) return out;
  const content = fs.readFileSync(filePath, 'utf8');
  for (const rawLine of content.split(/\r?\n/)) {
    const line = rawLine.trim();
    if (!line || line.startsWith('#')) continue;
    const eq = line.indexOf('=');
    if (eq <= 0) continue;
    const key = line.slice(0, eq).trim();
    let val = line.slice(eq + 1).trim();
    if (
      (val.startsWith('"') && val.endsWith('"')) ||
      (val.startsWith("'") && val.endsWith("'"))
    ) {
      val = val.slice(1, -1);
    }
    out[key] = val;
  }
  return out;
}

function getAzureConfig(): { key?: string; region?: string } {
  const localEnv = parseEnvFile(path.resolve(__dirname, '.env.local'));
  const parentEnv = parseEnvFile(path.resolve(__dirname, '..', '.env.local'));
  const key = (
    process.env.AZURE_SPEECH_KEY ||
    localEnv.AZURE_SPEECH_KEY ||
    parentEnv.AZURE_SPEECH_KEY ||
    ''
  ).trim();
  const region = (
    process.env.AZURE_SPEECH_REGION ||
    localEnv.AZURE_SPEECH_REGION ||
    parentEnv.AZURE_SPEECH_REGION ||
    ''
  ).trim();
  return {
    key: key || undefined,
    region: region || undefined,
  };
}

function escapeXml(s: string): string {
  return s
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

const inFlight = new Map<string, Promise<Buffer>>();

async function synthesizeAzureMp3(
  text: string,
  voice: string,
  key: string,
  region: string
): Promise<Buffer> {
  const hash = crypto
    .createHash('sha256')
    .update(`${voice}|${OUTPUT_FORMAT}|${text}`)
    .digest('hex')
    .slice(0, 24);
  const cachePath = path.join(CACHE_DIR, `${hash}.mp3`);

  if (fs.existsSync(cachePath)) {
    return fs.readFileSync(cachePath);
  }

  const pending = inFlight.get(hash);
  if (pending) return pending;

  const job = (async () => {
    const isClassicVoice = !voice.includes(':');
    const silence = isClassicVoice
      ? '<mstts:silence type="Leading-exact" value="0ms"/><mstts:silence type="Tailing-exact" value="250ms"/>'
      : '';
    const lang = voice.startsWith('en-US-') ? 'en-US' : 'tr-TR';
    const ssml = `<speak version="1.0" xmlns="http://www.w3.org/2001/10/synthesis" xmlns:mstts="https://www.w3.org/2001/mstts" xml:lang="${lang}"><voice name="${escapeXml(voice)}">${silence}${escapeXml(text)}</voice></speak>`;
    const endpoint = `https://${region}.tts.speech.microsoft.com/cognitiveservices/v1`;
    const res = await fetch(endpoint, {
      method: 'POST',
      headers: {
        'Ocp-Apim-Subscription-Key': key,
        'Content-Type': 'application/ssml+xml',
        'X-Microsoft-OutputFormat': OUTPUT_FORMAT,
        'User-Agent': 'yz-araclari-bty652',
      },
      body: ssml,
    });
    if (!res.ok) {
      const detail = (await res.text().catch(() => '')).slice(0, 240);
      throw new Error(`Azure TTS ${res.status}: ${detail || res.statusText}`);
    }
    const buf = Buffer.from(await res.arrayBuffer());
    if (buf.length < 200) {
      throw new Error('Azure TTS boş ses döndürdü.');
    }
    fs.mkdirSync(CACHE_DIR, { recursive: true });
    fs.writeFileSync(cachePath, buf);
    return buf;
  })();

  inFlight.set(hash, job);
  try {
    return await job;
  } finally {
    inFlight.delete(hash);
  }
}

function azureTtsDevPlugin(): Plugin {
  return {
    name: 'azure-tts-dev-proxy',
    configureServer(server) {
      server.middlewares.use('/api/azure-tts', async (req, res) => {
        if (req.method === 'GET') {
          const cfg = getAzureConfig();
          res.statusCode = 200;
          res.setHeader('Content-Type', 'application/json; charset=utf-8');
          res.end(
            JSON.stringify({
              configured: Boolean(cfg.key && cfg.region),
              hasKey: Boolean(cfg.key),
              hasRegion: Boolean(cfg.region),
              voices: Array.from(ALLOWED_VOICES),
            })
          );
          return;
        }

        if (req.method !== 'POST') {
          res.statusCode = 405;
          res.end('Method Not Allowed');
          return;
        }

        const cfg = getAzureConfig();
        if (!cfg.key || !cfg.region) {
          res.statusCode = 500;
          res.setHeader('Content-Type', 'application/json; charset=utf-8');
          const missing = [
            !cfg.key ? 'AZURE_SPEECH_KEY' : null,
            !cfg.region ? 'AZURE_SPEECH_REGION' : null,
          ]
            .filter(Boolean)
            .join(', ');
          res.end(
            JSON.stringify({
              error: `Eksik Azure ayarı: ${missing}. yz-araclari-bty652/.env.local dosyasına ekleyip sunucuyu yeniden başlat.`,
            })
          );
          return;
        }

        try {
          const chunks: Buffer[] = [];
          for await (const chunk of req) {
            chunks.push(Buffer.isBuffer(chunk) ? chunk : Buffer.from(chunk));
          }
          const body = JSON.parse(Buffer.concat(chunks).toString('utf8') || '{}') as {
            text?: string;
            voice?: string;
          };
          const text = typeof body.text === 'string' ? body.text.trim() : '';
          const voice =
            typeof body.voice === 'string' && ALLOWED_VOICES.has(body.voice)
              ? body.voice
              : DEFAULT_VOICE;

          if (!text || text.length > MAX_TEXT_CHARS) {
            res.statusCode = 400;
            res.setHeader('Content-Type', 'application/json; charset=utf-8');
            res.end(
              JSON.stringify({
                error: `Metin boş veya çok uzun (en fazla ${MAX_TEXT_CHARS} karakter).`,
              })
            );
            return;
          }

          const mp3 = await synthesizeAzureMp3(text, voice, cfg.key, cfg.region);
          res.statusCode = 200;
          res.setHeader('Content-Type', 'audio/mpeg');
          res.setHeader('Cache-Control', 'private, max-age=604800');
          res.end(mp3);
        } catch (err) {
          res.statusCode = 500;
          res.setHeader('Content-Type', 'application/json; charset=utf-8');
          res.end(
            JSON.stringify({
              error: err instanceof Error ? err.message : 'Azure TTS hatası.',
            })
          );
        }
      });
    },
  };
}

export default defineConfig({
  plugins: [react(), azureTtsDevPlugin()],
  css: {
    postcss: {
      plugins: [],
    },
  },
  server: {
    port: 5175,
    host: true,
  },
});
