-- Soru & Cevap pozitif tepkileri (soru beğeni + cevap faydalı) ve
-- konu/video/etkileşimli ders içerikleri için 2'li sade tepki ("Anladım / Faydalı" vs "Biraz karışık").
-- Idempotent: güvenle tekrar çalıştırılabilir.

-- 1. Q&A sayaç kolonları
alter table public.qa_questions
  add column if not exists like_count integer not null default 0;

alter table public.qa_answers
  add column if not exists helpful_count integer not null default 0;

do $$
begin
  if not exists (
    select 1 from pg_constraint where conname = 'qa_questions_like_count_non_negative'
  ) then
    alter table public.qa_questions
      add constraint qa_questions_like_count_non_negative check (like_count >= 0);
  end if;

  if not exists (
    select 1 from pg_constraint where conname = 'qa_answers_helpful_count_non_negative'
  ) then
    alter table public.qa_answers
      add constraint qa_answers_helpful_count_non_negative check (helpful_count >= 0);
  end if;
end $$;

create index if not exists idx_qa_answers_question_helpful
  on public.qa_answers (question_id, status, is_accepted desc, helpful_count desc, created_at asc);

-- 2. Soru beğeni tablosu (yalnızca pozitif beğeni, negatif oy yok)
create table if not exists public.qa_question_likes (
  question_id bigint not null references public.qa_questions(id) on delete cascade,
  user_id uuid not null references public.profiles(id) on delete cascade,
  created_at timestamptz not null default now(),
  primary key (question_id, user_id)
);

create index if not exists idx_qa_question_likes_user
  on public.qa_question_likes (user_id, question_id);

alter table public.qa_question_likes enable row level security;

drop policy if exists qa_question_likes_own_read on public.qa_question_likes;
create policy qa_question_likes_own_read on public.qa_question_likes
  for select using (auth.uid() = user_id);

create or replace function public.sync_qa_question_like_count()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  if tg_op = 'INSERT' then
    update public.qa_questions
    set like_count = like_count + 1
    where id = new.question_id;
    return new;
  elsif tg_op = 'DELETE' then
    update public.qa_questions
    set like_count = greatest(0, like_count - 1)
    where id = old.question_id;
    return old;
  end if;
  return null;
end;
$$;

revoke all on function public.sync_qa_question_like_count() from public, anon, authenticated;

drop trigger if exists trg_sync_qa_question_like_count on public.qa_question_likes;
create trigger trg_sync_qa_question_like_count
  after insert or delete on public.qa_question_likes
  for each row execute function public.sync_qa_question_like_count();

-- 3. Cevap "Faydalı" tablosu
create table if not exists public.qa_answer_likes (
  answer_id bigint not null references public.qa_answers(id) on delete cascade,
  user_id uuid not null references public.profiles(id) on delete cascade,
  created_at timestamptz not null default now(),
  primary key (answer_id, user_id)
);

create index if not exists idx_qa_answer_likes_user
  on public.qa_answer_likes (user_id, answer_id);

alter table public.qa_answer_likes enable row level security;

drop policy if exists qa_answer_likes_own_read on public.qa_answer_likes;
create policy qa_answer_likes_own_read on public.qa_answer_likes
  for select using (auth.uid() = user_id);

create or replace function public.sync_qa_answer_helpful_count()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  if tg_op = 'INSERT' then
    update public.qa_answers
    set helpful_count = helpful_count + 1
    where id = new.answer_id;
    return new;
  elsif tg_op = 'DELETE' then
    update public.qa_answers
    set helpful_count = greatest(0, helpful_count - 1)
    where id = old.answer_id;
    return old;
  end if;
  return null;
end;
$$;

revoke all on function public.sync_qa_answer_helpful_count() from public, anon, authenticated;

drop trigger if exists trg_sync_qa_answer_helpful_count on public.qa_answer_likes;
create trigger trg_sync_qa_answer_helpful_count
  after insert or delete on public.qa_answer_likes
  for each row execute function public.sync_qa_answer_helpful_count();

-- 4. İçerik (konu anlatımı / video / etkileşimli ders) 2'li tepki tabloları
create table if not exists public.content_feedback_reactions (
  target_type text not null check (target_type in ('topic', 'video', 'interactive_lesson')),
  target_id text not null check (char_length(btrim(target_id)) between 1 and 160),
  voter_key text not null check (char_length(btrim(voter_key)) between 3 and 160),
  user_id uuid null references public.profiles(id) on delete set null,
  reaction text not null check (reaction in ('helpful', 'confusing')),
  updated_at timestamptz not null default now(),
  primary key (target_type, target_id, voter_key)
);

create index if not exists idx_content_feedback_reactions_user
  on public.content_feedback_reactions (user_id, target_type) where user_id is not null;

alter table public.content_feedback_reactions enable row level security;

create table if not exists public.content_feedback_stats (
  target_type text not null check (target_type in ('topic', 'video', 'interactive_lesson')),
  target_id text not null check (char_length(btrim(target_id)) between 1 and 160),
  helpful_count integer not null default 0 check (helpful_count >= 0),
  confusing_count integer not null default 0 check (confusing_count >= 0),
  updated_at timestamptz not null default now(),
  primary key (target_type, target_id)
);

alter table public.content_feedback_stats enable row level security;

drop policy if exists content_feedback_stats_select_all on public.content_feedback_stats;
create policy content_feedback_stats_select_all on public.content_feedback_stats
  for select using (true);

create or replace function public.sync_content_feedback_stats()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  if tg_op = 'INSERT' then
    insert into public.content_feedback_stats (target_type, target_id, helpful_count, confusing_count, updated_at)
    values (
      new.target_type,
      new.target_id,
      case when new.reaction = 'helpful' then 1 else 0 end,
      case when new.reaction = 'confusing' then 1 else 0 end,
      now()
    )
    on conflict (target_type, target_id) do update set
      helpful_count = public.content_feedback_stats.helpful_count + case when new.reaction = 'helpful' then 1 else 0 end,
      confusing_count = public.content_feedback_stats.confusing_count + case when new.reaction = 'confusing' then 1 else 0 end,
      updated_at = now();
    return new;
  elsif tg_op = 'UPDATE' then
    if old.reaction <> new.reaction then
      update public.content_feedback_stats
      set
        helpful_count = greatest(0, helpful_count + case when new.reaction = 'helpful' then 1 else -1 end),
        confusing_count = greatest(0, confusing_count + case when new.reaction = 'confusing' then 1 else -1 end),
        updated_at = now()
      where target_type = new.target_type and target_id = new.target_id;
    end if;
    return new;
  elsif tg_op = 'DELETE' then
    update public.content_feedback_stats
    set
      helpful_count = greatest(0, helpful_count - case when old.reaction = 'helpful' then 1 else 0 end),
      confusing_count = greatest(0, confusing_count - case when old.reaction = 'confusing' then 1 else 0 end),
      updated_at = now()
    where target_type = old.target_type and target_id = old.target_id;
    return old;
  end if;
  return null;
end;
$$;

revoke all on function public.sync_content_feedback_stats() from public, anon, authenticated;

drop trigger if exists trg_sync_content_feedback_stats on public.content_feedback_reactions;
create trigger trg_sync_content_feedback_stats
  after insert or update or delete on public.content_feedback_reactions
  for each row execute function public.sync_content_feedback_stats();
