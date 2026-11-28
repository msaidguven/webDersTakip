-- AI worker'larını küresel Gemini 503 (aşırı yük) dalgasından (15:00–21:59 TR) tamamen çıkarıp
-- günlük kotanın tamamını en yüksek verimli saatlere (00:00–14:59 TR ve etkileşimli derste
-- 22:00–15:59 TR) yoğunlaştırır.
--
-- Son 30 günlük canlı veri (2026-11-28):
--   * 00:00–09:59 TR (21–06 UTC): API'nin en sakin penceresi (etkileşimli ders %84–97, neredeyse sıfır 503).
--   * 10:00–14:59 TR (07–11 UTC): Kota sıfırlanma penceresi (yaz 10:00 / kış 11:00 TR) + ABD uykuda (%62–79 başarı).
--   * 16:00–21:59 TR (13–18 UTC): ABD + Avrupa mesai çakışması; 503 fırtınası zirvede (kota varken bile %38–51).
--
-- Yeni düzen (pg_cron saatleri UTC'dir; TR = UTC+3):
--   * primary (Soru AI 1 — 3 key, ~180 çağrı/gün): 00:00–14:59 TR (0-11,21-23 UTC, 15 saat) boyunca her 15 dk
--     (:07, :22, :37, :52) = 60 çalışma/gün (15:00–23:59 TR arası tamamen dinlenir).
--   * tertiary, content: 00:00–14:59 TR (0-11,21-23 UTC, 15 saat) boyunca saatte 2 kez = 30 çalışma/gün.
--   * secondary (etkileşimli ders): 22:00–15:59 TR (0-12,19-23 UTC, 18 saat) boyunca her 15 dk (:13,:28,:43,:58)
--     = 72 çalışma/gün (16:00–21:59 TR arası tamamen dinlenir; kapasite kaybı sıfır).

select cron.schedule('ai-content-draft-worker', '3,33 0-11,21-23 * * *', $$select public.dispatch_github_worker('content')$$);
select cron.schedule('ai-question-draft-worker', '7,22,37,52 0-11,21-23 * * *', $$select public.dispatch_github_worker('question')$$);
select cron.schedule('ai-question-draft-worker-2', '13 0-12,19-23 * * *', $$select public.dispatch_github_worker('question', 'secondary')$$);
select cron.schedule('interactive-lesson-worker-extra', '28,43,58 0-12,19-23 * * *', $$select public.dispatch_github_worker('question', 'secondary', 'interactive_lesson')$$);
select cron.schedule('ai-question-draft-worker-3', '21,51 0-11,21-23 * * *', $$select public.dispatch_github_worker('question', 'tertiary')$$);
