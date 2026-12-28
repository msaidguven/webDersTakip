# 2026-12-27 — Hac ve Kurban İbadetinin Kültürümüze Yansımaları (7. sınıf DKAB, konu 883)

**Durum:** Canlı önizleme hazır: `/video-onizleme/hac-ve-kurban-ibadetinin-kulturumuze-yansimalari` (20 sahne, 575 sn). TTS/MP4/yayın yapılmadı (kapsam dışı).

## Dosyalar
- Veri: `app/src/video-preview/data/hacVeKurbanKulturProject.ts`
- Sahneler: `app/src/video-preview/scenes/hac-ve-kurban-ibadetinin-kulturumuze-yansimalari/` (`shared`, `Scene01To05` … `Scene16To20`, `index`)
- Rota: `app/video-onizleme/hac-ve-kurban-ibadetinin-kulturumuze-yansimalari/page.tsx`; `topicVideoRegistry.ts` kaydı eklendi.
- Görseller + lisanslar: `public/video-assets/hac-ve-kurban-ibadetinin-kulturumuze-yansimalari/` (`SOURCES.md`). R2 yüklemesi YAPILMADI.

## Doğrulama
validate:video 0 hata (≈24 uyarı: object-cover vb.), verify:video 0 hata, tsc 0 hata, eslint 0 hata (yalnızca no-img-element uyarıları).

## Güncellenen Görseller (2026-12-28)
- `haci-kapisi-safranbolu.jpg`: `File:Antalya - Altstadttür.jpg` (CC BY-SA 3.0) — tam boy geleneksel Türk evi ahşap kapısı.
- `haci-kapisi-suslu.jpg`: `File:Istanbul, üsküdar, moschea dell'atik valide, 1577-1583 circa, interno, porta intarsiata 01.jpg` (CC BY-SA 4.0) — kündekâri/motifli Osmanlı ahşap kapısı.
- `turk-dugun.jpg`: `File:Körez, Kula köyündeki düğün alayı.jpg` (CC BY-SA 4.0) — Kula (Manisa) köy düğün alayı.
- `asker-ugurlama-toren.jpg`: `File:Two Turkish soldiers salute (4699895014).jpg` (Public domain) — modern Türk askerleri selamlama.
- `hac-egitim-seminer.jpg`: `File:Urfa Yusuf Paşa Cami Quran class 8910.jpg` (CC BY-SA 4.0) — cami içi projeksiyonlu dinî eğitim sınıfı.
- `lokum-seker-ikrami.jpg`: `File:Turkish delight u Antalyji.jpg` (CC0) — lokum ikramı.

## Kalan Açık Notlar
- `haci-kapisi-suslu.jpg` tarihî cami kapısıdır; gerçek bir boyalı ev "hacı kapısı" fotoğrafı Commons'ta bulunamadı.
- `sunnet-merasimi.jpg` hassasiyet açısından istenirse değiştirilebilir.
- `fallbackProgress` değerleri yalnızca Sahne 20 için tahmini konuşma zamanlamasına göre hesaplandı; diğer sahneler elle verildi, TTS sonrası kulakla kontrol edilmeli.
