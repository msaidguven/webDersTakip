import fs from 'node:fs';
import path from 'node:path';

function loadEnvLocal() {
  const envPath = path.resolve(process.cwd(), '.env.local');
  if (!fs.existsSync(envPath)) return;
  for (const line of fs.readFileSync(envPath, 'utf8').split(/\r?\n/)) {
    const t = line.trim();
    if (!t || t.startsWith('#')) continue;
    const eq = t.indexOf('=');
    if (eq <= 0) continue;
    const k = t.slice(0, eq).trim();
    let v = t.slice(eq + 1).trim();
    if ((v.startsWith('"') && v.endsWith('"')) || (v.startsWith("'") && v.endsWith("'"))) {
      v = v.slice(1, -1);
    }
    if (!process.env[k]) process.env[k] = v;
  }
}

loadEnvLocal();

const AUDIO_DIR = path.resolve(process.cwd(), 'public', 'studio', 'audio');
fs.mkdirSync(AUDIO_DIR, { recursive: true });

const GEMINI_TTS_MODEL = 'gemini-2.5-flash-preview-tts';
const SAMPLE_RATE = 24000;
const VOICE_NAME = 'Charon'; // Warm, clear, mature male documentary teacher voice

// 100% faithful to ALL 5 sections of Ders Takip 6. Sınıf Sosyal Bilgiler lesson page
const TURKISTAN_SCENES = [
  {
    id: 'turk_1_intro',
    label: '1. Ders Girişi — Ortak Mirasımız',
    text: 'Merhaba sevgili öğrenciler. Bu dersimizde Türkistan’da kurulan ilk Türk devletlerinin medeniyetimize katkılarını ve yedinci ile on üçüncü yüzyıllar arasında İslam medeniyetinin insanlığın ortak mirasına sunduğu değerleri birlikte inceleyeceğiz.',
  },
  {
    id: 'turk_2_map',
    label: '2. Gerçek Coğrafi Tarih Atlası',
    text: 'Tarihte bilinen ilk Türk devletlerinin kurulduğu bölgeye Türkistan adı verilir. Doğuda Kingan Dağları’ndan batıda Hazar Denizi’ne uzanan bu geniş coğrafya Türklerin ana yurdudur. Asya Hunları ve Göktürkler Ötüken merkezli kurulurken, Uygurlar Karabalgasun’u başkent edinmiştir.',
  },
  {
    id: 'turk_3_states',
    label: '3. İlk Türk Devletleri, Yönetim ve Ordu',
    text: 'Asya Hun Devleti milattan önce 220 yılında Teoman tarafından kuruldu; Mete Han boyları birleştirip milattan önce 209’da onluk sistemi oluşturdu. Bumin Kağan’ın kurduğu Birinci Göktürk Devleti resmî adında Türk adını kullanan ilk devlettir. Kut anlayışı, töre, kurultay, hatunun meclisteki rolü ve Turan taktiği devlet geleneğini şekillendirmiştir.',
  },
  {
    id: 'turk_4_artifacts',
    label: '4. Sosyal Hayat, Kültür ve Tarihî Eserler',
    text: 'Sosyal hayatın temeli olan aileye oguş, sülalelerin birleşmesine boy denirdi. Bozkırda hayvancılık ve demircilik gelişti. İkinci Göktürk döneminde dikilen Orhun Kitabeleri ilk yazılı belgelerimizdir. Balbal taşları en eski heykel örnekleri, Manihaizm ile yerleşik hayata geçen Uygurlardaki Bezeklik Mağarası ise ilk minyatür mirasımızdır.',
  },
  {
    id: 'turk_5_islam',
    label: '5. İslam Medeniyetinin Ortak Mirasa Katkıları',
    text: 'Hazreti Muhammed döneminde Suffe, küttâb ve ilk yazılı anayasa sayılan Medine Vesikası ortaya çıktı. Dört Halife döneminde Kur’an-ı Kerim kitap hâline getirilip çoğaltıldı; Hazreti Ömer kadılık, Beytülmal ve Hicri takvimi başlattı. Emevîlerde Kurtuba Ulu Camii, Abbâsîlerde ise Bağdat’taki Beytülhikme, İbn-i Sina’nın tıp eseri, Samerra Ulu Camii, hüsn-ü hat ve tezhip sanatları insanlığa büyük katkı sundu.',
  },
  {
    id: 'turk_6_timeline',
    label: '6. Kronolojik Özet ve Kapanış',
    text: 'Gördüğümüz gibi Türkistan’da filizlenen devlet ve kültür geleneği ile İslam medeniyetinin eğitim, bilim, hukuk ve sanat birikimi bugün insanlığın ortak mirasının temel taşlarını oluşturmaktadır.',
  },
];

