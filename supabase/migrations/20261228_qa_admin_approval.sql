alter table public.qa_questions
  add column if not exists admin_approved boolean not null default false;

alter table public.qa_answers
  add column if not exists admin_approved boolean not null default false;

create index if not exists idx_qa_questions_unapproved
  on public.qa_questions (status, admin_approved, created_at desc);

create index if not exists idx_qa_answers_unapproved
  on public.qa_answers (status, admin_approved, created_at desc);
