# Türkistan ve İslam Medeniyeti Video Serisi

- Kullanıcı talebiyle üç bölümlük video serisi Supabase yerine yerel proje dosyalarına üretildi: `app/studio/data/generated/turkistan-ortak-miras/`.
- Her taslak 8 sahne içeriyor; sahne planı `validateScenePlan()` ile doğrulanarak kaydedildi.
- Bölüm akışları: Türkistan coğrafyası/devlet-yönetim-ordu; sosyal hayat/kültür/sanat; İslam medeniyetinin eğitim-hukuk-bilim-sanat katkıları.
- Azure `tr-TR-AhmetNeural` ses dosyaları ve ölçülmüş sahne zamanları üretildi. Bölüm süreleri yaklaşık 3:30, 3:39 ve 3:44.
- Render komutu `npx tsx scripts/render-turkistan-series.ts` olarak hazırlandı. Kullanıcı "render yapma" diye yönlendirdiğinde ilk MP4 dosyası üretildi; son render turu devam ederken iptal edildi. Diğer iki MP4 üretilmedi. İlk MP4’ün son turda üzerine yazılma durumu/sağlamlığı doğrulanmadı.
- Üretim betikleri: `scripts/create-turkistan-series.ts`, `scripts/synthesize-turkistan-series.ts`, `scripts/render-turkistan-series.ts`.
- Hiçbir Supabase kaydı yazılmadı. Mevcut `sosyal-turkistan-islam` taslağına dokunulmadı.

## URL video üretimi (2026-12-15)
- 6. sınıf Sosyal Bilgiler konusu (topic 726) Supabase'deki beş yayımlanmış bölümle ve URL slug'larıyla doğrulandı.
- Üç bölüm, Azure tr-TR-AhmetNeural ölçülmüş sahne sesleriyle üretildi, şema ve SceneRegistry denetiminden geçti ve studio_video_projects tablosuna draft olarak kaydedildi: `turkistan-ortak-miras-bolum-1` (214.78 sn), `turkistan-ortak-miras-bolum-2` (218.88 sn), `turkistan-ortak-miras-bolum-3` (223.50 sn); her birinde 8 sahne.
- MP4 render başlatılmadı. Canlı önizleme yolları /studio/izle/<id>; kaynak URL proje JSON'larında korundu.

