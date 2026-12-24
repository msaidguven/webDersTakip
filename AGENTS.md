# AGENTS.md — webDersTakip (DersTakip.net)

Bu dosya **Antigravity (Gemini), Codex ve Claude** için proje kökündeki **tek ana talimat ve ortak hafıza köprüsüdür**. `GEMINI.md` ve `CLAUDE.md` doğrudan bu dosyaya yönlendirir; tüm kural güncellemeleri yalnızca burada yapılır.

---

## 0. Oturum Başlangıcı & Hafıza Okuma Protokolü

Her yeni görevde kod yazmaya başlamadan **önce** bağlamı buradan yükle:
1. **Çalışma Kuralları:** Bu dosyadaki kuralları (kaynak: `GEMINI.md` ve `CLAUDE.md`) uygula.
2. **Proje Hafızası (`memory/`):** Güncel durum, tamamlanan fazlar ve mimari kararlar için `memory/` klasöründeki ilgili tarihli notları kontrol et (`2026-12-07-*`, `2026-12-12-*` ve sonraki notlar).
3. **Planlar ve Yol Haritaları (`docs/`):** İlgili alana göre aşağıdaki dokümanları oku:
   - `docs/ai-video-ders-sistemi-v2-yol-haritasi.md` — AI animasyonlu video ders motoru v2 (aşamalar, 8 değişmez mimari kural, dal bilgisi)
   - `docs/video-studio-uretim-promptu.md` — Video Studio ders üretim akışı
   - `docs/manuel-soru-taslagi-promptu.md` — Manuel soru taslağı hazırlama ve yayınlama akışı
   - `docs/svg-cizim-promptu.md` — SVG soruları çizim ve onay kuyruğu akışı
   - `docs/lise-okul-turu-coklu-mufredat-ve-rag-plani.md` — Lise okul türü & RAG planı
   - `docs/etkilesimli-ders-v3-mikro-laboratuvar-plani.md` — Etkileşimli ders v3 planı
   - `docs/site-iyilestirme-plani.md`, `docs/simulation-roadmap.md`, `docs/yazili-sorulari-plani.md`
4. **Otomatik Hafıza Güncelleme (Handoff):** Kullanıcı ayrıca istemese bile anlamlı bir faz, özellik, mimari karar, veritabanı değişikliği veya yarım kalan çok adımlı bir iş tamamlandığında/durakladığında `memory/YYYY-MM-DD-<kisa-konu>.md` dosyasını (veya ilgili `docs/` yol haritasını) kısa ve net biçimde otomatik güncelle; küçük tek satırlık düzeltmelerde gereksiz dosya üretme.

---

## 1. Teknoloji Yığını ve Komutlar

- **Framework:** Next.js 16 (`16.1.6`), React 19 (`19.2.3`), TypeScript (`^5`), Tailwind CSS (`^3.4.17`)
- **Veritabanı / Auth:** Supabase (`@supabase/supabase-js`, `@supabase/ssr`), migration'lar `supabase/migrations/` altında
- **Video / Medya:** Remotion (`4.0.549`), Azure Speech SDK (`microsoft-cognitiveservices-speech-sdk`), Sharp, Puppeteer Core
- **Temel Komutlar:**
  - Geliştirme: `npm run dev` / `npm run dev:studio`
  - Tip kontrolü: `npx tsc --noEmit`
  - Lint: `npm run lint`
  - Build: `npm run build`

---

## 2. Zorunlu Çalışma Kuralları (`GEMINI.md` Özeti ve Birebir Kurallar)

1. **Zorunlu Uzman Rolü & Çok Disiplinli Bakış:** Tek satır kod yazmadan veya cevap vermeden önce konunun gerektirdiği kıdemli uzman şapkalarını tak (UX/UI & Hareket Tasarımı, Pedagoji & Bilişsel Psikoloji — özellikle 5–9. sınıf dikkat süresi ve Mayer çoklu ortam ilkeleri, Yazılım Mimarisi, Veri/Supabase/Kota/SEO). Yüzeysel veya parça parça iş çıkarma; kenar durumları, ekran boyutlarını ve yan etkileri önceden kontrol et.
2. **İtiraz Etme veya Doğrudan Uygulama:**
   - İstek tüm uzman açılarından doğru ve temizse onay beklemeden uygula ve `npx tsc --noEmit` / `eslint` ile doğrula.
   - İstek yanlış, verimsiz, pedagojik/UX/mimari/veri açısından sakıncalıysa veya daha sade bir çözümü varsa **kodu yazmadan önce dur, açıkça itiraz et/uyar**, uzman gerekçesini kısaca açıkla, daha iyi öneriyi sun ve onay bekle.
