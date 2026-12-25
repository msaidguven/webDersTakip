import { extractJson } from '@/app/src/lib/extractJson';
import type { GeminiWorkerProfile } from '@/app/src/lib/geminiWorkerProfile';

// Arkaplan worker'larının (içerik + soru) ortak Gemini JSON çağrısı. Her worker kendi
// profilini verir — bkz. contentWorkerProfiles.ts / questionWorkerProfiles.ts.
export interface GeneratedJson {
  data: unknown;
  // Cevabı gerçekten veren model (fallback devreye girmiş olabilir).
  model: string;
}

const API_BASE = 'https://generativelanguage.googleapis.com/v1beta';

function getApiKeys(profile: GeminiWorkerProfile): string[] {
  const raw = profile.apiKeyEnvs.map((name) => process.env[name]).filter((k): k is string => !!k);
  const keys = [...new Set(raw)];
  if (!keys.length) throw new Error(`${profile.apiKeyEnvs.join(' / ')} tanımlı değil`);
  return keys;
}

// Görsel girdi (PNG, base64) — yalnız puanlama gibi görseli okuması gereken çağrılar verir.
export interface GeminiInlineImage {
  mimeType: string;
  data: string;
}

async function callGenerateContent(prompt: string, model: string, apiKey: string, images: GeminiInlineImage[], timeoutMs?: number): Promise<Response> {
  return fetch(`${API_BASE}/models/${model}:generateContent?key=${apiKey}`, {
    method: 'POST',
    signal: timeoutMs ? AbortSignal.timeout(timeoutMs) : undefined,
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      contents: [{ role: 'user', parts: [{ text: prompt }, ...images.map((image) => ({ inlineData: { mimeType: image.mimeType, data: image.data } }))] }],
      generationConfig: { temperature: 0.4, responseMimeType: 'application/json' },
    }),
  });
}

function sleep(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

// Eskiden 503'te AYNI modeli 4 dk bekleyip tekrar deniyordu — gün boyu yoğun olan bir
// modelde bu hem neredeyse hiç işe yaramıyordu hem de bekleme + uzun üretim Vercel'in 300 sn
// sınırını aşıp çalışmayı log bile yazamadan öldürüyordu. Artık önce diğer modele geçiliyor;
// hepsi 503 ise kısa bir beklemeyle sadece 503 verenler bir kez daha deneniyor.
const RETRY_ALL_OVERLOADED_DELAY_MS = 30 * 1000;
// Süre bütçesinde bundan az kaldıysa yeni istek açılmaz (yarıda kesilecek istek kota harcar).
const MIN_REQUEST_MS = 20 * 1000;

type Attempt = { key: string; model: string };

// Günlük ücretsiz kota doldu (2026-11-01 ölçüm: model başına 20 istek/gün). Gemini 429 gövdesinde "per day" ve
// "Please retry in 11h36m29s" yazar; bütün denemeler böyle dönünce bu hata atılır. Mesajdaki [kota:ISO] etiketi
// worker route'unun o saate kadar boşuna çalışmamasını sağlar (generate-practice-question/route.ts). Mesaj "429"
// içerdiği için worker'ların geçici hata kuralına (TRANSIENT_ERROR) da uyar: hak yakmaz.
export const QUOTA_TAG_RE = /\[kota:([^\]]+)\]/;

function retryDelayMs(body: string): number | null {
  const m = /retry in (?:(\d+)h)?(?:(\d+)m)?(?:([\d.]+)s)?/i.exec(body);
  if (!m || (!m[1] && !m[2] && !m[3])) return null;
  return ((Number(m[1] ?? 0) * 60 + Number(m[2] ?? 0)) * 60 + Number(m[3] ?? 0)) * 1000;
}