function createWavFromPcm16(pcmData: Uint8Array, sampleRate = SAMPLE_RATE, channels = 1): Uint8Array {
  const headerSize = 44;
  const wav = new Uint8Array(headerSize + pcmData.length);
  const view = new DataView(wav.buffer);
  const writeStr = (offset: number, str: string) => {
    for (let i = 0; i < str.length; i++) wav[offset + i] = str.charCodeAt(i);
  };
  writeStr(0, 'RIFF');
  view.setUint32(4, 36 + pcmData.length, true);
  writeStr(8, 'WAVE');
  writeStr(12, 'fmt ');
  view.setUint32(16, 16, true);
  view.setUint16(20, 1, true);
  view.setUint16(22, channels, true);
  view.setUint32(24, sampleRate, true);
  view.setUint32(28, sampleRate * channels * 2, true);
  view.setUint16(32, channels * 2, true);
  view.setUint16(34, 16, true);
  writeStr(36, 'data');
  view.setUint32(40, pcmData.length, true);
  wav.set(pcmData, headerSize);
  return wav;
}

async function synthGemini(text: string, apiKey: string): Promise<{ pcm: Uint8Array; durationSec: number }> {
  const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/${GEMINI_TTS_MODEL}:generateContent?key=${encodeURIComponent(apiKey)}`;
  const prompt = `Bir 6. sınıf Sosyal Bilgiler öğretmeni gibi sakin, doğal, profesyonel, tane tane ve anlaşılır Türkçe ile oku. Gereksiz vurgu veya tiyatral tonlama yapma; kaliteli bir eğitim belgeseli anlatıcısı gibi oku:\n\n${text}`;

  const res = await fetch(endpoint, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      contents: [{ parts: [{ text: prompt }] }],
      generationConfig: {
        responseModalities: ['AUDIO'],
        speechConfig: {
          voiceConfig: {
            prebuiltVoiceConfig: { voiceName: VOICE_NAME },
          },
        },
      },
    }),
  });

  if (!res.ok) {
    const errText = await res.text();
    throw new Error(`Gemini TTS ${res.status}: ${errText.slice(0, 300)}`);
  }

  const json = await res.json();
  const part = json?.candidates?.[0]?.content?.parts?.find(
    (p: { inlineData?: { data?: string } }) => p?.inlineData?.data
  );
  if (!part?.inlineData?.data) throw new Error('Gemini TTS ses verisi döndürmedi.');

  const rawBytes = Uint8Array.from(Buffer.from(part.inlineData.data, 'base64'));
  const mime: string = part.inlineData.mimeType || '';
  const isWav = mime.includes('wav') || (rawBytes[0] === 0x52 && rawBytes[1] === 0x49);
  const pcm = isWav ? rawBytes.slice(44) : rawBytes;
  const durationSec = pcm.length / (SAMPLE_RATE * 2);
  return { pcm, durationSec };
}

async function main() {
  const usedKeyName = process.env.GEMINI_API_KEY_VIDEOSES1
    ? 'GEMINI_API_KEY_VIDEOSES1'
    : process.env.GEMINI_API_KEY
      ? 'GEMINI_API_KEY'
      : '';
  const apiKey = (process.env.GEMINI_API_KEY_VIDEOSES1 || process.env.GEMINI_API_KEY || '').trim();
  if (!apiKey) {
    throw new Error('GEMINI_API_KEY_VIDEOSES1 veya GEMINI_API_KEY tanımlı değil.');
  }

  console.log(`[Gemini TTS] Kullanılan env anahtarı: ${usedKeyName} · Ses: ${VOICE_NAME}`);
  const combinedText = TURKISTAN_SCENES.map((s) => s.text).join(' ... ');
  const { pcm, durationSec } = await synthGemini(combinedText, apiKey);

  // Add 1.0s gentle tail silence
  const tailPad = Math.round(SAMPLE_RATE * 1.0) * 2;
  const finalPcm = new Uint8Array(pcm.length + tailPad);
  finalPcm.set(pcm, 0);
  const totalSec = Number((finalPcm.length / (SAMPLE_RATE * 2)).toFixed(2));

  const wav = createWavFromPcm16(finalPcm, SAMPLE_RATE, 1);
  const outWav = path.join(AUDIO_DIR, 'turkistan-gemini-narration.wav');
  fs.writeFileSync(outWav, wav);

  const totalChars = TURKISTAN_SCENES.reduce((sum, s) => sum + s.text.length, 0);
  let cursor = 0;
  const scenes = TURKISTAN_SCENES.map((s, idx) => {
    const share = s.text.length / totalChars;
    const dur =
      idx === TURKISTAN_SCENES.length - 1
        ? Number((totalSec - cursor).toFixed(2))
        : Number((durationSec * share).toFixed(2));
    const entry = {
      id: s.id,
      label: s.label,
      startTime: Number(cursor.toFixed(2)),
      duration: dur,
    };
    cursor += dur;
    console.log(`  ✓ ${entry.id}: start=${entry.startTime}s, dur=${entry.duration}s`);
    return entry;
  });

  fs.writeFileSync(
    path.join(AUDIO_DIR, 'turkistan-gemini-timing.json'),
    JSON.stringify({ keySource: usedKeyName, voice: VOICE_NAME, totalDurationSec: totalSec, scenes }, null, 2),
    'utf8'
  );
  console.log(`[Gemini TTS] Tamamlandı (${totalSec}s): ${outWav}`);
}

main().catch((err) => {
  console.error('[Gemini TTS] Hata:', err);
  process.exit(1);
});
