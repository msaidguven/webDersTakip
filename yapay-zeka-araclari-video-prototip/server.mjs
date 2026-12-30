import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT_DIR = path.resolve(__dirname, '..');
const CACHE_DIR = path.join(__dirname, '.tts-cache');
const PORT = Number(process.env.PORT || 4173);

const require = createRequire(import.meta.url);
const sdk = require(path.join(ROOT_DIR, 'node_modules', 'microsoft-cognitiveservices-speech-sdk'));

// Minimal .env.local reader (never logs secret values)
function loadEnvFile(envPath) {
  if (!fs.existsSync(envPath)) return;
  const content = fs.readFileSync(envPath, 'utf8');
  for (const line of content.split(/\r?\n/)) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith('#')) continue;
    const eqIdx = trimmed.indexOf('=');
    if (eqIdx === -1) continue;
    const key = trimmed.slice(0, eqIdx).trim();
    let val = trimmed.slice(eqIdx + 1).trim();
    if ((val.startsWith('"') && val.endsWith('"')) || (val.startsWith("'") && val.endsWith("'"))) {
      val = val.slice(1, -1);
    }
    if (!process.env[key]) {
      process.env[key] = val;
    }
  }
}

loadEnvFile(path.join(ROOT_DIR, '.env.local'));
fs.mkdirSync(CACHE_DIR, { recursive: true });

const ALLOWED_VOICES = new Set([
  'tr-TR-Grant:MAI-Voice-2.1',
  'tr-TR-Elif:MAI-Voice-2.1',
  'tr-TR-Aydin:MAI-Voice-2.1',
  'tr-TR-Harper:MAI-Voice-2.1',
  'tr-TR-AhmetNeural',
  'tr-TR-EmelNeural',
]);

const ALLOWED_RATES = new Set(['-8%', '-5%', '-2%', '0%', '+4%', '+8%']);
const MAX_TEXT_CHARS = 2500;
const inFlight = new Map();

function escapeXml(str) {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

function buildSsml(text, voice, rate) {
  return [
    `<speak version="1.0" xmlns="http://www.w3.org/2001/10/synthesis" xml:lang="tr-TR">`,
    `<voice name="${escapeXml(voice)}">`,
    `<prosody rate="${escapeXml(rate)}">${escapeXml(text)}</prosody>`,
    `</voice>`,
    `</speak>`,
  ].join('');
}

function buildHash(voice, rate, text) {
  return crypto
    .createHash('sha256')
    .update(`v1|${voice}|${rate}|${text}`)
    .digest('hex')
    .slice(0, 24);
}

/** Rough MP3 duration estimator from MPEG-2 Layer III 24kHz 48kbps frames (144 bytes = 0.024s). */
function estimateMp3DurationSec(bytes) {
  if (!bytes || bytes.length < 144) return 0;
  // Walk valid MPEG sync frames for accuracy
  let pos = 0;
  let totalSec = 0;
  while (pos + 4 <= bytes.length) {
    if (bytes[pos] === 0xff && (bytes[pos + 1] & 0xe0) === 0xe0) {
      const versionBits = (bytes[pos + 1] >> 3) & 0x03;
      const layerBits = (bytes[pos + 1] >> 1) & 0x03;
      const bitrateIdx = (bytes[pos + 2] >> 4) & 0x0f;
      const srIdx = (bytes[pos + 2] >> 2) & 0x03;
      const padding = (bytes[pos + 2] >> 1) & 0x01;
      if (layerBits === 1 && bitrateIdx > 0 && bitrateIdx < 15 && srIdx < 3) {
        const isMpeg1 = versionBits === 3;
        const brTable = isMpeg1
          ? [0, 32, 40, 48, 56, 64, 80, 96, 112, 128, 160, 192, 224, 256, 320]
          : [0, 8, 16, 24, 32, 40, 48, 56, 64, 80, 96, 112, 128, 144, 160];
        const srTable = isMpeg1 ? [44100, 48000, 32000] : [22050, 24000, 16000];
        const bitrate = brTable[bitrateIdx] * 1000;
        const sr = srTable[srIdx];
        const samplesPerFrame = isMpeg1 ? 1152 : 576;
        const frameLen = Math.floor(((samplesPerFrame / 8) * bitrate) / sr) + padding;
        if (frameLen > 0) {
          totalSec += samplesPerFrame / sr;
          pos += frameLen;
          continue;
        }
      }
    }
    pos += 1;
  }
  return totalSec > 0 ? Number(totalSec.toFixed(2)) : Number(((bytes.length / 144) * 0.024).toFixed(2));
}

async function synthesizeAzureMp3({ text, voice, rate }) {
  const key = process.env.AZURE_SPEECH_KEY?.trim();
  const region = process.env.AZURE_SPEECH_REGION?.trim();
  if (!key || !region) {
    throw new Error('AZURE_SPEECH_KEY veya AZURE_SPEECH_REGION .env.local içinde tanımlı değil.');
  }

  const speechConfig = sdk.SpeechConfig.fromSubscription(key, region);
  speechConfig.speechSynthesisOutputFormat =
    sdk.SpeechSynthesisOutputFormat.Audio24Khz48KBitRateMonoMp3;

  const synthesizer = new sdk.SpeechSynthesizer(speechConfig);
  const ssml = buildSsml(text, voice, rate);

  try {
    return await new Promise((resolve, reject) => {
      synthesizer.speakSsmlAsync(
        ssml,
        (result) => {
          if (result.reason === sdk.ResultReason.SynthesizingAudioCompleted) {
            const audioBytes = new Uint8Array(result.audioData);
            if (audioBytes.length < 128) {
              reject(new Error('Azure boş ses verisi döndürdü.'));
              return;
            }
            resolve(audioBytes);
          } else {
            reject(
              new Error(result.errorDetails || `Azure TTS başarısız (reason: ${result.reason}).`)
            );
          }
        },
        (err) => reject(new Error(String(err)))
      );
    });
  } finally {
    synthesizer.close();
  }
}

function readJsonBody(req, limitBytes = 32 * 1024) {
  return new Promise((resolve, reject) => {
    let size = 0;
    const chunks = [];
    req.on('data', (chunk) => {
      size += chunk.length;
      if (size > limitBytes) {
        reject(new Error('İstek gövdesi çok büyük.'));
        req.destroy();
        return;
      }
      chunks.push(chunk);
    });
    req.on('end', () => {
      try {
        const raw = Buffer.concat(chunks).toString('utf8');
        resolve(raw ? JSON.parse(raw) : {});
      } catch {
        reject(new Error('Geçersiz JSON gövdesi.'));
      }
    });
    req.on('error', reject);
  });
}

function sendJson(res, status, data) {
  const body = JSON.stringify(data);
  res.writeHead(status, { 'Content-Type': 'application/json; charset=utf-8' });
  res.end(body);
}

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.map': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.mp3': 'audio/mpeg',
};

