alter table public.qa_questions
  alter column lesson_id drop not null;

alter table public.qa_questions
  add column if not exists category text not null default 'lesson' check (category in ('lesson', 'general'));