3. **Tek Seferde Doğru İş & Varsayım Yasağı:** Asla ezberden ya da varsayımla cevap verme ve kod yazma; önce ilgili tüm dosyaları, veritabanı fonksiyonlarını/durumunu ve yan etkilerini araştırıp doğrula. Belirsiz noktaları kod yazmadan önce sor.
4. **Tek Kaynaklı Ortak Bileşen (DRY UI):** Rozetler, sıralama satırları, ders notu kartları gibi görsel bileşenler farklı sayfalarda kopya varyasyonlarla değil, **aynı ortak bileşen üzerinden ve birebir aynı görsel/mobil ölçülerle** kullanılmalıdır.
5. **UI / Hareket Zorunlu Ön Kontrolü (4 Kontrol):**
   - **Geçiş Sürekliliği (`key` / Remount):** Aynı konu içi alt adımlarda üst başlık/çerçeve `key` değişimiyle sarsılmamalı; aynı akış tek sabit sahnede yumuşak geçişle akmalı.
   - **Metin Duvarı & Gereksiz Tekrar (Mayer):** Aynı bilgi ekranda iki yerde tekrarlanmamalı, uzun açıklamalar alt alta yığılmamalı.
   - **Ekran Sığma:** 1280×720 masaüstü ve mobil ekranlarda ferah sığmalı, taşma veya yükseklik sıçraması olmamalı.
   - **İlk 2 Saniye Testi:** Tarayıcı yenilendiğinde kaba/sıkışık tablo gibi değil, profesyonel eğitim uygulaması gibi görünmeli.
6. **SQL Migration'larını Doğrudan Çalıştırma:** `supabase/migrations/` altında yeni/güncel SQL migration oluşturulduğunda kullanıcıya "SQL Editor'de çalıştır" diye bırakma; `.env` / `.env.local` içindeki `SUPABASE_ACCESS_TOKEN` ve `NEXT_PUBLIC_SUPABASE_URL` proje ref'i ile Supabase Management API (`POST https://api.supabase.com/v1/projects/{ref}/database/query`) üzerinden doğrudan çalıştır ve doğrula (gizli anahtarları asla loglama). Yalnızca `DROP TABLE`, toplu `DELETE`/`TRUNCATE` gibi geri dönüşsüz yıkıcı işlemlerde önce uyar.
7. **AI Worker Aç/Kapa & Kota Koruma:** Etkileşimli ders üretimi geçici durdurulup açılırken `pg_cron` job'ları pasife alınmaz; yalnızca `app/src/lib/questionWorkerProfiles.ts` içindeki `secondary.interactiveLesson` bayrağı (`true`/`false`) değiştirilir (`app/src/lib/workerRuns.ts` kapalıyken slotları otomatik soru üretimine yönlendirir). 6 API key kotasının boşa dönmemesi her zaman kontrol edilir.
8. **Push Kuralı ("push yap"):** Kullanıcı "push yap" dediğinde çalışma alanındaki tüm değişiklikleri (diğer oturumlardan kalanlar dahil) kontrol et; yarım kalan, hatalı, gizli anahtar sızıntısı veya video dosyası (`.mp4`, `.mov`, `.webm`, `.mkv`, `.avi` — asla commit/push edilmez) yoksa commit'leyip `origin/master` dalına push et. Sorun varsa push öncesi uyar.
9. **Özel İş Akışı Tetikleyicileri:**
   - `"soru hazırla: <kapsam>"` (veya sıradaki konunun soruları): `docs/manuel-soru-taslagi-promptu.md` akışını uygula, inceleme ölçütleriyle (`app/prompt/37-questions-review.md` veya Türkçe için `app/prompt/36-turkce-questions-review.md`) düzeltip `NODE_OPTIONS=--conditions=react-server npx tsx scripts/manual-question-draft.ts save <sectionId> <json> --publish` ile kaydet/yayınla.
   - `"SVG çiz: <kapsam>"`: `docs/svg-cizim-promptu.md` ve `scripts/svg-questions.ts` üzerinden çizip varsayılan olarak onay kuyruğuna (`is_active=false`) kaydet.
   - `"video oluştur: <URL>"`: `docs/video-studio-uretim-promptu.md` akışını birebir uygula.
   - `"video sistemine devam et"` / `"Aşama X.Y"`: `docs/ai-video-ders-sistemi-v2-yol-haritasi.md` dosyasını okumadan tek satır kod yazma.

---

## 3. Kodlama İlkeleri (`CLAUDE.md` Özeti)

