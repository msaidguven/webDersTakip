-- 2026-2027 Eğitim Öğretim Yılı 8. Sınıf Fen Bilimleri Dersi (lesson_id = 3, grade_id = 8)
-- Ünite, Konu, Kazanım ve Haftalık Plan (outcome_weeks) verilerinin yüklenmesi.
-- Kaynak: 2026-2027 8. Sınıf Fen Bilimleri Dersi Taslak Çerçeve Yıllık Planı (FEN BİLİMLERİ 8).

BEGIN;

DO $$
DECLARE
  v_lesson_id constant bigint := 3; -- Fen Bilimleri
  v_grade_id  constant bigint := 8; -- 8. Sınıf
  v_curr_year constant text   := '2026-2027';

  u1 bigint; u2 bigint; u3 bigint; u4 bigint; u5 bigint; u6 bigint; u7 bigint;
  t_id bigint;
  o_id bigint;

  -- Yardımcı prosedür yerine inline bloklarla ünite/konu/kazanım/hafta ekliyoruz.
BEGIN
  IF EXISTS (SELECT 1 FROM public.units WHERE lesson_id = v_lesson_id AND grade_id = v_grade_id) THEN
    RAISE NOTICE '8. Sınıf Fen Bilimleri üniteleri zaten mevcut, işlem atlandı.';
    RETURN;
  END IF;

  -- ── ÜNİTELER ──────────────────────────────────────────────────────────────
  INSERT INTO public.units (lesson_id, grade_id, order_no, title, slug, start_week, end_week, is_active, description)
  VALUES (v_lesson_id, v_grade_id, 1, 'Mevsimler ve İklim', 'mevsimler-ve-iklim', 1, 4, true, 'Mevsimler ve İklim ünitesi')
  RETURNING id INTO u1;

  INSERT INTO public.units (lesson_id, grade_id, order_no, title, slug, start_week, end_week, is_active, description)
  VALUES (v_lesson_id, v_grade_id, 2, 'DNA ve Genetik Kod', 'dna-ve-genetik-kod', 4, 9, true, 'DNA ve Genetik Kod ünitesi')
  RETURNING id INTO u2;

  INSERT INTO public.units (lesson_id, grade_id, order_no, title, slug, start_week, end_week, is_active, description)
  VALUES (v_lesson_id, v_grade_id, 3, 'Basınç', 'basinc', 10, 12, true, 'Basınç ünitesi')
  RETURNING id INTO u3;

  INSERT INTO public.units (lesson_id, grade_id, order_no, title, slug, start_week, end_week, is_active, description)
  VALUES (v_lesson_id, v_grade_id, 4, 'Madde ve Endüstri', 'madde-ve-endustri', 12, 19, true, 'Madde ve Endüstri ünitesi')
  RETURNING id INTO u4;

  INSERT INTO public.units (lesson_id, grade_id, order_no, title, slug, start_week, end_week, is_active, description)
  VALUES (v_lesson_id, v_grade_id, 5, 'Basit Makineler', 'basit-makineler', 19, 21, true, 'Basit Makineler ünitesi')
  RETURNING id INTO u5;

  INSERT INTO public.units (lesson_id, grade_id, order_no, title, slug, start_week, end_week, is_active, description)
  VALUES (v_lesson_id, v_grade_id, 6, 'Enerji Dönüşümleri ve Çevre Bilimi', 'enerji-donusumleri-ve-cevre-bilimi', 22, 27, true, 'Enerji Dönüşümleri ve Çevre Bilimi ünitesi')
  RETURNING id INTO u6;

  INSERT INTO public.units (lesson_id, grade_id, order_no, title, slug, start_week, end_week, is_active, description)
  VALUES (v_lesson_id, v_grade_id, 7, 'Elektrik Yükleri ve Elektrik Enerjisi', 'elektrik-yukleri-ve-elektrik-enerjisi', 28, 33, true, 'Elektrik Yükleri ve Elektrik Enerjisi ünitesi')
  RETURNING id INTO u7;

  -- ── 1. ÜNİTE: Mevsimler ve İklim ──────────────────────────────────────────
  -- 8.1.1. Mevsimlerin Oluşumu
  INSERT INTO public.topics (unit_id, order_no, title, slug, curriculum_code, is_active, order_status)
  VALUES (u1, 1, 'Mevsimlerin Oluşumu', 'mevsimlerin-olusumu', '8.1.1', true, 'approved')
  RETURNING id INTO t_id;

  INSERT INTO public.outcomes (topic_id, order_index, code, description, curriculum_year, is_current)
  VALUES (t_id, 1, 'F.8.1.1.1', 'Mevsimlerin oluşumuna yönelik tahminlerde bulunur.', v_curr_year, true)
  RETURNING id INTO o_id;
  INSERT INTO public.outcome_weeks (outcome_id, start_week, end_week) VALUES (o_id, 1, 2);

  -- 8.1.2. İklim ve Hava Hareketleri
  INSERT INTO public.topics (unit_id, order_no, title, slug, curriculum_code, is_active, order_status)
  VALUES (u1, 2, 'İklim ve Hava Hareketleri', 'iklim-ve-hava-hareketleri', '8.1.2', true, 'approved')
  RETURNING id INTO t_id;

  INSERT INTO public.outcomes (topic_id, order_index, code, description, curriculum_year, is_current)
  VALUES (t_id, 1, 'F.8.1.2.1', 'İklim ve hava olayları arasındaki farkı açıklar.', v_curr_year, true)
  RETURNING id INTO o_id;
  INSERT INTO public.outcome_weeks (outcome_id, start_week, end_week) VALUES (o_id, 3, 3);

  INSERT INTO public.outcomes (topic_id, order_index, code, description, curriculum_year, is_current)
  VALUES (t_id, 2, 'F.8.1.2.2', 'İklim biliminin (klimatoloji) bir bilim dalı olduğunu ve bu alanda çalışan uzmanlara iklim bilimci (klimatolog) adı verildiğini söyler.', v_curr_year, true)
  RETURNING id INTO o_id;
  INSERT INTO public.outcome_weeks (outcome_id, start_week, end_week) VALUES (o_id, 4, 4);

  -- ── 2. ÜNİTE: DNA ve Genetik Kod ──────────────────────────────────────────
  -- 8.2.1. DNA ve Genetik Kod
  INSERT INTO public.topics (unit_id, order_no, title, slug, curriculum_code, is_active, order_status)
  VALUES (u2, 1, 'DNA ve Genetik Kod', 'dna-ve-genetik-kod', '8.2.1', true, 'approved')
  RETURNING id INTO t_id;

  INSERT INTO public.outcomes (topic_id, order_index, code, description, curriculum_year, is_current)
  VALUES (t_id, 1, 'F.8.2.1.1', 'Nükleotid, gen, DNA ve kromozom kavramlarını açıklayarak bu kavramlar arasında ilişki kurar.', v_curr_year, true)
  RETURNING id INTO o_id;
  INSERT INTO public.outcome_weeks (outcome_id, start_week, end_week) VALUES (o_id, 4, 4);

  INSERT INTO public.outcomes (topic_id, order_index, code, description, curriculum_year, is_current)
  VALUES (t_id, 2, 'F.8.2.1.2', 'DNA’nın yapısını model üzerinde gösterir.', v_curr_year, true)
  RETURNING id INTO o_id;
  INSERT INTO public.outcome_weeks (outcome_id, start_week, end_week) VALUES (o_id, 5, 5);

  INSERT INTO public.outcomes (topic_id, order_index, code, description, curriculum_year, is_current)
  VALUES (t_id, 3, 'F.8.2.1.3', 'DNA’nın kendini nasıl eşlediğini ifade eder.', v_curr_year, true)
  RETURNING id INTO o_id;
  INSERT INTO public.outcome_weeks (outcome_id, start_week, end_week) VALUES (o_id, 5, 5);

  -- 8.2.2. Kalıtım
  INSERT INTO public.topics (unit_id, order_no, title, slug, curriculum_code, is_active, order_status)
  VALUES (u2, 2, 'Kalıtım', 'kalitim', '8.2.2', true, 'approved')
  RETURNING id INTO t_id;

  INSERT INTO public.outcomes (topic_id, order_index, code, description, curriculum_year, is_current)
  VALUES (t_id, 1, 'F.8.2.2.1', 'Kalıtım ile ilgili kavramları tanımlar.', v_curr_year, true)
  RETURNING id INTO o_id;
  INSERT INTO public.outcome_weeks (outcome_id, start_week, end_week) VALUES (o_id, 5, 6);

  INSERT INTO public.outcomes (topic_id, order_index, code, description, curriculum_year, is_current)
  VALUES (t_id, 2, 'F.8.2.2.2', 'Tek karakter çaprazlamaları ile ilgili problemler çözerek sonuçlar hakkında yorum yapar.', v_curr_year, true)
  RETURNING id INTO o_id;
  INSERT INTO public.outcome_weeks (outcome_id, start_week, end_week) VALUES (o_id, 6, 7);

  INSERT INTO public.outcomes (topic_id, order_index, code, description, curriculum_year, is_current)
  VALUES (t_id, 3, 'F.8.2.2.3', 'Akraba evliliklerinin genetik sonuçlarını tartışır.', v_curr_year, true)
  RETURNING id INTO o_id;
  INSERT INTO public.outcome_weeks (outcome_id, start_week, end_week) VALUES (o_id, 7, 7);

  -- 8.2.3. Mutasyon ve Modifikasyon
  INSERT INTO public.topics (unit_id, order_no, title, slug, curriculum_code, is_active, order_status)
  VALUES (u2, 3, 'Mutasyon ve Modifikasyon', 'mutasyon-ve-modifikasyon', '8.2.3', true, 'approved')
  RETURNING id INTO t_id;

  INSERT INTO public.outcomes (topic_id, order_index, code, description, curriculum_year, is_current)
  VALUES (t_id, 1, 'F.8.2.3.1', 'Örneklerden yola çıkarak mutasyonu açıklar.', v_curr_year, true)
  RETURNING id INTO o_id;
  INSERT INTO public.outcome_weeks (outcome_id, start_week, end_week) VALUES (o_id, 8, 8);

  INSERT INTO public.outcomes (topic_id, order_index, code, description, curriculum_year, is_current)
  VALUES (t_id, 2, 'F.8.2.3.2', 'Örneklerden yola çıkarak modifikasyonu açıklar.', v_curr_year, true)
  RETURNING id INTO o_id;
  INSERT INTO public.outcome_weeks (outcome_id, start_week, end_week) VALUES (o_id, 8, 8);

  INSERT INTO public.outcomes (topic_id, order_index, code, description, curriculum_year, is_current)
  VALUES (t_id, 3, 'F.8.2.3.3', 'Mutasyonla modifikasyon arasındaki farklar ile ilgili çıkarımda bulunur.', v_curr_year, true)
  RETURNING id INTO o_id;
  INSERT INTO public.outcome_weeks (outcome_id, start_week, end_week) VALUES (o_id, 8, 8);

  -- 8.2.4. Adaptasyon (Çevreye Uyum)
  INSERT INTO public.topics (unit_id, order_no, title, slug, curriculum_code, is_active, order_status)
  VALUES (u2, 4, 'Adaptasyon (Çevreye Uyum)', 'adaptasyon-cevreye-uyum', '8.2.4', true, 'approved')
  RETURNING id INTO t_id;

  INSERT INTO public.outcomes (topic_id, order_index, code, description, curriculum_year, is_current)
  VALUES (t_id, 1, 'F.8.2.4.1', 'Canlıların yaşadıkları çevreye uyumlarını gözlem yaparak açıklar.', v_curr_year, true)
  RETURNING id INTO o_id;
  INSERT INTO public.outcome_weeks (outcome_id, start_week, end_week) VALUES (o_id, 8, 8);

  -- 8.2.5. Biyoteknoloji
  INSERT INTO public.topics (unit_id, order_no, title, slug, curriculum_code, is_active, order_status)
  VALUES (u2, 5, 'Biyoteknoloji', 'biyoteknoloji', '8.2.5', true, 'approved')
  RETURNING id INTO t_id;

  INSERT INTO public.outcomes (topic_id, order_index, code, description, curriculum_year, is_current)
  VALUES (t_id, 1, 'F.8.2.5.1', 'Genetik mühendisliğini ve biyoteknolojiyi ilişkilendirir.', v_curr_year, true)
  RETURNING id INTO o_id;
  INSERT INTO public.outcome_weeks (outcome_id, start_week, end_week) VALUES (o_id, 9, 9);

  INSERT INTO public.outcomes (topic_id, order_index, code, description, curriculum_year, is_current)
  VALUES (t_id, 2, 'F.8.2.5.2', 'Biyoteknolojik uygulamalar kapsamında oluşturulan ikilemlerle bu uygulamaların insanlık için yararlı ve zararlı yönlerini tartışır.', v_curr_year, true)
  RETURNING id INTO o_id;
  INSERT INTO public.outcome_weeks (outcome_id, start_week, end_week) VALUES (o_id, 9, 9);

  INSERT INTO public.outcomes (topic_id, order_index, code, description, curriculum_year, is_current)
  VALUES (t_id, 3, 'F.8.2.5.3', 'Gelecekteki genetik mühendisliği ve biyoteknoloji uygulamalarının neler olabileceği hakkında tahminde bulunur.', v_curr_year, true)
  RETURNING id INTO o_id;
  INSERT INTO public.outcome_weeks (outcome_id, start_week, end_week) VALUES (o_id, 9, 9);

  -- ── 3. ÜNİTE: Basınç ──────────────────────────────────────────────────────
  -- 8.3.1. Basınç
  INSERT INTO public.topics (unit_id, order_no, title, slug, curriculum_code, is_active, order_status)
  VALUES (u3, 1, 'Basınç', 'basinc', '8.3.1', true, 'approved')
  RETURNING id INTO t_id;

  INSERT INTO public.outcomes (topic_id, order_index, code, description, curriculum_year, is_current)
  VALUES (t_id, 1, 'F.8.3.1.1', 'Katı basıncını etkileyen değişkenleri deneyerek keşfeder.', v_curr_year, true)
  RETURNING id INTO o_id;
  INSERT INTO public.outcome_weeks (outcome_id, start_week, end_week) VALUES (o_id, 10, 10);

  INSERT INTO public.outcomes (topic_id, order_index, code, description, curriculum_year, is_current)
  VALUES (t_id, 2, 'F.8.3.1.2', 'Sıvı basıncını etkileyen değişkenleri tahmin eder ve tahminlerini test eder.', v_curr_year, true)
  RETURNING id INTO o_id;
  INSERT INTO public.outcome_weeks (outcome_id, start_week, end_week) VALUES (o_id, 11, 11);

  INSERT INTO public.outcomes (topic_id, order_index, code, description, curriculum_year, is_current)
  VALUES (t_id, 3, 'F.8.3.1.3', 'Katı, sıvı ve gazların basınç özelliklerinin günlük yaşam ve teknolojideki uygulamalarına örnekler verir.', v_curr_year, true)
  RETURNING id INTO o_id;
  INSERT INTO public.outcome_weeks (outcome_id, start_week, end_week) VALUES (o_id, 12, 12);

  -- ── 4. ÜNİTE: Madde ve Endüstri ───────────────────────────────────────────
  -- 8.4.1. Periyodik Sistem
  INSERT INTO public.topics (unit_id, order_no, title, slug, curriculum_code, is_active, order_status)
  VALUES (u4, 1, 'Periyodik Sistem', 'periyodik-sistem', '8.4.1', true, 'approved')
  RETURNING id INTO t_id;

  INSERT INTO public.outcomes (topic_id, order_index, code, description, curriculum_year, is_current)
  VALUES (t_id, 1, 'F.8.4.1.1', 'Periyodik sistemde, grup ve periyotların nasıl oluşturulduğunu açıklar.', v_curr_year, true)
  RETURNING id INTO o_id;
  INSERT INTO public.outcome_weeks (outcome_id, start_week, end_week) VALUES (o_id, 12, 12);

  INSERT INTO public.outcomes (topic_id, order_index, code, description, curriculum_year, is_current)
  VALUES (t_id, 2, 'F.8.4.1.2', 'Elementleri periyodik tablo üzerinde metal, yarımetal ve ametal olarak sınıflandırır.', v_curr_year, true)
  RETURNING id INTO o_id;
  INSERT INTO public.outcome_weeks (outcome_id, start_week, end_week) VALUES (o_id, 13, 13);

  -- 8.4.2. Fiziksel ve Kimyasal Değişimler
  INSERT INTO public.topics (unit_id, order_no, title, slug, curriculum_code, is_active, order_status)
  VALUES (u4, 2, 'Fiziksel ve Kimyasal Değişimler', 'fiziksel-ve-kimyasal-degisimler', '8.4.2', true, 'approved')
  RETURNING id INTO t_id;

  INSERT INTO public.outcomes (topic_id, order_index, code, description, curriculum_year, is_current)
  VALUES (t_id, 1, 'F.8.4.2.1', 'Fiziksel ve kimyasal değişim arasındaki farkları, çeşitli olayları gözlemleyerek açıklar.', v_curr_year, true)
  RETURNING id INTO o_id;
  INSERT INTO public.outcome_weeks (outcome_id, start_week, end_week) VALUES (o_id, 13, 14);

  -- 8.4.3. Kimyasal Tepkimeler
  INSERT INTO public.topics (unit_id, order_no, title, slug, curriculum_code, is_active, order_status)
  VALUES (u4, 3, 'Kimyasal Tepkimeler', 'kimyasal-tepkimeler', '8.4.3', true, 'approved')
  RETURNING id INTO t_id;

  INSERT INTO public.outcomes (topic_id, order_index, code, description, curriculum_year, is_current)
  VALUES (t_id, 1, 'F.8.4.3.1', 'Bileşiklerin kimyasal tepkime sonucunda oluştuğunu bilir.', v_curr_year, true)
  RETURNING id INTO o_id;
  INSERT INTO public.outcome_weeks (outcome_id, start_week, end_week) VALUES (o_id, 14, 15);

  -- 8.4.4. Asitler ve Bazlar
  INSERT INTO public.topics (unit_id, order_no, title, slug, curriculum_code, is_active, order_status)
  VALUES (u4, 4, 'Asitler ve Bazlar', 'asitler-ve-bazlar', '8.4.4', true, 'approved')
  RETURNING id INTO t_id;

  INSERT INTO public.outcomes (topic_id, order_index, code, description, curriculum_year, is_current)
  VALUES (t_id, 1, 'F.8.4.4.1', 'Asit ve bazların genel özelliklerini ifade eder.', v_curr_year, true)
  RETURNING id INTO o_id;
  INSERT INTO public.outcome_weeks (outcome_id, start_week, end_week) VALUES (o_id, 15, 15);

  INSERT INTO public.outcomes (topic_id, order_index, code, description, curriculum_year, is_current)
  VALUES (t_id, 2, 'F.8.4.4.2', 'Asit ve bazlara günlük yaşamdan örnekler verir.', v_curr_year, true)
  RETURNING id INTO o_id;
  INSERT INTO public.outcome_weeks (outcome_id, start_week, end_week) VALUES (o_id, 15, 15);

  INSERT INTO public.outcomes (topic_id, order_index, code, description, curriculum_year, is_current)
  VALUES (t_id, 3, 'F.8.4.4.3', 'Günlük hayatta ulaşılabilecek malzemeleri asit-baz ayracı olarak kullanır.', v_curr_year, true)
  RETURNING id INTO o_id;
  INSERT INTO public.outcome_weeks (outcome_id, start_week, end_week) VALUES (o_id, 15, 15);

  INSERT INTO public.outcomes (topic_id, order_index, code, description, curriculum_year, is_current)
  VALUES (t_id, 4, 'F.8.4.4.4', 'Maddelerin asitlik ve bazlık durumlarına ilişkin pH değerlerini kullanarak çıkarımda bulunur.', v_curr_year, true)
  RETURNING id INTO o_id;
  INSERT INTO public.outcome_weeks (outcome_id, start_week, end_week) VALUES (o_id, 16, 16);

  INSERT INTO public.outcomes (topic_id, order_index, code, description, curriculum_year, is_current)
  VALUES (t_id, 5, 'F.8.4.4.5', 'Asit ve bazların çeşitli maddeler üzerindeki etkilerini gözlemler.', v_curr_year, true)
  RETURNING id INTO o_id;
  INSERT INTO public.outcome_weeks (outcome_id, start_week, end_week) VALUES (o_id, 16, 16);

  INSERT INTO public.outcomes (topic_id, order_index, code, description, curriculum_year, is_current)
  VALUES (t_id, 6, 'F.8.4.4.6', 'Asit ve bazların temizlik malzemesi olarak kullanılması esnasında oluşabilecek tehlikelerle ilgili gerekli tedbirleri alır.', v_curr_year, true)
  RETURNING id INTO o_id;
  INSERT INTO public.outcome_weeks (outcome_id, start_week, end_week) VALUES (o_id, 16, 16);

  INSERT INTO public.outcomes (topic_id, order_index, code, description, curriculum_year, is_current)
  VALUES (t_id, 7, 'F.8.4.4.7', 'Asit yağmurlarının önlenmesine yönelik çözüm önerileri sunar.', v_curr_year, true)
  RETURNING id INTO o_id;
  INSERT INTO public.outcome_weeks (outcome_id, start_week, end_week) VALUES (o_id, 17, 17);

  -- 8.4.5. Maddenin Isı ile Etkileşimi
  INSERT INTO public.topics (unit_id, order_no, title, slug, curriculum_code, is_active, order_status)
  VALUES (u4, 5, 'Maddenin Isı ile Etkileşimi', 'maddenin-isi-ile-etkilesimi', '8.4.5', true, 'approved')
  RETURNING id INTO t_id;

  INSERT INTO public.outcomes (topic_id, order_index, code, description, curriculum_year, is_current)
  VALUES (t_id, 1, 'F.8.4.5.1', 'Isınmanın maddenin cinsine, kütlesine ve/veya sıcaklık değişimine bağlı olduğunu deney yaparak keşfeder.', v_curr_year, true)
  RETURNING id INTO o_id;
  INSERT INTO public.outcome_weeks (outcome_id, start_week, end_week) VALUES (o_id, 17, 17);

  INSERT INTO public.outcomes (topic_id, order_index, code, description, curriculum_year, is_current)
  VALUES (t_id, 2, 'F.8.4.5.2', 'Hâl değiştirmek için gerekli ısının maddenin cinsi ve kütlesiyle ilişkili olduğunu deney yaparak keşfeder.', v_curr_year, true)
  RETURNING id INTO o_id;
  INSERT INTO public.outcome_weeks (outcome_id, start_week, end_week) VALUES (o_id, 17, 17);

  INSERT INTO public.outcomes (topic_id, order_index, code, description, curriculum_year, is_current)
  VALUES (t_id, 3, 'F.8.4.5.3', 'Maddelerin hâl değişimi ve ısınma grafiğini çizerek yorumlar.', v_curr_year, true)
  RETURNING id INTO o_id;
  INSERT INTO public.outcome_weeks (outcome_id, start_week, end_week) VALUES (o_id, 18, 18);

  INSERT INTO public.outcomes (topic_id, order_index, code, description, curriculum_year, is_current)
  VALUES (t_id, 4, 'F.8.4.5.4', 'Günlük yaşamda meydana gelen hâl değişimleri ile ısı alışverişini ilişkilendirir.', v_curr_year, true)
  RETURNING id INTO o_id;
  INSERT INTO public.outcome_weeks (outcome_id, start_week, end_week) VALUES (o_id, 18, 18);

  -- 8.4.6. Türkiye’de Kimya Endüstrisi
  INSERT INTO public.topics (unit_id, order_no, title, slug, curriculum_code, is_active, order_status)
  VALUES (u4, 6, 'Türkiye’de Kimya Endüstrisi', 'turkiyede-kimya-endustrisi', '8.4.6', true, 'approved')
  RETURNING id INTO t_id;

  INSERT INTO public.outcomes (topic_id, order_index, code, description, curriculum_year, is_current)
  VALUES (t_id, 1, 'F.8.4.6.1', 'Geçmişten günümüze Türkiye’deki kimya endüstrisinin gelişimini araştırır.', v_curr_year, true)
  RETURNING id INTO o_id;
  INSERT INTO public.outcome_weeks (outcome_id, start_week, end_week) VALUES (o_id, 18, 18);

  INSERT INTO public.outcomes (topic_id, order_index, code, description, curriculum_year, is_current)
  VALUES (t_id, 2, 'F.8.4.6.2', 'Kimya endüstrisinde meslek dallarını araştırır ve gelecekteki yeni meslek alanları hakkında öneriler sunar.', v_curr_year, true)
  RETURNING id INTO o_id;
  INSERT INTO public.outcome_weeks (outcome_id, start_week, end_week) VALUES (o_id, 19, 19);

  -- ── 5. ÜNİTE: Basit Makineler ─────────────────────────────────────────────
  -- 8.5.1. Basit Makineler
  INSERT INTO public.topics (unit_id, order_no, title, slug, curriculum_code, is_active, order_status)
  VALUES (u5, 1, 'Basit Makineler', 'basit-makineler', '8.5.1', true, 'approved')
  RETURNING id INTO t_id;

  INSERT INTO public.outcomes (topic_id, order_index, code, description, curriculum_year, is_current)
  VALUES (t_id, 1, 'F.8.5.1.1', 'Basit makinelerin sağladığı avantajları örnekler üzerinden açıklar.', v_curr_year, true)
  RETURNING id INTO o_id;
  INSERT INTO public.outcome_weeks (outcome_id, start_week, end_week) VALUES (o_id, 19, 20);

  INSERT INTO public.outcomes (topic_id, order_index, code, description, curriculum_year, is_current)
  VALUES (t_id, 2, 'F.8.5.1.2', 'Basit makinelerden yararlanarak günlük yaşamda iş kolaylığı sağlayacak bir düzenek tasarlar.', v_curr_year, true)
  RETURNING id INTO o_id;
  INSERT INTO public.outcome_weeks (outcome_id, start_week, end_week) VALUES (o_id, 21, 21);

  -- ── 6. ÜNİTE: Enerji Dönüşümleri ve Çevre Bilimi ──────────────────────────
  -- 8.6.1. Besin Zinciri ve Enerji Akışı
  INSERT INTO public.topics (unit_id, order_no, title, slug, curriculum_code, is_active, order_status)
  VALUES (u6, 1, 'Besin Zinciri ve Enerji Akışı', 'besin-zinciri-ve-enerji-akisi', '8.6.1', true, 'approved')
  RETURNING id INTO t_id;

  INSERT INTO public.outcomes (topic_id, order_index, code, description, curriculum_year, is_current)
  VALUES (t_id, 1, 'F.8.6.1.1', 'Besin zincirindeki üretici, tüketici, ayrıştırıcılara örnekler verir.', v_curr_year, true)
  RETURNING id INTO o_id;
  INSERT INTO public.outcome_weeks (outcome_id, start_week, end_week) VALUES (o_id, 22, 22);

  -- 8.6.2. Enerji Dönüşümleri
  INSERT INTO public.topics (unit_id, order_no, title, slug, curriculum_code, is_active, order_status)
  VALUES (u6, 2, 'Enerji Dönüşümleri', 'enerji-donusumleri', '8.6.2', true, 'approved')
  RETURNING id INTO t_id;

  INSERT INTO public.outcomes (topic_id, order_index, code, description, curriculum_year, is_current)
  VALUES (t_id, 1, 'F.8.6.2.1', 'Bitkilerde besin üretiminde fotosentezin önemini fark eder.', v_curr_year, true)
  RETURNING id INTO o_id;
  INSERT INTO public.outcome_weeks (outcome_id, start_week, end_week) VALUES (o_id, 22, 22);

  INSERT INTO public.outcomes (topic_id, order_index, code, description, curriculum_year, is_current)
  VALUES (t_id, 2, 'F.8.6.2.2', 'Fotosentez hızını etkileyen faktörler ile ilgili çıkarımlarda bulunur.', v_curr_year, true)
  RETURNING id INTO o_id;
  INSERT INTO public.outcome_weeks (outcome_id, start_week, end_week) VALUES (o_id, 23, 23);

  INSERT INTO public.outcomes (topic_id, order_index, code, description, curriculum_year, is_current)
  VALUES (t_id, 3, 'F.8.6.2.3', 'Canlılarda solunumun önemini belirtir.', v_curr_year, true)
  RETURNING id INTO o_id;
  INSERT INTO public.outcome_weeks (outcome_id, start_week, end_week) VALUES (o_id, 23, 24);

  -- 8.6.3. Madde Döngüleri ve Çevre Sorunları
  INSERT INTO public.topics (unit_id, order_no, title, slug, curriculum_code, is_active, order_status)
  VALUES (u6, 3, 'Madde Döngüleri ve Çevre Sorunları', 'madde-donguleri-ve-cevre-sorunlari', '8.6.3', true, 'approved')
  RETURNING id INTO t_id;

  INSERT INTO public.outcomes (topic_id, order_index, code, description, curriculum_year, is_current)
  VALUES (t_id, 1, 'F.8.6.3.1', 'Madde döngülerini şema üzerinde göstererek açıklar.', v_curr_year, true)
  RETURNING id INTO o_id;
  INSERT INTO public.outcome_weeks (outcome_id, start_week, end_week) VALUES (o_id, 24, 24);

  INSERT INTO public.outcomes (topic_id, order_index, code, description, curriculum_year, is_current)
  VALUES (t_id, 2, 'F.8.6.3.2', 'Madde döngülerinin yaşam açısından önemini sorgular.', v_curr_year, true)
  RETURNING id INTO o_id;
  INSERT INTO public.outcome_weeks (outcome_id, start_week, end_week) VALUES (o_id, 25, 25);

  INSERT INTO public.outcomes (topic_id, order_index, code, description, curriculum_year, is_current)
  VALUES (t_id, 3, 'F.8.6.3.3', 'Küresel iklim değişikliklerinin nedenlerini ve olası sonuçlarını tartışır.', v_curr_year, true)
  RETURNING id INTO o_id;
  INSERT INTO public.outcome_weeks (outcome_id, start_week, end_week) VALUES (o_id, 25, 26);

  -- 8.6.4. Sürdürülebilir Kalkınma
  INSERT INTO public.topics (unit_id, order_no, title, slug, curriculum_code, is_active, order_status)
  VALUES (u6, 4, 'Sürdürülebilir Kalkınma', 'surdurulebilir-kalkinma', '8.6.4', true, 'approved')
  RETURNING id INTO t_id;

  INSERT INTO public.outcomes (topic_id, order_index, code, description, curriculum_year, is_current)
  VALUES (t_id, 1, 'F.8.6.4.1', 'Kaynakların kullanımında tasarruflu davranmaya özen gösterir.', v_curr_year, true)
  RETURNING id INTO o_id;
  INSERT INTO public.outcome_weeks (outcome_id, start_week, end_week) VALUES (o_id, 26, 26);

  INSERT INTO public.outcomes (topic_id, order_index, code, description, curriculum_year, is_current)
  VALUES (t_id, 2, 'F.8.6.4.2', 'Kaynakların tasarruflu kullanımına yönelik proje tasarlar.', v_curr_year, true)
  RETURNING id INTO o_id;
  INSERT INTO public.outcome_weeks (outcome_id, start_week, end_week) VALUES (o_id, 26, 26);

  INSERT INTO public.outcomes (topic_id, order_index, code, description, curriculum_year, is_current)
  VALUES (t_id, 3, 'F.8.6.4.3', 'Geri dönüşüm için katı atıkların ayrıştırılmasının önemini açıklar.', v_curr_year, true)
  RETURNING id INTO o_id;
  INSERT INTO public.outcome_weeks (outcome_id, start_week, end_week) VALUES (o_id, 27, 27);

  INSERT INTO public.outcomes (topic_id, order_index, code, description, curriculum_year, is_current)
  VALUES (t_id, 4, 'F.8.6.4.4', 'Geri dönüşümün ülke ekonomisine katkısına ilişkin araştırma verilerini kullanarak çözüm önerileri sunar.', v_curr_year, true)
  RETURNING id INTO o_id;
  INSERT INTO public.outcome_weeks (outcome_id, start_week, end_week) VALUES (o_id, 27, 27);

  INSERT INTO public.outcomes (topic_id, order_index, code, description, curriculum_year, is_current)
  VALUES (t_id, 5, 'F.8.6.4.5', 'Kaynakların tasarruflu kullanılmaması durumunda gelecekte karşılaşılabilecek problemleri belirterek çözüm önerileri sunar.', v_curr_year, true)
  RETURNING id INTO o_id;
  INSERT INTO public.outcome_weeks (outcome_id, start_week, end_week) VALUES (o_id, 27, 27);

  -- ── 7. ÜNİTE: Elektrik Yükleri ve Elektrik Enerjisi ────────────────────────
  -- 8.7.1. Elektrik Yükleri ve Elektriklenme
  INSERT INTO public.topics (unit_id, order_no, title, slug, curriculum_code, is_active, order_status)
  VALUES (u7, 1, 'Elektrik Yükleri ve Elektriklenme', 'elektrik-yukleri-ve-elektriklenme', '8.7.1', true, 'approved')
  RETURNING id INTO t_id;

  INSERT INTO public.outcomes (topic_id, order_index, code, description, curriculum_year, is_current)
  VALUES (t_id, 1, 'F.8.7.1.1', 'Elektriklenmeyi, bazı doğa olayları ve teknolojideki uygulama örnekleri ile açıklar.', v_curr_year, true)
  RETURNING id INTO o_id;
  INSERT INTO public.outcome_weeks (outcome_id, start_week, end_week) VALUES (o_id, 28, 28);

  INSERT INTO public.outcomes (topic_id, order_index, code, description, curriculum_year, is_current)
  VALUES (t_id, 2, 'F.8.7.1.2', 'Elektrik yüklerini sınıflandırarak aynı ve farklı cins elektrik yüklerinin birbirlerine etkisini açıklar.', v_curr_year, true)
  RETURNING id INTO o_id;
  INSERT INTO public.outcome_weeks (outcome_id, start_week, end_week) VALUES (o_id, 28, 28);

  INSERT INTO public.outcomes (topic_id, order_index, code, description, curriculum_year, is_current)
  VALUES (t_id, 3, 'F.8.7.1.3', 'Deneyler yaparak elektriklenme çeşitlerini fark eder.', v_curr_year, true)
  RETURNING id INTO o_id;
  INSERT INTO public.outcome_weeks (outcome_id, start_week, end_week) VALUES (o_id, 29, 29);

  -- 8.7.2. Elektrik Yüklü Cisimler
  INSERT INTO public.topics (unit_id, order_no, title, slug, curriculum_code, is_active, order_status)
  VALUES (u7, 2, 'Elektrik Yüklü Cisimler', 'elektrik-yuklu-cisimler', '8.7.2', true, 'approved')
  RETURNING id INTO t_id;

  INSERT INTO public.outcomes (topic_id, order_index, code, description, curriculum_year, is_current)
  VALUES (t_id, 1, 'F.8.7.2.1', 'Cisimleri, sahip oldukları elektrik yükleri bakımından sınıflandırır.', v_curr_year, true)
  RETURNING id INTO o_id;
  INSERT INTO public.outcome_weeks (outcome_id, start_week, end_week) VALUES (o_id, 29, 30);

  INSERT INTO public.outcomes (topic_id, order_index, code, description, curriculum_year, is_current)
  VALUES (t_id, 2, 'F.8.7.2.2', 'Topraklamayı açıklar.', v_curr_year, true)
  RETURNING id INTO o_id;
  INSERT INTO public.outcome_weeks (outcome_id, start_week, end_week) VALUES (o_id, 30, 31);

  -- 8.7.3. Elektrik Enerjisinin Dönüşümü
  INSERT INTO public.topics (unit_id, order_no, title, slug, curriculum_code, is_active, order_status)
  VALUES (u7, 3, 'Elektrik Enerjisinin Dönüşümü', 'elektrik-enerjisinin-donusumu', '8.7.3', true, 'approved')
  RETURNING id INTO t_id;

  INSERT INTO public.outcomes (topic_id, order_index, code, description, curriculum_year, is_current)
  VALUES (t_id, 1, 'F.8.7.3.1', 'Elektrik enerjisinin ısı, ışık ve hareket enerjisine dönüştüğü uygulamalara örnekler verir.', v_curr_year, true)
  RETURNING id INTO o_id;
  INSERT INTO public.outcome_weeks (outcome_id, start_week, end_week) VALUES (o_id, 31, 31);

  INSERT INTO public.outcomes (topic_id, order_index, code, description, curriculum_year, is_current)
  VALUES (t_id, 2, 'F.8.7.3.2', 'Elektrik enerjisinin ısı, ışık veya hareket enerjisine dönüşümü temel alan bir model tasarlar.', v_curr_year, true)
  RETURNING id INTO o_id;
  INSERT INTO public.outcome_weeks (outcome_id, start_week, end_week) VALUES (o_id, 32, 32);

  INSERT INTO public.outcomes (topic_id, order_index, code, description, curriculum_year, is_current)
  VALUES (t_id, 3, 'F.8.7.3.3', 'Güç santrallerinde elektrik enerjisinin nasıl üretildiğini açıklar.', v_curr_year, true)
  RETURNING id INTO o_id;
  INSERT INTO public.outcome_weeks (outcome_id, start_week, end_week) VALUES (o_id, 32, 32);

  INSERT INTO public.outcomes (topic_id, order_index, code, description, curriculum_year, is_current)
  VALUES (t_id, 4, 'F.8.7.3.4', 'Güç santrallerinin avantaj ve dezavantajları konusunda fikirler üretir.', v_curr_year, true)
  RETURNING id INTO o_id;
  INSERT INTO public.outcome_weeks (outcome_id, start_week, end_week) VALUES (o_id, 33, 33);

  INSERT INTO public.outcomes (topic_id, order_index, code, description, curriculum_year, is_current)
  VALUES (t_id, 5, 'F.8.7.3.5', 'Elektrik enerjisinin bilinçli ve tasarruflu kullanılmasının aile ve ülke ekonomisi bakımından önemini tartışır.', v_curr_year, true)
  RETURNING id INTO o_id;
  INSERT INTO public.outcome_weeks (outcome_id, start_week, end_week) VALUES (o_id, 33, 33);

  INSERT INTO public.outcomes (topic_id, order_index, code, description, curriculum_year, is_current)
  VALUES (t_id, 6, 'F.8.7.3.6', 'Evlerde elektriği tasarruflu kullanmaya özen gösterir.', v_curr_year, true)
  RETURNING id INTO o_id;
  INSERT INTO public.outcome_weeks (outcome_id, start_week, end_week) VALUES (o_id, 33, 33);

END $$;

COMMIT;
