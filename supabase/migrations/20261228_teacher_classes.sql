-- Öğretmen sınıf & öğrenci katılım kodu altyapısı (2026-12-28 — Faz 1, şimdilik yalnız admin erişimli).
-- RLS açık, policy yok: tüm okuma/yazma sunucu route'larından (service role) sıkı rol kontrolüyle yapılır.
create table if not exists public.teacher_classes (
  id uuid primary key default gen_random_uuid(),
  teacher_id uuid not null references auth.users(id) on delete cascade,
  name text not null check (char_length(btrim(name)) between 1 and 80),
  grade_name text,
  lesson_name text,
  join_code text not null unique check (char_length(join_code) between 4 and 12),
  is_active boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists teacher_classes_teacher_idx
  on public.teacher_classes (teacher_id, created_at desc);

alter table public.teacher_classes enable row level security;
revoke all on public.teacher_classes from anon, authenticated;

create table if not exists public.teacher_class_members (
  class_id uuid not null references public.teacher_classes(id) on delete cascade,
  student_id uuid not null references auth.users(id) on delete cascade,
  joined_at timestamptz not null default now(),
  primary key (class_id, student_id)
);

create index if not exists teacher_class_members_student_idx
  on public.teacher_class_members (student_id);

alter table public.teacher_class_members enable row level security;
revoke all on public.teacher_class_members from anon, authenticated;