const server = http.createServer(async (req, res) => {
  const urlPath = (req.url || '/').split('?')[0];

  // Azure TTS synthesis endpoint (local prototype only)
  if (req.method === 'POST' && urlPath === '/api/tts') {
    try {
      const body = await readJsonBody(req);
      const text = typeof body.text === 'string' ? body.text.trim() : '';
      const voice = typeof body.voice === 'string' ? body.voice.trim() : 'tr-TR-Grant:MAI-Voice-2.1';
      const rate = typeof body.rate === 'string' ? body.rate.trim() : '0%';
      const checkOnly = Boolean(body.checkOnly);

      if (!text || text.length > MAX_TEXT_CHARS) {
        sendJson(res, 400, { error: 'Geçersiz metin uzunluğu.' });
        return;
      }
      if (!ALLOWED_VOICES.has(voice)) {
        sendJson(res, 400, { error: 'Desteklenmeyen ses profili.' });
        return;
      }
      if (!ALLOWED_RATES.has(rate)) {
        sendJson(res, 400, { error: 'Desteklenmeyen konuşma hızı.' });
        return;
      }

      const hash = buildHash(voice, rate, text);
      const mp3Path = path.join(CACHE_DIR, `${hash}.mp3`);
      const audioUrl = `/api/tts-audio/${hash}.mp3`;

      if (fs.existsSync(mp3Path)) {
        const bytes = fs.readFileSync(mp3Path);
        sendJson(res, 200, {
          hash,
          audioUrl,
          durationSec: estimateMp3DurationSec(bytes),
          fromCache: true,
        });
        return;
      }

      if (checkOnly) {
        sendJson(res, 200, { hash, cached: false });
        return;
      }

      let task = inFlight.get(hash);
      if (!task) {
        task = synthesizeAzureMp3({ text, voice, rate })
          .then((audioBytes) => {
            fs.writeFileSync(mp3Path, audioBytes);
            return {
              hash,
              audioUrl,
              durationSec: estimateMp3DurationSec(audioBytes),
              fromCache: false,
            };
          })
          .finally(() => {
            inFlight.delete(hash);
          });
        inFlight.set(hash, task);
      }

      const result = await task;
      sendJson(res, 200, result);
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Seslendirme hatası.';
      sendJson(res, 500, { error: msg });
    }
    return;
  }

  // Serve cached MP3 audio safely
  if (req.method === 'GET' && urlPath.startsWith('/api/tts-audio/')) {
    const fileName = path.basename(urlPath);
    if (!/^[a-f0-9]{24}\.mp3$/.test(fileName)) {
      res.writeHead(400);
      res.end('Bad request');
      return;
    }
    const mp3Path = path.join(CACHE_DIR, fileName);
    if (!fs.existsSync(mp3Path)) {
      res.writeHead(404);
      res.end('Not found');
      return;
    }
    const stat = fs.statSync(mp3Path);
    res.writeHead(200, {
      'Content-Type': 'audio/mpeg',
      'Content-Length': stat.size,
      'Cache-Control': 'public, max-age=604800',
      'Accept-Ranges': 'bytes',
    });
    fs.createReadStream(mp3Path).pipe(res);
    return;
  }

  // Static files
  const filePath = path.join(__dirname, urlPath === '/' ? 'index.html' : urlPath);
  if (!filePath.startsWith(__dirname)) {
    res.writeHead(403);
    res.end('Forbidden');
    return;
  }

  fs.readFile(filePath, (err, content) => {
    if (err) {
      res.writeHead(404);
      res.end('Not found');
      return;
    }
    const ext = path.extname(filePath);
    res.writeHead(200, { 'Content-Type': MIME[ext] || 'application/octet-stream' });
    res.end(content);
  });
});

server.listen(PORT, '127.0.0.1', () => {
  console.log(`Yapay Zeka Araclari Video Prototype ready: http://127.0.0.1:${PORT}`);
});
