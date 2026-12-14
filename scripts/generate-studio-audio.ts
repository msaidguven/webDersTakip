import fs from 'node:fs';
import path from 'node:path';
import { mp3DurationSeconds } from '../app/src/lib/narration/mp3';

// Load .env.local without logging secrets
function loadEnvLocal() {
  const envPath = path.resolve(process.cwd(), '.env.local');
  if (!fs.existsSync(envPath)) return;
  const lines = fs.readFileSync(envPath, 'utf8').split(/\r?\n/);
  for (const line of lines) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith('#')) continue;
    const eqIdx = trimmed.indexOf('=');
    if (eqIdx <= 0) continue;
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

loadEnvLocal();

const AUDIO_DIR = path.resolve(process.cwd(), 'public', 'studio', 'audio');
const SFX_DIR = path.join(AUDIO_DIR, 'sfx');
fs.mkdirSync(SFX_DIR, { recursive: true });

const OUTPUT_FORMAT = 'audio-24khz-48kbitrate-mono-mp3';
const VOICE = 'tr-TR-AhmetNeural';

const SCENES_SCRIPT = [
  {
    id: 'doc_scene_1_intro',
    label: 'Giriş — Yazılım Lisansları',
    leadSilenceMs: 450,
    tailSilenceMs: 600,
    text: 'Bilgisayarımızda kullandığımız her yazılımın bir kullanım hakkı vardır. Peki bu haklar nasıl belirlenir? Gelin yazılım lisanslarının dünyasını yakından inceleyelim.',
  },
  {
    id: 'doc_scene_2_licensed',
    label: 'Lisanslı Yazılımlar',
    leadSilenceMs: 350,
    tailSilenceMs: 650,
    text: 'Lisanslı yazılımlar genellikle ücret ödenerek edinilir ve kaynak kodları gizli tutulur. Ödeme yaptığımızda yazılımın sahibi değil, lisans anahtarıyla belirlenen yasal kullanım hakkını kazanırız.',
  },
  {
    id: 'doc_scene_3_opensource',
    label: 'Açık Kaynak Kodlu Yazılımlar',
    leadSilenceMs: 350,
    tailSilenceMs: 650,
    text: 'Açık kaynak kodlu yazılımlarda ise tablo tamamen değişir. Kaynak kodları herkese açıktır. Geliştiriciler bu kodları inceleyebilir, hataları düzelterek değiştirebilir ve özgürce paylaşabilir.',
  },
  {
    id: 'doc_scene_4_freeware_shareware',
    label: 'Freeware ve Shareware',
    leadSilenceMs: 350,
    tailSilenceMs: 650,
    text: 'Freeware yazılımlar kaynak kodları kapalı olsa da tamamen ücretsizdir. Shareware yazılımlar ise belirli bir deneme süresi sunar; süre dolduğunda kullanıma devam etmek için lisans satın alınması gerekir.',
  },
  {
    id: 'doc_scene_5_security',
    label: 'Güvenlik ve Dijital Sorumluluk',
    leadSilenceMs: 350,
    tailSilenceMs: 650,
    text: 'Bilinmeyen kaynaklardan indirilen veya kırılmış yazılımlar ücretsiz değildir. Zararlı yazılım bulaşması, veri kaybı ve lisans ihlali gibi ciddi riskler taşır. Bu yüzden yazılımları yalnızca güvenilir resmî kaynaklardan indirmeliyiz.',
  },
  {
    id: 'doc_scene_6_finale',
    label: 'Final — Karşılaştırma ve Mesaj',
    leadSilenceMs: 350,
    tailSilenceMs: 1400,
    text: 'Her lisans türü ücret, kaynak kodu erişimi ve kullanım süresi bakımından farklı kurallar içerir. Unutmayalım: Teknolojiyi doğru kullanmak, dijital haklara saygı duymakla başlar.',
  },
];

const escapeXml = (s: string) =>
  s
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');

