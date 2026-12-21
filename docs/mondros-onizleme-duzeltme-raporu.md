# Mondros önizleme düzeltme raporu — 2026-12-20

## Yapılanlar
- `word-match` zamanlaması kelime sınırı yoksa anlatımdaki ifade konumundan tahmin ediliyor; süre gerçek ses süresine ölçekleniyor.
- HistoricalEvent aşama seçimi tetikleyici başlangıç sırasına göre yapılıyor; önceki kartlar normal, sıradaki soluk. Başlangıç saniyeleri `[trigger-starts]` etiketiyle sahne başında loglanıyor.
- HistoricalTimeline ve ortak Hook/Summary/LearningCheck tetikleyicileri için aynı başlangıç logu eklendi.
- HistoricalEvent alt şeridindeki aktif metin tekrarı ve künye tekrarları kaldırıldı. Künye yalnız ek bilgi olduğunda görünür.
- Ortak sahne kabuğunda açıklama paragrafı kaldırıldı; böylece anlatım başlık altında yinelenmiyor. Öğrenci oynatıcısındaki altyazı seçimi zaten vardı.
- Summary 6 kavramı 3×2 ızgaraya alındı, `KAVRAM n` kaldırıldı. Ortak giriş/özet/öğrenme kontrolü sahnelerindeki hazır dolgu ve bazı etiketler kaldırıldı.
- `cleanLessonText` içinde `7. madde` gibi başlıklar liste imiş gibi silinmiyor.
- 30 saniyelik üç aşama testi `scripts/verify-trigger-estimate.ts` eklendi.

## Trigger başlangıç tahmin tablosu
Plan metni ve planlanan sahne süresi üzerinden hesaplandı. Gerçek kelime sınırları varsa preview logunda ölçülen zamanlar bunların yerini alır.

| Sahne | Süre | Trigger başlangıçları (s) |
|---|---:|---|
| 1 | 22 | kt-1 13.12; kt-2 15.77; kt-3 20.61 |
| 2 | 18 | st-imza 1.14; st-rauf 9.43; st-calthorpe 13.52; st-sonuc 16.86 |
| 3 | 22 | st-madde7 2.03; st-ordu 16.47; st-haberlesme 17.39 |
| 4 | 28 | Erzurum 11.35; Sivas 11.95; Van 12.42; Bitlis 12.76; Diyarbakır 13.29; Elazığ 14.24 |
| 5 | 25 | kt-1 14.18; kt-2 21.47 |
| 6 | 21 | ev-1 0.00; ev-2 7.28; ev-3 11.48; ev-4 14.63; ev-5 19.32 |
| 7 | 35 | st-ingiltere 1.65; st-karar 7.21; st-ayrilik 16.80; st-isgal 21.75; st-tahsin 23.58; st-bristol 28.89 |
| 8 | 25 | kt-1 13.91; kt-2 18.70 |
| 9 | 42 | st-hukumet 6.66; st-mustafa-kemal 12.79; st-halk 28.79 |
| 10 | 26 | kt-1 18.74 |
| 11 | 32 | kt-1 4.36; kt-2 6.56; kt-3 12.43; kt-4 14.07; kt-5 21.21; kt-6 25.44 |

## Doğrulama ve eksikler
- `npx tsc --noEmit`: başarılı.
- `npx tsx scripts/verify-trigger-estimate.ts`: ortam `esbuild` alt sürecini `spawn EPERM` ile başlatmadı; testin çalışma sonucu alınamadı.
- On bir Mondros still’i üretilemedi: `scripts/eclipse-stills.mjs` yalnızca Fen pilot projesini içeriyor ve uygulamada Mondros video projesi kaydı yok. Mondros JSON planı var, fakat stüdyo render girdisi yok. MP4 başlatılmadı.
- Grade/subject rozeti scene verisinden üretilecek render projesine bağlı. Mondros stüdyo projesi bulunmadığı için 8. Sınıf rozeti önizleme üzerinde doğrulanamadı.
- Tüm sahneleri tek palet/kabukta birleştirme ve altyazı aç/kapat varsayılanını preview UI üzerinde doğrulama tamamlanmadı.

## Değişen dosyalar
- `app/studio/engine/cleanLessonText.ts`
- `app/studio/remotion/engine/syncTimelineEngine.ts`
- `app/studio/remotion/library/history/HistoricalEventScene.tsx`
- `app/studio/remotion/library/history/HistoricalTimelineScene.tsx`
- `app/studio/remotion/library/pedagogy/HookIntroScene.tsx`
- `app/studio/remotion/library/pedagogy/LearningCheckScene.tsx`
- `app/studio/remotion/library/pedagogy/SummaryRecapScene.tsx`
- `app/studio/remotion/library/shared/LibrarySceneFrame.tsx`
- `scripts/verify-trigger-estimate.ts`
