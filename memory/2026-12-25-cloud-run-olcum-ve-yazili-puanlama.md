# Cloud Run 24 Saatlik Ölçüm & Yazılı Puanlama (`502` / Gecikme) Düzeltmesi (2026-12-25)

## 1. Cloud Run 24 Saatlik Ölçüm (`2026-12-24 20:46Z – 2026-12-25 20:46Z`)
- **Toplam İstek:** `12.098` (Monitoring `request_count`: `12.092`) — önceki baz (`66.443`) ile karşılaştırmada **-%81,8**.
- **Toplam İstek Süresi (`sum(latency)`):** `11.136,06 sn` (ortalama `920 ms`; `billable_instance_time`: `9.917,5 s`, `cpu_allocation_time`: `10.153,9 vCPU-s`) — önceki baz (`25.936 sn`) ile karşılaştırmada **-%57,1**.
- **`_rsc` İstekleri:** `1.050` istek (%8,7) / `1.391,9 sn` (%12,5).
- **En Çok Süre Tüketen Gruplar:** `/[sinif]/*` (`2.261` istek / `4.733,2 sn`), `/soru-bankasi/*` (`1.322` / `2.925,7 sn`), `/api/*` (`2.978` / `1.737,6 sn`), `/yazili-sorulari/*` (`464` / `1.156,0 sn`).
- **Cloudflare Cache Durumu:** Canlı `GET` kontrollerinde `/soru-bankasi/6-sinif`, `/yazili-sorulari/5-sinif/matematik` ve `/6-sinif/matematik` uçlarında `cf-cache-status: HIT` (`s-maxage=604800, stale-while-revalidate=30931200`) doğrulandı. Mevcut ayar korunup **27–28 Aralık** Billing günlük CPU tutarı takip edilecek.
- **Ek Gözlem:** Loglarda gün içinde 2 kez `Memory limit of 2048 MiB exceeded` (OOM) kaydı görüldü. *(2027-01-01: `app/src/lib/htmlToPdf.ts` içinde `withChromium` için instance başına `maxConcurrent=1` kuyruk kilidi eklendi; push bekliyor. Kullanılmayan `/api/yazili-pdf` için R2 önbelleği gündemden çıkarıldı.)*

## 2. `/api/yazili/deneme/[id]` 23–86 sn / `502` Darboğazı Düzeltmesi (Push Bekliyor)
- **Kök Neden:** `GRADING_PROFILE` (`app/src/lib/yazili/aiGrading.ts`) tek key (`GEMINI_API_KEY_YAZILI` — worker'larca da tüketildiği için `gemini-3.6-flash` üzerinde `429 günlük kota` almıştı) ve `gemini-3.8-flash` fallback'i ile çalışıyordu; `generateGeminiJson` içindeki 30 sn `RETRY_ALL_OVERLOADED_DELAY_MS` + 45 sn timeout yüzünden canlı istekler 45–86 sn bekleyip `502` dönüyordu.
- **Yapılan Değişiklikler (`npx tsc --noEmit` ve `eslint` hatasız; henüz push edilmedi):**
  - `app/src/lib/geminiWorkerProfile.ts`: Opsiyonel `retryOverloadDelayMs?: number` eklendi.
  - `app/src/lib/geminiJsonGen.ts`: `retryOverloadDelayMs <= 0` ise 30 sn bekleme turu atlanıyor; `requestTimeoutMs` olan profillerde `minRequestMs` ölçekleniyor.
  - `app/src/lib/yazili/aiGrading.ts`: `fallbackModels: ['gemini-3.8-flash', 'gemini-3.5-flash']`, `apiKeyEnvs: ['GEMINI_API_KEY_YAZILI', 'GEMINI_API_KEY']`, `requestTimeoutMs: 18_000`, `retryOverloadDelayMs: 0` ve her çağrıda `deadlineAt: Date.now() + 30_000` eklendi.
