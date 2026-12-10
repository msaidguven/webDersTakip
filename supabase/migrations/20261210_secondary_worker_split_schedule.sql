-- Secondary worker (:13, :28) doğrudan test sorusu üretsin; etkileşimli ders (:43, :58) saatte 2 slota düşsün (2026-12-10).
select cron.schedule(
  'ai-question-draft-worker-2',
  '13,28 0-12,19-23 * * *',
  $$select public.dispatch_github_worker('question', 'secondary', 'question')$$
);

select cron.schedule(
  'interactive-lesson-worker-extra',
  '43,58 0-12,19-23 * * *',
  $$select public.dispatch_github_worker('question', 'secondary', 'interactive_lesson')$$
);
