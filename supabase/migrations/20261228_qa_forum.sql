-- Ders odakli Soru & Cevap (Q&A) modulu tablolari
-- "Diger/Rehberlik" kategorisi yok; grade_id ve lesson_id zorunludur.
-- Okuma/yazma islemleri servis roluyle API katmaninda (AI moderasyon + hiz siniri) yetkilendirilir.

create table if not exists public.qa_questions (
  id bigint generated always as identity primary key,
  author_id uuid not null references public.profiles(id) on delete cascade,
  grade_id bigint not null references public.grades(id) on delete restrict,
  lesson_id bigint not null references public.lessons(id) on delete restrict,
  topic_id bigint null references public.topics(id) on delete set null,
  body text not null check (char_length(trim(body)) between 5 and 600),
  image_url text null,
  status text not null default 'published' check (status in ('published', 'hidden', 'deleted')),
  accepted_answer_id bigint null,
  answer_count integer not null default 0,
  created_at timestamptz not null default now()
);

create index if not exists idx_qa_questions_feed
  on public.qa_questions (grade_id, lesson_id, status, created_at desc);

create index if not exists idx_qa_questions_unanswered
  on public.qa_questions (status, answer_count, created_at desc);

create index if not exists idx_qa_questions_author
  on public.qa_questions (author_id, created_at desc);

create table if not exists public.qa_answers (
  id bigint generated always as identity primary key,
  question_id bigint not null references public.qa_questions(id) on delete cascade,
  author_id uuid not null references public.profiles(id) on delete cascade,
  body text not null check (char_length(trim(body)) between 2 and 1000),
  image_url text null,
  status text not null default 'published' check (status in ('published', 'hidden', 'deleted')),
  is_accepted boolean not null default false,
  created_at timestamptz not null default now()
);

create index if not exists idx_qa_answers_question
  on public.qa_answers (question_id, status, created_at asc);

create index if not exists idx_qa_answers_author
  on public.qa_answers (author_id, created_at desc);

create table if not exists public.qa_reports (
  id bigint generated always as identity primary key,
  reporter_id uuid not null references public.profiles(id) on delete cascade,
  target_type text not null check (target_type in ('question', 'answer')),
  target_id bigint not null,
  reason text not null default '' check (char_length(reason) <= 300),
  created_at timestamptz not null default now(),
  unique (reporter_id, target_type, target_id)
);

alter table public.qa_questions enable row level security;
alter table public.qa_answers enable row level security;
alter table public.qa_reports enable row level security;

-- Yalnızca kendi sorularını/cevaplarını istemci gerekirse okuyabilsin; genel okuma API (service role) üzerinden.
drop policy if exists qa_questions_own_read on public.qa_questions;
create policy qa_questions_own_read on public.qa_questions
  for select using (auth.uid() = author_id);

drop policy if exists qa_answers_own_read on public.qa_answers;
create policy qa_answers_own_read on public.qa_answers
  for select using (auth.uid() = author_id);
