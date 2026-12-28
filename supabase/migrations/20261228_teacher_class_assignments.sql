-- Öğretmen sınıf ödev/görev tablosu (2026-12-28 — Faz 3, şimdilik yalnız admin erişimli).
-- RLS açık, policy yok: tüm okuma/yazma sunucu route'larından (service role) sıkı rol kontrolüyle yapılır.
create table if not exists public.teacher_class_assignments (
  id uuid primary key default gen_random_uuid(),
  class_id uuid not null references public.teacher_classes(id) on delete cascade,
  teacher_id uuid not null references auth.users(id) on delete cascade,
  title text not null check (char_length(btrim(title)) between 1 and 120),
  topic_id bigint null references public.topics(id) on delete set null,
  target_question_count integer not null default 10 check (target_question_count between 1 and 200),
  due_date date null,
  note text null check (note is null or char_length(note) <= 300),
  is_active boolean not null default true,
  created_at timestamptz not null default now()
);

create index if not exists teacher_class_assignments_class_idx
  on public.teacher_class_assignments (class_id, created_at desc);

alter table public.teacher_class_assignments enable row level security;
revoke all on public.teacher_class_assignments from anon, authenticated;
