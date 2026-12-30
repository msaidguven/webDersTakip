# Güneş ve Ay Tutulmaları Video İlerlemesi

- Yapıldı: kaynak sayfa incelendi; kazanımlar FB.6.1.3 ve FB.6.1.4 ile konu sırası doğrulandı. Ana görev dosyası `docs/tutulma-video-gorevi.md` mevcut. Kaynak: https://www.derstakip.net/6-sinif/fen-bilimleri/gunes-sistemi-ve-tutulmalar/gunes-ve-ay-tutulmalari
- Yapıldı: 10 sahnelik Türkçe plan `docs/tutulma-sahne-plani.json` oluşturuldu.
- Yapıldı: umbra silindiri yeniden yönlendirildi; taban Ay düzleminde, dar uç Dünya'ya dönük ve uç yarıçapı Güneş/Ay şematik çaplarından hesaplanıyor. Bileşen: `app/studio/remotion/library/science/eclipse/SolarEclipseScene3D.tsx`.
- Yapıldı: ana görev belgesi okundu; `SolarEclipseScene3D` koni yarıçap uçları düzeltilerek Ay'dan Dünya'ya daralacak hale getirildi. Henüz bu son değişiklik için still alınmadı.
- Yapıldı: 10 sahnelik plan `docs/tutulma-sahne-plani.json` içinde Türkçe anlatım metinleriyle hazırlandı. Site kazanımları/alt süreçleri ve dört bölüm sırası planla eşleştirildi.
- Devam ediyor: geçerli sahne planını Video Studio projesine dönüştürme, sahne TTS üretimi, önizleme route'u ve QC.
- Yapıldı: `SolarEclipseScene3D` umbra geometrisi tabanı Ay'da, Dünya yüzeyine doğru dar uç olacak şekilde düzeltildi. Scene 2 projesi için render doğrulaması henüz tamamlanmadı.
- Yapıldı: plan JSON'undan 10 sahnelik Video Studio proje tanımı `app/studio/data/projectSolarEclipse.ts` içine bağlandı; ilk iki sahne 3B, sonraki sahneler mevcut şematik/genel sahne yolunu kullanıyor.
- Devam ediyor: kompozisyonu 10 sahneye bağlama, Gemini TTS sesleri, ölçülmüş sahne süreleri, önizleme route'u ve otomatik kontroller.
- Risk notu: hiçbir MP4 render başlatılmayacak. TTS anahtarı hiçbir loga yazdırılmayacak.
- Yapıldı: `app/studio/remotion/library/science/eclipse/SolarEclipseScene3D.tsx` içinde `sahne-01` (Üç gök cismi yörünge hareketi) ve `sahne-02` (Güneş tutulması umbra konisi) ayrıştırıldı; `app/studio/remotion/library/science/eclipse/SolarEclipseScene.tsx` içine `sahne-03`..`sahne-10` için animasyonlu bilimsel SVG sahneleri (tutulma türleri + güvenli gözlem, Ay tutulması, kızıl Ay, yörünge eğikliği, gözlem alanı + süre farkı, hatalı/düzeltilmiş tutulma modelleri, Fergani/Bettânî, konu özeti) eklendi; `app/studio/data/projectSolarEclipse.ts` 10 sahneyi bu bileşenlere bağladı.
- Yapıldı: `scripts/generate-eclipse-audio.ts` çalıştırıldı (`.env.local` içinde `GEMINI_API_KEY_VIDEOSES1` bulunmadığı için `gemini-tts/route.ts` ile aynı şekilde `GEMINI_API_KEY` fallback'i kullanıldı, anahtar yazdırılmadı). `public/studio/audio/projects/eclipse-topic/sahne-01.wav`..`sahne-10.wav` üretildi ve `ffprobe` ile ölçüldü; toplam süre 156.38s (`durations.json`). Zaman çizelgesi `app/tutulmalar/izle/page.tsx` üzerinden sahne düzeyinde senkronize edildi.
- Yapıldı: Otomatik kontroller tamamlandı: `npx tsc --noEmit` (0 hata), `npx tsx scripts/eclipse-all-stills.mjs` (10 sahnenin her birinden still kare `out/eclipse-stills/all-scenes/sahne-01.png`..`sahne-10.png` alındı), `node scripts/eclipse-browser-qc.mjs` (`http://localhost:3000/tutulmalar/izle` açıldı, `Oynat` butonu tıklandı, süre `00:00 / 02:36` -> `00:03 / 02:36` ilerledi, 10 ses dosyası HTTP 200 döndü, 0 konsol hatası, 0 sayfa hatası, 0 HTTP hatası).
- Beklemede: MP4 render kullanıcı onayı bekliyor; başlatılmadı.

- 2026-12-20: Mondros Studio sahnelerinde rozet proje sınıf/ders verisinden üretiliyor; ortak ders tokenları ve kategori tabanlı aydınlık belgesel teması eklendi. Harita/zaman çizelgesi ve pedagojik sahnelerin tekrar/etiket temizliği yapıldı; TSC geçti. Tarayıcı doğrulaması kullanıcıda, MP4/TTS başlatılmadı.
