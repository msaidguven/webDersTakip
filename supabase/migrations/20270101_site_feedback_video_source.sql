-- site_feedback.source check kısıtına 'video_player' ekler (video oynatıcıdan dakika/saniyeli hata bildirimi).
-- Idempotent: güvenle tekrar çalıştırılabilir.

do $$
declare
  v_conname text;
begin
  select c.conname into v_conname
  from pg_constraint c
  join pg_class t on t.oid = c.conrelid
  join pg_namespace n on n.oid = t.relnamespace
  where n.nspname = 'public'
    and t.relname = 'site_feedback'
    and c.contype = 'c'
    and pg_get_constraintdef(c.oid) like '%student_today%';

  if v_conname is not null then
    execute format('alter table public.site_feedback drop constraint %I', v_conname);
  end if;

  alter table public.site_feedback
    add constraint site_feedback_source_check
    check (source in ('teacher_home', 'yazili_builder', 'student_today', 'header_menu', 'contact_page', 'video_player'));
end $$;
