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

1. **Zorunlu Uzman Rolü & Çok Disiplinli Bakış:** Tek satır kod yazmadan veya cevap vermeden önce konunun gerektirdiği kıdemli uzman şapkalarını tak (UX/UI & Hareket Tasarımı, Pedagoji & Bilişsel Psikoloji — özellikle 5–12. sınıf dikkat süresi ve Mayer çoklu ortam ilkeleri, Yazılım Mimarisi, Veri/Supabase/Kota/SEO). Yüzeysel veya parça parça iş çıkarma; kenar durumları, ekran boyutlarını ve yan etkileri önceden kontrol et.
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
   - `"video oluştur: <URL>"`: `docs/video-studio-uretim-promptu.md` akışını birebir uygula; video tamamlandıktan sonra mutlaka `docs/VIDEO_QUALITY_CHECKLIST.md` kalite kontrolünü çalıştırıp hataları düzelt.
   - `"video kalite kontrolü: <URL>"` / kullanıcı bir video URL'si verip tarama istediğinde: `docs/VIDEO_QUALITY_CHECKLIST.md` kural sayfasındaki tüm aşamaları (`npm run validate:video -- --url "<URL>"` + manuel görsel/pedagojik denetim) uygula.
   - `"video sistemine devam et"` / `"Aşama X.Y"`: `docs/ai-video-ders-sistemi-v2-yol-haritasi.md` dosyasını okumadan tek satır kod yazma.
10. **API Güvenliği, Kota & Eşzamanlılık Koruması (Zorunlu Ön Kontrol):** Yeni veya güncellenen her API rotasında (özellikle misafir/oturumsuz kullanıcıların da tetikleyebildiği TTS, AI, medya veya R2 üretim uçlarında) güvenlik açıklarını ve maliyet suistimallerini baştan hesapla:
    - **Yetki / Sahiplik & İzin Listesi:** Yalnızca admin/sahip erişimli işlemlerde sunucu tarafı oturum/rol doğrulaması zorunludur; misafir erişimine açık üretim uçlarında ise yalnızca izin verilen parametreler/boyutlar kabul edilir.
    - **Girdi & Yük Sınırları:** Metin uzunluğu, dizi/segment sayısı, dosya boyutu ve süre gibi alanları sunucuda açık üst sınırlarla doğrula (`400`).
    - **Eşzamanlılık Kilidi (`inFlight` Deduplication):** Aynı kaynağın/hash'in paralel isteklerle birden fazla kez pahalı harici API'ye (Azure TTS, Gemini, vb.) gitmesini önlemek için bellek içi tekilleştirme kilidi kullan.
    - **Cache-Miss Kota / Rate Limit:** Maliyet doğuran harici çağrılarda istemci IP/kullanıcı bazlı hız sınırı (`429`) uygula; R2/önbellek hit'lerini hız sınırından muaf tut.
11. **Cache / ISR Süresi Koruma Kuralı (ZORUNLU):** Kullanıcıdan **açık onay almadan** hiçbir sayfanın, API rotasının veya Cloudflare kuralının `revalidate`, `s-maxage`, `max-age` veya `edge_ttl` süresi **7 günün altına (`3600` / 1 saat, `86400` / 1 gün vb.) ASLA düşürülmez.** Haftalık değişim veya bayat cache sorunları kısa TTL ile değil, `weekly-cache-refresh` + `warmupCriticalPages` + Cloudflare purge ile çözülür.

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