async function synthesizeAzureSegment(
  text: string,
  leadMs: number,
  tailMs: number,
  key: string,
  region: string
): Promise<Uint8Array> {
  const ssml = `<speak version="1.0" xmlns="http://www.w3.org/2001/10/synthesis" xmlns:mstts="https://www.w3.org/2001/mstts" xml:lang="tr-TR">
  <voice name="${VOICE}">
    <mstts:silence type="Leading-exact" value="${leadMs}ms"/>
    <mstts:silence type="Tailing-exact" value="${tailMs}ms"/>
    <prosody rate="+2%" pitch="-1%">${escapeXml(text)}</prosody>
  </voice>
</speak>`;

  const res = await fetch(`https://${region}.tts.speech.microsoft.com/cognitiveservices/v1`, {
    method: 'POST',
    headers: {
      'Ocp-Apim-Subscription-Key': key,
      'Content-Type': 'application/ssml+xml',
      'X-Microsoft-OutputFormat': OUTPUT_FORMAT,
      'User-Agent': 'derstakip-ai-studio-pro',
    },
    body: ssml,
  });

  if (!res.ok) {
    const errText = await res.text();
    throw new Error(`Azure TTS ${res.status}: ${errText.slice(0, 220)}`);
  }

  return new Uint8Array(await res.arrayBuffer());
}

// --- Procedural Cinema WAV Encoder ---
function writeWavStereo(filePath: string, sampleRate: number, left: Float32Array, right: Float32Array) {
  const numSamples = left.length;
  const numChannels = 2;
  const bytesPerSample = 2;
  const dataSize = numSamples * numChannels * bytesPerSample;
  const buffer = Buffer.alloc(44 + dataSize);

  buffer.write('RIFF', 0);
  buffer.writeUInt32LE(36 + dataSize, 4);
  buffer.write('WAVE', 8);
  buffer.write('fmt ', 12);
  buffer.writeUInt32LE(16, 16);
  buffer.writeUInt16LE(1, 20); // PCM
  buffer.writeUInt16LE(numChannels, 22);
  buffer.writeUInt32LE(sampleRate, 24);
  buffer.writeUInt32LE(sampleRate * numChannels * bytesPerSample, 28);
  buffer.writeUInt16LE(numChannels * bytesPerSample, 32);
  buffer.writeUInt16LE(16, 34);
  buffer.write('data', 36);
  buffer.writeUInt32LE(dataSize, 40);

  let offset = 44;
  for (let i = 0; i < numSamples; i++) {
    const l = Math.max(-1, Math.min(1, left[i]));
    const r = Math.max(-1, Math.min(1, right[i]));
    buffer.writeInt16LE(Math.round(l * 32767), offset);
    buffer.writeInt16LE(Math.round(r * 32767), offset + 2);
    offset += 4;
  }

  fs.writeFileSync(filePath, buffer);
}

