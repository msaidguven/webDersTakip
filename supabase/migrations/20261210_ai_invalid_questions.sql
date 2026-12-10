-- Bozuk/şemaya uymayan AI sorularını tüm paketi yakmadan eleyip sebebini ve ham JSON'u kaydetmek için (2026-12-10).
create table if not exists public.ai_invalid_questions (
  id bigint generated always as identity primary key,
  draft_id bigint references public.ai_question_drafts(id) on delete set null,
  topic_id bigint not null,
  section_id bigint,
  batch_round int,
  stage text not null,
  ai_model text,
  reason text not null,
  raw_question jsonb not null,
  created_at timestamptz not null default now()
);

create index if not exists ai_invalid_questions_topic_idx on public.ai_invalid_questions (topic_id, created_at desc);
create index if not exists ai_invalid_questions_draft_idx on public.ai_invalid_questions (draft_id) where draft_id is not null;

alter table public.ai_invalid_questions enable row level security;
revoke all on table public.ai_invalid_questions from public, anon, authenticated;
grant all on table public.ai_invalid_questions to service_role;
