-- Öğretmenin seçtiği dersler için isteğe bağlı sınıf filtresi (2026-12-29).
-- NULL veya boş dizi = "Tüm sınıflar" (mevcut öğretmenlerin davranışı değişmez).
-- Örn. grade_ids = {5, 6} -> öğretmen bu dersi yalnız 5. ve 6. sınıflarda görmek ister.
alter table public.teacher_lessons
  add column if not exists grade_ids bigint[] default null;

comment on column public.teacher_lessons.grade_ids is
  'Öğretmenin bu derste girdiği/görmek istediği isteğe bağlı sınıf id listesi (grades.id). NULL veya boş dizi tüm sınıflar anlamına gelir.';
