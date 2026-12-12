-- 2026-12-12: Boşta kalan free-tier Gemini kotasını içerik ve soru üretimine yönlendirmek için
-- cron sıklıklarını key kapasiteleriyle dengele:
--   * ai-content-draft-worker (İçerik AI 1): saatte 2 → 3 (30 → 45 çalışma/gün; içerik + yoksa soru desteği)
--   * ai-question-draft-worker (Soru AI 1): saatte 4 → 5 (60 → 75 çalışma/gün; 120 istek/gün havuzunu tam doldurur)
--   * ai-question-draft-worker-3 (Soru AI 3): saatte 2 → 3 (30 → 45 çalışma/gün; CONTENT + YAZILI + IMAGE artan kotayı alır)

select cron.schedule(
  'ai-content-draft-worker',
  '3,23,43 0-11,21-23 * * *',
  $$select public.dispatch_github_worker('content')$$
);

select cron.schedule(
  'ai-question-draft-worker',
  '7,19,32,44,56 0-11,21-23 * * *',
  $$select public.dispatch_github_worker('question')$$
);

select cron.schedule(
  'ai-question-draft-worker-3',
  '11,31,51 0-11,21-23 * * *',
  $$select public.dispatch_github_worker('question', 'tertiary')$$
);
