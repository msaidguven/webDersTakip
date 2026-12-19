-- Kitap/müfredat bölüm grupları: ünite ile konu arasındaki opsiyonel katman.
-- topic_content_sections farklıdır; o tablo tek bir ders notunun iç başlıklarını tutar.

create table if not exists public.unit_sections (
  id bigint generated always as identity primary key,
  unit_id bigint not null references public.units(id) on delete cascade,
  title text not null,
  order_no integer not null check (order_no >= 1),
  created_at timestamptz not null default now(),
  constraint unit_sections_unit_order_unique unique (unit_id, order_no),
  constraint unit_sections_id_unit_unique unique (id, unit_id)
);

alter table public.topics
  add column if not exists unit_section_id bigint;

do $$
begin
  if not exists (
    select 1 from pg_constraint
    where conname = 'topics_unit_section_same_unit_fkey'
      and conrelid = 'public.topics'::regclass
  ) then
    alter table public.topics
      add constraint topics_unit_section_same_unit_fkey
      foreign key (unit_section_id, unit_id)
      references public.unit_sections (id, unit_id);
  end if;
end $$;

create index if not exists topics_unit_section_order_idx
  on public.topics (unit_section_id, order_no);

alter table public.unit_sections enable row level security;

drop policy if exists unit_sections_public_read on public.unit_sections;
create policy unit_sections_public_read
  on public.unit_sections for select to anon, authenticated
  using (true);

drop policy if exists unit_sections_admin_insert on public.unit_sections;
create policy unit_sections_admin_insert
  on public.unit_sections for insert to authenticated
  with check (
    exists (select 1 from public.profiles p where p.id = auth.uid() and p.role = 'admin')
  );

drop policy if exists unit_sections_admin_update on public.unit_sections;
create policy unit_sections_admin_update
  on public.unit_sections for update to authenticated
  using (
    exists (select 1 from public.profiles p where p.id = auth.uid() and p.role = 'admin')
  )
  with check (
    exists (select 1 from public.profiles p where p.id = auth.uid() and p.role = 'admin')
  );

drop policy if exists unit_sections_admin_delete on public.unit_sections;
create policy unit_sections_admin_delete
  on public.unit_sections for delete to authenticated
  using (
    exists (select 1 from public.profiles p where p.id = auth.uid() and p.role = 'admin')
  );

grant select on public.unit_sections to anon, authenticated;
grant insert, update, delete on public.unit_sections to authenticated;

-- Veri eşlemesi yalnız hedef ünitede, beklenen 17 konu tam bulunduğunda çalışır.
-- Var olan ünite/konu/kazanım kayıtlarını veya hafta bağlantılarını yeniden oluşturmaz.
do $$
declare
  v_unit_id bigint;
  v_unit_count integer;
  v_topic_count integer;
  v_mapped_count integer;
  v_section_counts integer[];
begin
  select count(*), min(u.id)
    into v_unit_count, v_unit_id
  from public.units u
  join public.grades g on g.id = u.grade_id
  join public.lessons l on l.id = u.lesson_id
  where g.order_no = 12
    and l.name = 'Coğrafya'
    and u.title = 'BEŞERİ SİSTEMLER'
    and u.is_active = true;

  if v_unit_count <> 1 then
    raise exception '12. sınıf Coğrafya BEŞERİ SİSTEMLER ünitesi tekil değil (adet=%). Veri eşlemesi durduruldu.', v_unit_count;
  end if;

  select count(*) into v_topic_count
  from public.topics t
  where t.unit_id = v_unit_id
    and t.is_active = true
    and t.is_archived = false;

  if v_topic_count <> 17 then
    raise exception 'Hedef ünitede 17 aktif konu bekleniyordu; bulundu=% . Veri eşlemesi durduruldu.', v_topic_count;
  end if;

  insert into public.unit_sections (unit_id, title, order_no)
  values
    (v_unit_id, 'Ekonomi, Şehirleşme ve Göç', 1),
    (v_unit_id, 'Türkiye’nin İşlevsel Bölgeleri ve Kalkınma Projeleri', 2),
    (v_unit_id, 'Hizmet Sektörünün Ekonomideki Yeri', 3),
    (v_unit_id, 'Küresel Ticaret', 4),
    (v_unit_id, 'Türkiye’de Turizm', 5)
  on conflict (unit_id, order_no) do update set title = excluded.title;

  update public.topics t
  set unit_section_id = s.id
  from (values
         ('EKONOMİK FAALİYETLERİN SOSYAL VE KÜLTÜREL ETKİLERİ', 1),
         ('ŞEHİRLEŞME, SANAYİ VE GÖÇ İLİŞKİSİNİN TOPLUMSAL ETKİLERİ', 1),
         ('GELECEKTE ŞEHİR VE EKONOMİ', 1),
         ('TÜRKİYE’NİN İŞLEVSEL BÖLGELERİ', 2),
         ('TÜRKİYE’NİN BÖLGESEL KALKINMA PROJELERİ', 2),
         ('TÜRKİYE EKONOMİSİNDE HİZMET SEKTÖRÜ', 3),
         ('ULAŞIMI ETKİLEYEN FAKTÖRLER', 3),
         ('ULAŞIM SİSTEMLERİNİN YERLEŞMELERE VE EKONOMİK FAALİYETLERE ETKİLERİ', 3),
         ('TÜRKİYE’DE ULAŞIM SİSTEMLERİNİN GELİŞİMİ', 3),
         ('DÜNYADA TİCARET', 4),
         ('TÜRKİYE’DE TİCARET', 4),
         ('TARİHÎ TİCARET YOLLARI VE TÜRKİYE', 4),
         ('TÜRKİYE’DE DIŞ TİCARET', 4),
         ('TÜRKİYE’DEKİ DOĞAL VE KÜLTÜREL SEMBOLLER', 5),
         ('TÜRKİYE’NİN TURİZM POTANSİYELİ VE VARLIKLARI', 5),
         ('TÜRKİYE’DE TURİZM POLİTİKALARI', 5),
         ('TURİZMİN TÜRKİYE EKONOMİSİNDEKİ YERİ', 5)
       ) as topic_map(title, section_order)
  join public.unit_sections s
    on s.unit_id = v_unit_id
   and s.order_no = topic_map.section_order
  where t.unit_id = v_unit_id
    and t.title = topic_map.title;

  get diagnostics v_mapped_count = row_count;
  if v_mapped_count <> 17 then
    raise exception '17 konu eşleştirilmesi bekleniyordu; eşleştirilen=% . Veri eşlemesi durduruldu.', v_mapped_count;
  end if;

  select array_agg(topic_count order by section_order)
    into v_section_counts
  from (
    select s.order_no as section_order, count(t.id)::integer as topic_count
    from public.unit_sections s
    left join public.topics t on t.unit_section_id = s.id and t.unit_id = s.unit_id
    where s.unit_id = v_unit_id
    group by s.order_no
  ) grouped_sections;

  if v_section_counts is distinct from array[3, 2, 4, 4, 4]::integer[] then
    raise exception 'Bölüm başına konu sayıları beklenen 3,2,4,4,4 değil: % . Veri eşlemesi durduruldu.', v_section_counts;
  end if;
end $$;
