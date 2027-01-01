# 2027-01-01 — Video Metin Çakışma QA Sistemi (`qa:video:v2`) ve 5 Videonun Temizlenmesi

## Yapılan Sistem İyileştirmeleri
- **Yeni Otomatik Tüm-Sahne QA Aracı (`scripts/qa-video-scenes.ts`, `npm run qa:video:v2`):**
  - Sunucu veya admin oturumu gerektirmeden `NEW_VIDEO_REGISTRY` içindeki her videonun **tüm benzersiz `(chapterId, cue)` sahnelerini** gerçek headless Chrome'da (`1280×720` masaüstü + `360×202` mobil 16:9) render eder.
  - 4 otomatik kontrol uygular: `SVG_TEXT_OVERLAP` (metin–metin kesişimi), `SVG_TEXT_CLIP` (SVG dışına taşma), `SVG_RECT_OVERFLOW` (rozet/kutu `<rect>` dışına metin taşması) ve `HEADER_BADGE_OVERLAP` (başlık–bölüm rozeti çakışması).
  - `--screenshots` bayrağıyla tüm sahneleri `.cache/video-qa/<slug>/` altına PNG olarak kaydeder.
- **`VIDEO_KURALLARI.md` Güncellemesi:**
  - Madde 9'a grafik eksen/ölçek satır ayrımı, `<rect>` genişlik payı (`%25+`) ve hareketli nesne koridoru kuralları eklendi.
  - Madde 12'ye teslim öncesi `npm run qa:video:v2 -- --slug <slug> --screenshots` (**0 çakışma/taşma**) zorunluluğu eklendi.
- **`scripts/verify-new-video.mjs`:** 15 masaüstü noktası ve SVG `<text>` çakışma/taşma dedektörü eklendi.

## Mevcut 5 Videoda Tespit Edilip Düzeltilen Çakışmalar (193 Sahne → 0 Hata)
- `elektriksel-kuvvet-ve-elektriksel-alan`: `CoulombModelScene` (`3d` ↔ `Uzaklık (d)` ve çift `F`), `TorsionBalanceScene` (`+` ↔ `+` küreleri), `IntroScene` (formül kutusu taşması), `ElectronOriginScene` (kâğıt parçacıkları ↔ `Kehribar` rozeti), `TestChargeFieldScene`, `DipoleFieldLinesScene`, `FaradayShieldPhysicsScene`, `ParallelPlatesScene` + tüm sahne başlıkları `cqw` yapıldı.
- `canlilik-ve-enerji`: `ch4-phos` sahnesinde `ADP` ↔ `Pi` birleşme çakışması düzeltildi.
- `fotosentez`: `c1-equation` (`+` ↔ `12H₂O`), `c3-calvin-cycle` (`Calvin` ↔ `Döngüsü`), `c3-pgal-synthesis` (`TEMEL ÜRÜN` ↔ `PGAL`) ve `outro` (`12. SINIF BİYOLOJİ` ↔ `Fotosentez`) satır aralıkları düzeltildi.
- `tarim-uygulamalarinda-surdurulebilirlik`: `intro` (`Tarım Uygulamalarında` ↔ `Sürdürülebilirlik`) ve `ch3-agri40` (başlık ↔ `UYDU VERİSİ` rozeti) çakışmaları düzeltildi.
- `bilgisayar-aglari-ve-ag-bilesenleri`: 53 sahne zaten 0 çakışma ile temizdi.