// Generate warm, subtle Netflix-style tech documentary ambient underscore
function generateAmbientBed(durationSec: number, outPath: string) {
  const sr = 44100;
  const total = Math.ceil(durationSec * sr);
  const left = new Float32Array(total);
  const right = new Float32Array(total);

  // Progression: Dm9 -> Bbmaj7 -> Fmaj7 -> Csus2 (cinematic contemplative)
  const chords = [
    [146.83, 220.0, 261.63, 329.63], // Dm9
    [116.54, 174.61, 220.0, 293.66], // Bbmaj7
    [174.61, 220.0, 261.63, 329.63], // Fmaj7
    [130.81, 196.0, 261.63, 293.66], // Csus2
  ];
  const chordDur = 8.0; // 8 seconds per chord

  for (let i = 0; i < total; i++) {
    const t = i / sr;
    const chordIdx = Math.floor(t / chordDur) % chords.length;
    const nextIdx = (chordIdx + 1) % chords.length;
    const localT = (t % chordDur) / chordDur;
    const cross = localT > 0.85 ? (localT - 0.85) / 0.15 : 0;

    let l = 0;
    let r = 0;

    // Warm layered pad
    const curChord = chords[chordIdx];
    const nxtChord = chords[nextIdx];
    for (let k = 0; k < curChord.length; k++) {
      const f1 = curChord[k];
      const f2 = nxtChord[k];
      const freq = f1 * (1 - cross) + f2 * cross;
      const detuneL = 1 + (k % 2 === 0 ? 0.0018 : -0.0015);
      const detuneR = 1 + (k % 2 === 0 ? -0.0016 : 0.0019);
      const breath = 0.72 + 0.28 * Math.sin(2 * Math.PI * (0.14 + k * 0.03) * t);
      const amp = (k === 0 ? 0.18 : 0.11) * breath;
      l += (Math.sin(2 * Math.PI * freq * detuneL * t) + 0.25 * Math.sin(4 * Math.PI * freq * detuneL * t)) * amp;
      r += (Math.sin(2 * Math.PI * freq * detuneR * t) + 0.25 * Math.sin(4 * Math.PI * freq * detuneR * t)) * amp;
    }

    // Deep sub bass pulse (gentle documentary heartbeat)
    const subFreq = curChord[0] * 0.5;
    const pulseEnv = 0.55 + 0.45 * Math.sin(2 * Math.PI * 0.5 * t);
    const sub = Math.sin(2 * Math.PI * subFreq * t) * 0.16 * pulseEnv;
    l += sub;
    r += sub;

    // Subtle glassy documentary arpeggio ping every 1.0s
    const beatT = t % 1.0;
    const arpNote = curChord[Math.floor(t) % curChord.length] * 2;
    const arpEnv = Math.exp(-beatT * 5.2) * (1 - Math.exp(-beatT * 80));
    const arp = Math.sin(2 * Math.PI * arpNote * t) * 0.055 * arpEnv;
    const pan = 0.5 + 0.35 * Math.sin(t * 0.7);
    l += arp * (1 - pan);
    r += arp * pan;

    // Master fade in (2s) and fade out (3s)
    const fadeIn = Math.min(1, t / 2.0);
    const fadeOut = Math.min(1, (durationSec - t) / 3.0);
    const env = Math.max(0, fadeIn * fadeOut) * 0.65;

    left[i] = l * env;
    right[i] = r * env;
  }

  writeWavStereo(outPath, sr, left, right);
}