- **2 Aşamalı Hibrit Video JSON Akışı:** Kullanıcı yeni bir oturumda `"preview-..."` / `scenes[]` yapısında bir video sahne planı JSON'u yapıştırdığında bunu mevcut `app/studio/` hattına dokunmadan `app/src/video-preview/` altında özgün 16:9 modern motion graphics sahnelere (HTML/CSS + React + gerektiğinde SVG), `app/api/video-preview/tts` (Azure Speech / Gemini TTS) seslendirmesine ve `/video-onizleme/<slug>` canlı önizleme sayfasına dönüştür (MP4/WebM/FFmpeg render yapma). **Kalıcı zorunlu standartlar:**
  1. **Tek Ekran = Tek Bilgi, Modern Açık Tema, 4 Ders Temalı Çerçeve, Amaç Odaklı Görsel Seçimi & Sıfır-Clipart (`docs/VIDEO_SYSTEM_RULES.md` v2.1):** **Tek Ekran = Tek Bilgi (Katı Kural):** Her sahnede yalnızca **tek bir ana kavram ve tek bir görsel odak** bulunur; 2–3 farklı alt konuyu aynı sahneye sığdırmak yerine her kavram ayrı sahneye bölünür. Yeni videolarda `app/src/video-preview/kit/` içindeki ortak `VideoStageFrame` (`fen`, `sosyal`, `bilisim`, `matematik`) ve harita gereken yerlerde `EurasiaAtlasMap` (`eurasiaGeoData.ts`) kullanılır; ilk 5 saniye **merak kancası + kısa başlık bandı** uygulanır. **Görsel Seçim Kuralı (Sıfır Süs):** Her görsel sahnede bir bilgi taşır; süs görseli konmaz. Öğrenci **gerçek görünümünü** tanıyacaksa (balbal, kitabe, medrese, cami, kervansaray, coğrafi oluşum, gerçek donanım/sensör, mikroskobik görüntü) telifsiz/doğrulanmış gerçek fotoğrafı `public/video-assets/<konu-slug>/` (`SOURCES.md` ile) indir; konum/tarihî sınır için doğrulanmış gerçek harita (`EurasiaAtlasMap`); öğrenci **işleyiş/ilişki** anlayacaksa (süreç, akış, sistem, grafik, günlük basit nesne) gereksiz fotoğraf aramadan sade ve tutarlı SVG; bilinen marka/uygulama ikonları (Chrome, WhatsApp vb.) için hazır kütüphane (`lucide-react`) veya resmî SVG dosyası kullan (**elle/hafızadan çizme**). **Tek kavram = tek fotoğraf** (çoklu fotoğraf yalnızca kazanım karşılaştırma/ayırt etme gerektiriyorsa); uygun fotoğraf yoksa clipart çizme, sade şema/metin kartı kullanıp eksiği bildir; gerçeği olmayan kişi/eseri **"temsilî"** diye etiketle. Kod öncesi her sahne için `| Sahne | Görsel | Neyi öğretiyor? | Tür |` tablosu çıkar; *"Neyi öğretiyor?"* cevabı olmayan görseli sil. **İlk Kare (`t = 0`) ve Sıralı Gösterim Kuralı:** Video oynatılmadan önceki ilk kare (`t = 0`) ve açılışın ilk ~3 saniyesi asla bozuk/boş/soluk görünmez; ana görsel odak (ilk kart, harita, ana fotoğraf veya temel diyagram) her zaman tam net ve tam opak (`opacity: 1`) görünür, `opacity-80` vb. ile soluk bekletilmez ve boş beyaz kutu bırakılmaz. Buna karşılık **sağdaki (veya ikincil) bilgi kartları, sonuç kutuları ve adım listeleri asla `t = 0`'da hepsi birden gösterilmez**; odak dağılmasını önlemek için her ikincil kart/madde yalnızca seslendirmede **sırası ve zamanı geldiğinde** (`CueReveal` / `cueProgress` / `cueStage` / `hasReachedCue` ile `opacity` + `translateY` geçişiyle) sırayla açılır *(soru cevapları da `pauseAfterSec` sonrası açılır)*. **Karşılaştırma / Öncesi-Sonrası (`before-after`) Sahneleri:** Ortada dönüşüm oku varken sağ tarafın boş kalmaması için sıradaki hedef görsel sırası gelene kadar soluk önizleme (`opacity-30`) olarak durup kendi cue'sunda `opacity-100`'e geçebilir. Optik/uzay gibi fiziksel karanlık deneyler dışında koyu/lacivert (`bg-slate-900`) blok kullanılmaz; açık zemin üzerinde beyaz/pastel/düşük opaklıklı (`opacity < 0.65`) metin kullanılamaz, her rozet/kartta koyu metin rengi açıkça verilir ve aynı elementte `absolute` + `relative` sınıfları birlikte kullanılamaz. `<img>` kartlarında taşmayı önlemek için `min-h-0 overflow-hidden`, sabit çerçeve yüksekliği (`shrink-0`) ve dikey eserlerde `object-contain` uygula; harita (`EurasiaAtlasMap` vb.) ve tam alan arka plan SVG'lerinde ise yarım görünüm/boş şerit kalmaması için `preserveAspectRatio="xMidYMid slice"` ile tam doluluk sağla. Gereksiz maskot/chibi, yalnızca statik metin kutularından oluşan PowerPoint düzeni, AI görsel kotasına bağımlılık, LLM'in dekoratif amaçla elle `<path>`/`<polygon>` ile çadır/dağ/cami/bina/şehir clipart'ı çizmesi ve belge/kitabe/mektup yerine yatay siyah/gri çubuklarla sahte metin satırı (`bar-placeholder`) çizilmesi yasaktır *(aynalar konusunda kişinin yansımasını göstermek veya diyalog canlandırmak gibi konuya doğrudan hizmet eden sade figürler kontrollü olarak kullanılabilir; belgelerde gerçek okunabilir metin/alıntı, ekran içi ferah boşluk esastır)*. Mevcut `LessonIntroScene.tsx` (`scene-00`) eski videolarda ve `thumbnail` modunda geriye dönük uyumlu olarak korunur.
  2. Yan yana/birlikte duran mevcut kartlı sahnelerde `opacity: 0.2–0.35` soluk bekletme, tahmini `progress` aralıklarına bağlı parlama (halo `rect`), kalınlaşan çerçeve veya büyüme (`scale`) yapma; tüm kartlar baştan sona `opacity: 1`, sabit boyutta (`scale(1)`) ve net çerçeveyle (`strokeWidth: 2.5–3`) kalsın *(düşünme sorularının cevap kartları hariç)*.
  3. **Ses–Animasyon Zamanlama & Erken Cevap Yasağı (KRİTİK):** Aşama geçişlerinde, özet kartlarında ve soru/cevap açılışlarında sabit `progress` dilimleri (`progress < 0.30`, `Math.floor(progress * 8)` vb.) kullanma; mutlaka `app/src/video-preview/timeline.ts` içindeki `cueStage`, `hasReachedCue` ve `cueProgress` yardımcılarını kullan. Azure `MAI-Voice-2.1` sesleri `wordTimings: []` döndürdüğünden `VideoPreviewPlayer.tsx` içindeki `estimateWordTimingsFromNarration` (`narrationSegments` + `pauseAfterSec` ağırlıklı) yedeği **asla kaldırılmamalıdır**. Soru/cevap ve düşünme sahnelerinde cevap **seçenekler okunup `pauseAfterSec` bitmeden asla açılmaz**; `fallbackProgress` tahminî değil `pauseAfterSec` hesabı ile yazılır ve teslim öncesi `npm run validate:video` (`EARLY_ANSWER_FALLBACK` dahil) **0 hata** ile geçirilir.
  4. **Çapraz Video Hata Tarama & Sıfır Çakışma (Overlap) Kuralı:** Kullanıcı bir videoda bir hata (zamanlama, tema, kart/metin/sayaç çakışması vb.) bildirip düzelttirdiğinde, aynı hata kalıbını `TOPIC_VIDEO_PREVIEW_REGISTRY` içindeki diğer aktif videolarda da otomatik olarak tara, varsa düzelt ve gelecekte tekrar etmemesi için kalıcı kurallara/`validate:video` kontrolüne ekle. `1280×720` sahnelerde kartlar (`y <= 566`), sahne içi `caption` bandı (`y: 590`, geçerli opaklık `bg-white/95`), SVG diyagram etiketleri (asla `stroke` çizgisi üzerine binmez), düşünme sayacı (`ThinkTimer` — açıklama metninin en az `48px` altında merkezlenmeli) ve alt altyazı alanı (`y >= 635`) **asla çakışamaz**; `npm run validate:video` içindeki `THINK_TIMER_OVERLAP` kontrolü **0 hata** ile geçirilir.
  5. **Canlı Önizleme Doğrulamasında Tek Komut Kuralı (MCP Onay Spamı Yasağı):** Video önizleme doğrularken (`Video Preview Verifier` dahil) her sahne/ölçüm için tekrar tekrar `chrome_devtools/evaluate_script` veya benzeri MCP aracı çağırma. Bunun yerine tüm konsol/hydration/HTTP/taşma/oynatma ve ekran görüntüsü kontrollerini tek komutta **`npm run verify:video -- <slug>`** (`scripts/verify-video-preview.mjs`) çalıştırarak yap; böylece kullanıcıya her adımda ayrı onay sorulmaz. `chrome_devtools/evaluate_script` yalnızca scriptin yakalayamadığı tekil/etkileşimli bir hata ayıklama gerektiğinde kullanılmalıdır.
  6. **Üretim Sonrası Zorunlu Kalite Kontrolü (`docs/VIDEO_QUALITY_CHECKLIST.md`) & Yerel Video DB İşaretleme:** Yeni bir video oluşturulduğunda veya mevcut bir video URL'si verilip tarama istendiğinde teslim öncesinde mutlaka `docs/VIDEO_QUALITY_CHECKLIST.md` kural sayfasındaki kalite kontrolü (`npm run validate:video -- --url "<url>"`, `npm run verify:video -- <slug>`, görsel/medya/SVG clipart ve pedagojik denetim) uygulanır; tespit edilen hata ve eksikler düzeltilip **0 hata** ile doğrulanır. Video tastamam oluşturulduktan ve kalite kontrolü 0 hata ile geçtikten **hemen sonra** — yani TTS seslendirmesi ve MP4 render aşamasına geçilmeden **önce** — **`npm run mark:video-ready -- --slug <slug>`** çalıştırılarak `topic_contents.has_local_video = true` yapılır *(böylece push yapılmasa bile canlı admin anasayfasında konu sarı "Video hazır (push bekliyor)" rozetiyle görünür ve tekrar prompt kopyalanmaz; öğrenci tarafı bu alanı kullanmaz)*. Ajan TTS seslendirmesi veya MP4 render yapmaz; seslendirme kullanıcı tarafından tarayıcıdaki önizleme oynatıcısından yapılır.

---

## Hatırlatmalar

- **TTS Şık Harfi Güncellemesi (Sonra Yapılacak):** `pronunciationLexicon.ts` dosyasına eklenen `B/C/D` şık harfi kuralı ve `ttsHashPayload.ts` (`v3-opt`) sonrası `bilgisayar-aglari-ve-ag-bilesenleri` yeniden seslendirildi (32/32 OK). Diğer aktif videolarda (`aynalar`, `yapay-zekada-verinin-rolu`, `namazin-insana-kazandirdiklari`, `ortak-miras-ogeleri` vb.) yeni önbellek anahtarıyla eksik kalan soru sahnelerini daha sonra toplu seslendirmeyi (`npm run tts:video -- --all` veya ilgili slug'lar) kullanıcıya hatırlat; bkz. `memory/2026-12-26-tts-sik-harfi-kurali.md`. İş tamamlanınca bu notu silmeyi öner.