- **Kodlamadan Önce Düşün:** Varsayımlarını açıkça belirt; belirsizlik varsa sor. Daha basit bir yaklaşım varsa öner.
- **Önce Sadelik:** İstenenden fazla özellik, tek kullanımlık gereksiz soyutlama veya hayali senaryo hata yönetimi ekleme.
- **Cerrahi Değişiklik:** Yalnızca gereken yere dokun; ilgisiz çalışan kodu refactor etme, mevcut stile uy, kendi bıraktığın kullanılmayan import/değişkenleri temizle.
- **Doğrulama Odaklı Çalış:** Değişiklik sonrası mutlaka ilgili doğrulamayı (`npx tsc --noEmit`, `npm run lint` veya ilgili script/test) çalıştırıp sonucu gör.

---

### Video Sistemi Çalışma Kuralları

Video sistemiyle ilgili herhangi bir inceleme, geliştirme, hata düzeltme, yeni özellik veya kod değişikliği yapmadan önce `docs/VIDEO_SYSTEM_RULES.md` dosyasını baştan sona oku.

Bu dosyada belirtilen mimari, pedagojik kalite, görsel tasarım, seslendirme, senkronizasyon, canlı önizleme, mevcut sistemin korunması ve teknik çalışma kurallarına eksiksiz uy.

Bu dosya, video sistemiyle ilgili tüm görevlerde bağlayıcı çalışma standardıdır.

Dosya mevcut değilse kuralları tahmin ederek işlem yapma; kullanıcıya dosyanın bulunamadığını bildir.

- **2 Aşamalı Hibrit Video JSON Akışı:** Kullanıcı yeni bir oturumda `"preview-..."` / `scenes[]` yapısında bir video sahne planı JSON'u yapıştırdığında bunu mevcut `app/studio/` hattına dokunmadan `app/src/video-preview/` altında özgün 16:9 SVG/2.5D animasyonlu sahnelere, `app/api/video-preview/tts` (Azure Speech) seslendirmesine ve `/video-onizleme/<slug>` canlı önizleme sayfasına dönüştür (MP4/WebM/FFmpeg render yapma). **Kalıcı zorunlu standartlar:**
  1. Her yeni projede en başa `scene-00-giris-ve-hedefler` (`order: 0`) olarak ortak `LessonIntroScene.tsx` (`createLessonIntroScene`) ekle.
  2. Yan yana/birlikte duran kartlarda `opacity: 0.2–0.35` soluk bekletme, tahmini `progress` aralıklarına bağlı parlama (halo `rect`), kalınlaşan çerçeve veya büyüme (`scale`) yapma; tüm kartlar baştan sona `opacity: 1`, sabit boyutta (`scale(1)`) ve net çerçeveyle (`strokeWidth: 2.5–3`) kalsın *(düşünme sorularının cevap kartları hariç)*.
  3. **Ses–Animasyon Zamanlama Senkronu:** Aşama geçişlerinde, özet kartlarında ve soru/cevap açılışlarında sabit `progress` dilimleri (`progress < 0.30`, `Math.floor(progress * 8)` vb.) kullanma; mutlaka `app/src/video-preview/timeline.ts` içindeki `cueStage`, `hasReachedCue` ve `cueProgress` yardımcılarını kullanarak `narrationScript` içindeki gerçek sözcüklere bağla ve teslim öncesi `npm run validate:video` ile doğrula.
  4. **Çapraz Video Hata Tarama Kuralı:** Kullanıcı bir videoda bir hata bildirip düzelttirdiğinde, aynı hata kalıbını `TOPIC_VIDEO_PREVIEW_REGISTRY` içindeki diğer aktif videolarda da otomatik olarak tara, varsa düzelt ve gelecekte tekrar etmemesi için kalıcı kurallara/`validate:video` kontrolüne ekle.

---

## Hatırlatmalar

- **25 Aralık 2026, 17:00 (TR) sonrası:** 25 Aralık veya sonrasında açılan ilk oturumda, kullanıcı başka bir şey sorsa bile önce bunu kısaca hatırlat:
  1. Cloud Run'ın son 24 saatlik istek sayısını, toplam süresini ve `_rsc` isteklerini ölç (salt okunur).
  2. Şununla karşılaştır: 66.443 istek, 25.936 saniye.
  3. Cloudflare cache kuralı bu ölçüme kadar KAPALI kalacak. Açmaya sonuçlara bakıp kullanıcıyla birlikte karar ver.
  4. 27-28 Aralık'ta Billing'de günlük CPU tutarını karşılaştır.
  - İş tamamlanınca bu notu silmeyi öner.
