import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import plan from '../docs/tutulma-sahne-plani.json';

const root = process.cwd();
const envText = fs.readFileSync(path.join(root, '.env.local'), 'utf8');
const readEnvKey = (name: string) =>
  process.env[name] || envText.match(new RegExp(`^\\s*${name}\\s*=\\s*["']?([^\\r\\n"']+)`, 'm'))?.[1]?.trim();

const keySource = readEnvKey('GEMINI_API_KEY_VIDEOSES1')
  ? 'GEMINI_API_KEY_VIDEOSES1'
  : readEnvKey('GEMINI_API_KEY')
    ? 'GEMINI_API_KEY'
    : null;
const apiKey = keySource ? readEnvKey(keySource) : undefined;
if (!apiKey || !keySource) throw new Error('Neither GEMINI_API_KEY_VIDEOSES1 nor GEMINI_API_KEY is configured.');
console.log(`Using key source: ${keySource}`);
const outDir = path.join(root, 'public/studio/audio/projects/eclipse-topic');
fs.mkdirSync(outDir, { recursive: true });
const putString = (view: DataView, offset: number, value: string) => { for (let i=0;i<value.length;i++) view.setUint8(offset+i,value.charCodeAt(i)); };
const wavFromPcm = (pcm: Uint8Array, sampleRate: number) => {
  const wav = new Uint8Array(44 + pcm.length); const v = new DataView(wav.buffer);
  putString(v,0,'RIFF'); v.setUint32(4,36+pcm.length,true); putString(v,8,'WAVE'); putString(v,12,'fmt ');
  v.setUint32(16,16,true); v.setUint16(20,1,true); v.setUint16(22,1,true); v.setUint32(24,sampleRate,true);
  v.setUint32(28,sampleRate*2,true); v.setUint16(32,2,true); v.setUint16(34,16,true); putString(v,36,'data'); v.setUint32(40,pcm.length,true); wav.set(pcm,44); return wav;
};
const sleep = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

(async () => {
const durations: Record<string,number> = {};
const probePath = path.join(root,'node_modules/@remotion/compositor-win32-x64-msvc/ffprobe.exe');
for (const scene of plan.scenes) {
  const file = path.join(outDir,`${scene.id}.wav`);
  if (!fs.existsSync(file) || fs.statSync(file).size < 1000) {
    const prompt = `Bir 6. sınıf fen bilimleri öğretmeni gibi Türkçe, anlaşılır ve doğal oku. Yalnızca verilen anlatımı seslendir:\n${scene.narration}`;
    let response: Response | null = null;
    let errText = '';
    for (let attempt = 0; attempt < 4; attempt++) {
      response = await fetch('https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash-preview-tts:generateContent', {
        method: 'POST', headers: { 'Content-Type':'application/json', 'x-goog-api-key':apiKey },
        body: JSON.stringify({ contents:[{parts:[{text:prompt}]}], generationConfig:{responseModalities:['AUDIO'],speechConfig:{voiceConfig:{prebuiltVoiceConfig:{voiceName:'Kore'}}}} }),
      });
      if (response.ok) break;
      errText = await response.text();
      if (response.status === 429 && attempt < 3) {
        const m = errText.match(/retry in\s+(\d+(?:\.\d+)?)s/i);
        const waitSec = m ? Math.ceil(Number(m[1])) + 2 : 25;
        console.log(`${scene.id}: 429 rate limit, waiting ${waitSec}s...`);
        await sleep(waitSec * 1000);
        continue;
      }
      throw new Error(`Gemini TTS ${response.status} for ${scene.id}: ${errText}`);
    }
    if (!response || !response.ok) throw new Error(`Gemini TTS failed for ${scene.id}: ${errText}`);
    const body = await response.json() as {candidates?:{content?:{parts?:{inlineData?:{data?:string;mimeType?:string}}[]}}[]};
    const audio = body.candidates?.[0]?.content?.parts?.find(p=>p.inlineData?.data)?.inlineData;
    if (!audio?.data) throw new Error(`Gemini returned no audio for ${scene.id}`);
    const raw = Buffer.from(audio.data,'base64');
    const sampleRate = Number(audio.mimeType?.match(/rate=(\d+)/)?.[1] || 24000);
    const isWav = raw.subarray(0,4).toString() === 'RIFF';
    const wav = isWav ? raw : Buffer.from(wavFromPcm(raw,sampleRate));
    fs.writeFileSync(file,wav);
  }
  const duration = Number(execFileSync(probePath,['-v','error','-show_entries','format=duration','-of','default=noprint_wrappers=1:nokey=1',file],{encoding:'utf8'}).trim());
  durations[scene.id] = duration;
  console.log(`${scene.id}: ${duration.toFixed(2)}s`);
}
fs.writeFileSync(path.join(outDir,'durations.json'),JSON.stringify(durations,null,2));
console.log(`Audio files and duration manifest saved in ${outDir}`);
})().catch((error: unknown) => { console.error(error); process.exitCode = 1; });
