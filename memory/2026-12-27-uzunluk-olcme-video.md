# Uzunluk Ölçme (6. Sınıf Matematik) — Video Önizleme

- Slug: `uzunluk-olcme` → `/video-onizleme/uzunluk-olcme` (17 sahne, ~10:10)
- Dosyalar:
  - `app/src/video-preview/data/uzunlukOlcmeProject.ts`
  - `app/src/video-preview/scenes/uzunluk-olcme/{MotionWidgets.tsx,shared.tsx,Scene01To04.tsx,Scene05To08.tsx,Scene09To12.tsx,Scene13To17.tsx,index.ts}`
  - `app/video-onizleme/uzunluk-olcme/page.tsx`
  - `app/src/video-preview/topicVideoRegistry.ts` kaydı
- Özel animasyon bileşenleri (`MotionWidgets.tsx`):
  - `ScaleZoomLadderSvg`: Sahne 03'te `1 m → 10 dm → 10 cm → 10 mm` geometrik yakınlaşma konisi.
  - `UnitStaircaseSvg`: Sahne 06 (`m → cm`, `×10`), Sahne 07 (`cm → m`, `÷10`) ve Sahne 09 (`m → km`, `÷10`) için 7 basamaklı merdiven ve zıplayan değer rozeti.
  - Sahne 15: Soluk `opacity-50` yerine yüksek kontrastlı çerçeve/arka plan vurgusu.
- Görseller: `public/video-assets/uzunluk-olcme/` (6 Wikimedia Commons fotoğrafı; lisanslar `ATTRIBUTION.md`). `road-distance-sign.jpg` Türkçe Karayolları tabelası (`File:Road sign on Yağlıdere - Alucra Road.jpg`, Zeynel Cebeci, CC BY-SA 4.0) ile değiştirildi.
- R2 Yüklemesi: `npm run upload:video-assets -- uzunluk-olcme` tamamlandı (6 yüklendi, 0 hata).
- Doğrulama:
  - `npm run validate:video -- --url uzunluk-olcme`: **0 hata, 0 uyarı**.
  - `npm run verify:video -- uzunluk-olcme`: **17/17 sahne temiz** (konsol/hydration/HTTP/taşma/altyazı çakışması/kırık görsel = 0).
  - `npx tsc --noEmit`: **0 hata**.
  - `npx eslint` (`uzunluk-olcme` dosyaları): **0 hata** (3 adet `<img>` uyarısı).
- TTS üretilmedi, MP4 render edilmedi. Seslendirme kullanıcı tarafından "Tümünü Seslendir" ile yapılacak.
