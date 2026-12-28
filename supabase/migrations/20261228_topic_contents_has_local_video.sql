-- Yerel olarak tamamlanmış (QA geçmiş, ancak henüz push/deploy edilmemiş) video
-- önizlemelerini canlı admin anasayfasında ayırt etmek için işaret alanı.
-- Öğrenci tarafındaki sayfalar bu alanı KULLANMAZ; yalnızca AdminHome.tsx okur.
alter table public.topic_contents
  add column if not exists has_local_video boolean not null default false;