export async function generateGeminiJson(prompt: string, profile: GeminiWorkerProfile, images: GeminiInlineImage[] = []): Promise<GeneratedJson> {
  const models = [profile.model, ...profile.fallbackModels.filter((m) => m !== profile.model)];
  // Key önce: aynı key'in kotası tüm modellerde denenmeden yedek key'e (başka bir işin
  // kotası) geçilmez.
  let pending: Attempt[] = getApiKeys(profile).flatMap((key) => models.map((model) => ({ key, model })));
  const failures: string[] = [];
  // Günlük kota dolu denemelerin kotanın açılacağı an (ms); hepsi böyleyse en erken açılan esas alınır.
  const dailyRetryAt: number[] = [];

  const remaining = () => (profile.deadlineAt ? profile.deadlineAt - Date.now() : Infinity);
  const overloadDelayMs = profile.retryOverloadDelayMs ?? RETRY_ALL_OVERLOADED_DELAY_MS;
  const minRequestMs = profile.requestTimeoutMs
    ? Math.min(MIN_REQUEST_MS, Math.max(5_000, Math.floor(profile.requestTimeoutMs * 0.5)))
    : MIN_REQUEST_MS;

  for (let pass = 0; pass < 2 && pending.length; pass++) {
    if (pass > 0) {
      if (overloadDelayMs <= 0) break;
      if (remaining() < overloadDelayMs + minRequestMs) break;
      await sleep(overloadDelayMs);
    }
    const overloaded: Attempt[] = [];
    for (const attempt of pending) {
      if (remaining() < minRequestMs) {
        failures.push(`${attempt.model}: zaman aşımı (süre bütçesi bitti)`);
        break;
      }
      const timeoutMs = Math.min(profile.requestTimeoutMs ?? Infinity, remaining());
      let res: Response;
      try {
        res = await callGenerateContent(prompt, attempt.model, attempt.key, images, Number.isFinite(timeoutMs) ? timeoutMs : undefined);
      } catch (e) {
        // Yanıt vermeyen model (profil süre sınırı koyduysa) atlanır; sıradaki denenir.
        if (e instanceof Error && e.name === 'TimeoutError') {
          failures.push(`${attempt.model}: zaman aşımı`);
          continue;
        }
        throw e;
      }
      if (res.ok) {
        const data = (await res.json()) as { candidates?: { content?: { parts?: { text?: string }[] } }[] };
        const text = data.candidates?.[0]?.content?.parts?.map((p) => p.text || '').join('').trim();
        if (!text) throw new Error(`Gemini boş cevap döndürdü (${attempt.model})`);
        return { data: extractJson(text), model: attempt.model };
      }
      // 503 = model yoğun, 429 = bu key'in bu modeldeki kotası dolu — ikisinde de sıradaki
      // kombinasyon denenir. Diğer hatalar (400, 403...) istek/key sorunudur, devam etmenin anlamı yok.
      if (res.status !== 503 && res.status !== 429) {
        const errText = await res.text().catch(() => '');
        throw new Error(`Gemini generateContent hatası (${attempt.model}, ${res.status}): ${errText}`);
      }
      if (res.status === 429) {
        const body = await res.text().catch(() => '');
        const delay = /per day/i.test(body) ? retryDelayMs(body) : null;
        if (delay !== null) {
          dailyRetryAt.push(Date.now() + delay);
          failures.push(`${attempt.model}: 429 günlük kota`);
          continue;
        }
      }
      failures.push(`${attempt.model}: ${res.status}`);
      if (res.status === 503) overloaded.push(attempt);
    }
    pending = overloaded;
  }

  if (failures.length && dailyRetryAt.length === failures.length) {
    const until = new Date(Math.min(...dailyRetryAt));
    const hhmm = until.toLocaleTimeString('tr-TR', { hour: '2-digit', minute: '2-digit', timeZone: 'Europe/Istanbul' });
    throw new Error(`Gemini günlük kotası doldu, ${hhmm}'de açılıyor (${failures.join(', ')}) [kota:${until.toISOString()}]`);
  }
  throw new Error(`Gemini generateContent hatası, tüm modeller başarısız (${failures.join(', ')})`);
}