// Generate clean procedural SFX assets
function generateSfxAssets() {
  const sr = 44100;

  // 1. Soft cinema whoosh (transition)
  {
    const dur = 0.85;
    const n = Math.ceil(dur * sr);
    const l = new Float32Array(n);
    const r = new Float32Array(n);
    let lpL = 0;
    let lpR = 0;
    for (let i = 0; i < n; i++) {
      const t = i / sr;
      const p = t / dur;
      const env = Math.sin(Math.PI * p) ** 1.8;
      const noiseL = Math.random() * 2 - 1;
      const noiseR = Math.random() * 2 - 1;
      const alpha = 0.02 + 0.14 * Math.sin(Math.PI * p);
      lpL += alpha * (noiseL - lpL);
      lpR += alpha * (noiseR - lpR);
      const tone = Math.sin(2 * Math.PI * (90 + 180 * p) * t) * 0.12;
      l[i] = (lpL * 0.55 + tone) * env * 0.7;
      r[i] = (lpR * 0.55 + tone) * env * 0.7;
    }
    writeWavStereo(path.join(SFX_DIR, 'whoosh.wav'), sr, l, r);
  }

  // 2. Digital chime / intro shimmer
  {
    const dur = 1.4;
    const n = Math.ceil(dur * sr);
    const l = new Float32Array(n);
    const r = new Float32Array(n);
    const freqs = [523.25, 659.25, 783.99, 1046.5];
    for (let i = 0; i < n; i++) {
      const t = i / sr;
      let valL = 0;
      let valR = 0;
      freqs.forEach((f, idx) => {
        const dt = Math.max(0, t - idx * 0.06);
        const env = dt > 0 ? Math.exp(-dt * 3.4) * (1 - Math.exp(-dt * 120)) : 0;
        valL += Math.sin(2 * Math.PI * f * dt) * env * 0.16;
        valR += Math.sin(2 * Math.PI * f * 1.003 * dt) * env * 0.16;
      });
      l[i] = valL;
      r[i] = valR;
    }
    writeWavStereo(path.join(SFX_DIR, 'chime.wav'), sr, l, r);
  }

  // 3. License key unlock click + harmonic confirmation
  {
    const dur = 0.9;
    const n = Math.ceil(dur * sr);
    const l = new Float32Array(n);
    const r = new Float32Array(n);
    for (let i = 0; i < n; i++) {
      const t = i / sr;
      const click = Math.exp(-t * 60) * Math.sin(2 * Math.PI * 1400 * t) * 0.35;
      const dt2 = Math.max(0, t - 0.12);
      const confirm =
        dt2 > 0
          ? Math.exp(-dt2 * 5.0) *
            (Math.sin(2 * Math.PI * 587.33 * dt2) * 0.25 + Math.sin(2 * Math.PI * 880 * dt2) * 0.2)
          : 0;
      l[i] = click + confirm;
      r[i] = click + confirm * 0.96;
    }
    writeWavStereo(path.join(SFX_DIR, 'unlock.wav'), sr, l, r);
  }

  // 4. Open source code pulse
  {
    const dur = 1.1;
    const n = Math.ceil(dur * sr);
    const l = new Float32Array(n);
    const r = new Float32Array(n);
    const notes = [440, 554.37, 659.25, 880];
    for (let i = 0; i < n; i++) {
      const t = i / sr;
      let s = 0;
      notes.forEach((f, idx) => {
        const dt = t - idx * 0.14;
        if (dt >= 0) {
          s += Math.sin(2 * Math.PI * f * dt) * Math.exp(-dt * 7.5) * 0.18;
        }
      });
      l[i] = s;
      r[i] = s;
    }
    writeWavStereo(path.join(SFX_DIR, 'code-pulse.wav'), sr, l, r);
  }

  // 5. Security alert pulse (controlled documentary warning tone)
  {
    const dur = 1.0;
    const n = Math.ceil(dur * sr);
    const l = new Float32Array(n);
    const r = new Float32Array(n);
    for (let i = 0; i < n; i++) {
      const t = i / sr;
      const pulse1 = Math.exp(-Math.pow((t - 0.18) / 0.08, 2));
      const pulse2 = Math.exp(-Math.pow((t - 0.48) / 0.08, 2));
      const env = (pulse1 + pulse2 * 0.85) * 0.35;
      const sig = Math.sin(2 * Math.PI * 310 * t) + 0.4 * Math.sin(2 * Math.PI * 465 * t);
      l[i] = sig * env;
      r[i] = sig * env;
    }
    writeWavStereo(path.join(SFX_DIR, 'alert-tone.wav'), sr, l, r);
  }

  // 6. Shield lock / safe confirmation
  {
    const dur = 1.2;
    const n = Math.ceil(dur * sr);
    const l = new Float32Array(n);
    const r = new Float32Array(n);
    for (let i = 0; i < n; i++) {
      const t = i / sr;
      const env = Math.exp(-t * 3.0) * (1 - Math.exp(-t * 45));
      const sig =
        Math.sin(2 * Math.PI * 261.63 * t) * 0.22 +
        Math.sin(2 * Math.PI * 392.0 * t) * 0.2 +
        Math.sin(2 * Math.PI * 523.25 * t) * 0.16;
      l[i] = sig * env;
      r[i] = sig * env;
    }
    writeWavStereo(path.join(SFX_DIR, 'shield-lock.wav'), sr, l, r);
  }

  // 7. Finale resonant swell
  {
    const dur = 2.4;
    const n = Math.ceil(dur * sr);
    const l = new Float32Array(n);
    const r = new Float32Array(n);
    const chord = [146.83, 220.0, 293.66, 440.0, 587.33];
    for (let i = 0; i < n; i++) {
      const t = i / sr;
      const env = Math.sin(Math.PI * Math.min(1, t / dur)) ** 1.5;
      let val = 0;
      for (const f of chord) {
        val += Math.sin(2 * Math.PI * f * t) * 0.11;
      }
      l[i] = val * env;
      r[i] = val * env;
    }
    writeWavStereo(path.join(SFX_DIR, 'finale-swell.wav'), sr, l, r);
  }
}

async function main() {
  const key = process.env.AZURE_SPEECH_KEY;
  const region = process.env.AZURE_SPEECH_REGION;
  if (!key || !region) {
    throw new Error('AZURE_SPEECH_KEY veya AZURE_SPEECH_REGION tanımlı değil!');
  }

  console.log('[Audio Studio] Azure Neural TTS ile 6 sahne sentezleniyor...');
  const buffers: Uint8Array[] = [];
  const timing: {
    id: string;
    label: string;
    startTime: number;
    duration: number;
    narrationStartSec: number;
    narrationEndSec: number;
  }[] = [];

  let cursorSec = 0;
  for (const scene of SCENES_SCRIPT) {
    const mp3 = await synthesizeAzureSegment(
      scene.text,
      scene.leadSilenceMs,
      scene.tailSilenceMs,
      key,
      region
    );
    const dur = Number(mp3DurationSeconds(mp3).toFixed(2));
    const startSec = Number(cursorSec.toFixed(2));
    timing.push({
      id: scene.id,
      label: scene.label,
      startTime: startSec,
      duration: dur,
      narrationStartSec: Number((startSec + scene.leadSilenceMs / 1000).toFixed(2)),
      narrationEndSec: Number((startSec + dur - scene.tailSilenceMs / 1000).toFixed(2)),
    });
    buffers.push(mp3);
    cursorSec += dur;
    console.log(`  ✓ ${scene.id}: start=${startSec}s, dur=${dur}s`);
  }

  const totalBytes = buffers.reduce((a, b) => a + b.length, 0);
  const merged = new Uint8Array(totalBytes);
  let off = 0;
  for (const b of buffers) {
    merged.set(b, off);
    off += b.length;
  }

  const narrationPath = path.join(AUDIO_DIR, 'lisans-turleri-narration.mp3');
  fs.writeFileSync(narrationPath, merged);

  const totalDurationSec = Number(cursorSec.toFixed(2));
  const timingPayload = {
    voice: VOICE,
    totalDurationSec,
    narrationUrl: '/studio/audio/lisans-turleri-narration.mp3',
    musicUrl: '/studio/audio/ambient-doc-bed.wav',
    scenes: timing,
  };
  fs.writeFileSync(
    path.join(AUDIO_DIR, 'lisans-turleri-timing.json'),
    JSON.stringify(timingPayload, null, 2),
    'utf8'
  );

  console.log(`[Audio Studio] Anlatım kaydedildi (${totalDurationSec}s): ${narrationPath}`);
  console.log('[Audio Studio] Sinematik arka plan müziği üretiliyor...');
  generateAmbientBed(Math.ceil(totalDurationSec + 4), path.join(AUDIO_DIR, 'ambient-doc-bed.wav'));
  console.log('[Audio Studio] 7 adet sinematik SFX üretiliyor...');
  generateSfxAssets();
  console.log('[Audio Studio] Tamamlandı!');
}

main().catch((err) => {
  console.error('[Audio Studio] Hata:', err);
  process.exit(1);
});
