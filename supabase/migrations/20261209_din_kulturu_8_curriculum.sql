-- 2026-2027 Eğitim Öğretim Yılı 8. Sınıf Din Kültürü ve Ahlak Bilgisi Dersi (lesson_id = 6, grade_id = 8)
-- Ünite, Konu, Kazanım ve Haftalık Plan (outcome_weeks) verilerinin yüklenmesi.
-- Kaynak: 2026-2027 Eğitim Öğretim Yılı 8. Sınıf Din Kültürü ve Ahlak Bilgisi Dersi Ünitelendirilmiş Yıllık Planı (2018 Öğretim Programı).

BEGIN;

DO $$
DECLARE
  v_lesson_id constant bigint := 6; -- Din Kültürü ve Ahlak Bilgisi
  v_grade_id  constant bigint := 8; -- 8. Sınıf
  v_curr_year constant text   := '2026-2027';

  u1 bigint; u2 bigint; u3 bigint; u4 bigint; u5 bigint;
  t_id bigint;
  o_id bigint;
BEGIN
  IF EXISTS (SELECT 1 FROM public.units WHERE lesson_id = v_lesson_id AND grade_id = v_grade_id) THEN
    RAISE NOTICE '8. Sınıf Din Kültürü ve Ahlak Bilgisi üniteleri zaten mevcut, işlem atlandı.';
    RETURN;
  END IF;

  -- Ders-sınıf haftalık ders saatini güncelle (yıllık planda haftada 2 saat)
  UPDATE public.lesson_grades
  SET weekly_hours = 2
  WHERE lesson_id = v_lesson_id AND grade_id = v_grade_id AND weekly_hours IS NULL;

  -- ── ÜNİTELER ──────────────────────────────────────────────────────────────
  INSERT INTO public.units (lesson_id, grade_id, order_no, title, slug, curriculum_code, start_week, end_week, key_concepts, is_active, description)
  VALUES (v_lesson_id, v_grade_id, 1, 'Kader İnancı', 'kader-inanci', '8.1', 1, 7, ARRAY['kader', 'kaza', 'sünnetullah', 'küllî irade', 'cüzî irade'], true, 'Kader İnancı ünitesi')
  RETURNING id INTO u1;

  INSERT INTO public.units (lesson_id, grade_id, order_no, title, slug, curriculum_code, start_week, end_week, key_concepts, is_active, description)
  VALUES (v_lesson_id, v_grade_id, 2, 'Zekât ve Sadaka', 'zekat-ve-sadaka', '8.2', 8, 14, ARRAY['zekât', 'sadaka', 'infak', 'nisap', 'öşür'], true, 'Zekât ve Sadaka ünitesi')
  RETURNING id INTO u2;

  INSERT INTO public.units (lesson_id, grade_id, order_no, title, slug, curriculum_code, start_week, end_week, key_concepts, is_active, description)
  VALUES (v_lesson_id, v_grade_id, 3, 'Din ve Hayat', 'din-ve-hayat', '8.3', 15, 22, ARRAY['din', 'birey', 'toplum'], true, 'Din ve Hayat ünitesi')
  RETURNING id INTO u3;

  INSERT INTO public.units (lesson_id, grade_id, order_no, title, slug, curriculum_code, start_week, end_week, key_concepts, is_active, description)
  VALUES (v_lesson_id, v_grade_id, 4, 'Hz. Muhammed’in Örnekliği', 'hz-muhammedin-ornekligi', '8.4', 23, 30, ARRAY['üsve-i hasene', 'sıdk', 'emanet', 'istişare', 'azim'], true, 'Hz. Muhammed’in Örnekliği ünitesi')
  RETURNING id INTO u4;

  INSERT INTO public.units (lesson_id, grade_id, order_no, title, slug, curriculum_code, start_week, end_week, key_concepts, is_active, description)
  VALUES (v_lesson_id, v_grade_id, 5, 'Kur’an-ı Kerim ve Özellikleri', 'kur-an-i-kerim-ve-ozellikleri', '8.5', 31, 36, ARRAY['Kur’an', 'furkan', 'sünnet', 'inanç', 'ibadet', 'ahlak', 'muamelat', 'kıssa'], true, 'Kur’an-ı Kerim ve Özellikleri ünitesi')
  RETURNING id INTO u5;

  -- ── 1. ÜNİTE: Kader İnancı (8.1) ─────────────────────────────────────────
  -- 8.1.1. Kader ve Kaza İnancı
  INSERT INTO public.topics (unit_id, order_no, title, slug, curriculum_code, is_active, order_status)
  VALUES (u1, 1, 'Kader ve Kaza İnancı', 'kader-ve-kaza-inanci', '8.1.1', true, 'approved')
  RETURNING id INTO t_id;

  INSERT INTO public.outcomes (topic_id, order_index, code, description, curriculum_year, is_current)
  VALUES (t_id, 1, '8.1.1', 'Kader ve kaza inancını ayet ve hadislerle açıklar.', v_curr_year, true)
  RETURNING id INTO o_id;
  INSERT INTO public.outcome_weeks (outcome_id, start_week, end_week) VALUES (o_id, 1, 1);

  -- 8.1.2. İnsanın İradesi ve Kader
  INSERT INTO public.topics (unit_id, order_no, title, slug, curriculum_code, is_active, order_status)
  VALUES (u1, 2, 'İnsanın İradesi ve Kader', 'insanin-iradesi-ve-kader', '8.1.2', true, 'approved')
  RETURNING id INTO t_id;

  INSERT INTO public.outcomes (topic_id, order_index, code, description, curriculum_year, is_current)
  VALUES (t_id, 1, '8.1.2', 'İnsanın ilmi, iradesi, sorumluluğu ile kader arasında ilişki kurar.', v_curr_year, true)
  RETURNING id INTO o_id;
  INSERT INTO public.outcome_weeks (outcome_id, start_week, end_week) VALUES (o_id, 2, 3);

  -- 8.1.3. Kaderle İlgili Kavramlar
  INSERT INTO public.topics (unit_id, order_no, title, slug, curriculum_code, is_active, order_status)
  VALUES (u1, 3, 'Kaderle İlgili Kavramlar', 'kaderle-ilgili-kavramlar', '8.1.3', true, 'approved')
  RETURNING id INTO t_id;

  INSERT INTO public.outcomes (topic_id, order_index, code, description, curriculum_year, is_current)
  VALUES (t_id, 1, '8.1.3', 'Kaza ve kader ile ilgili kavramları analiz eder.', v_curr_year, true)
  RETURNING id INTO o_id;
  INSERT INTO public.outcome_weeks (outcome_id, start_week, end_week) VALUES (o_id, 4, 4);

  INSERT INTO public.outcomes (topic_id, order_index, code, description, curriculum_year, is_current)
  VALUES (t_id, 2, '8.1.4', 'Toplumda kader ve kaza ile ilgili yaygın olan yanlış anlayışları sorgular.', v_curr_year, true)
  RETURNING id INTO o_id;
  INSERT INTO public.outcome_weeks (outcome_id, start_week, end_week) VALUES (o_id, 5, 5);

  -- 8.1.4. Bir Peygamber Tanıyorum: Hz. Musa (a.s.)
  INSERT INTO public.topics (unit_id, order_no, title, slug, curriculum_code, is_active, order_status)
  VALUES (u1, 4, 'Bir Peygamber Tanıyorum: Hz. Musa (a.s.)', 'bir-peygamber-taniyorum-hz-musa', '8.1.4', true, 'approved')
  RETURNING id INTO t_id;

  INSERT INTO public.outcomes (topic_id, order_index, code, description, curriculum_year, is_current)
  VALUES (t_id, 1, '8.1.5', 'Hz. Musa’nın (a.s.) hayatını ana hatlarıyla tanır.', v_curr_year, true)
  RETURNING id INTO o_id;
  INSERT INTO public.outcome_weeks (outcome_id, start_week, end_week) VALUES (o_id, 6, 6);

  -- 8.1.5. Bir Ayet Tanıyorum: Ayetelkürsi ve Anlamı
  INSERT INTO public.topics (unit_id, order_no, title, slug, curriculum_code, is_active, order_status)
  VALUES (u1, 5, 'Bir Ayet Tanıyorum: Ayetelkürsi ve Anlamı', 'bir-ayet-taniyorum-ayetelkursi-ve-anlami', '8.1.5', true, 'approved')
  RETURNING id INTO t_id;

  INSERT INTO public.outcomes (topic_id, order_index, code, description, curriculum_year, is_current)
  VALUES (t_id, 1, '8.1.6', 'Ayetelkürsi’yi okur, anlamını söyler.', v_curr_year, true)
  RETURNING id INTO o_id;
  INSERT INTO public.outcome_weeks (outcome_id, start_week, end_week) VALUES (o_id, 7, 7);

  -- ── 2. ÜNİTE: Zekât ve Sadaka (8.2) ──────────────────────────────────────
  -- 8.2.1. İslam’ın Paylaşma ve Yardımlaşmaya Verdiği Önem
  INSERT INTO public.topics (unit_id, order_no, title, slug, curriculum_code, is_active, order_status)
  VALUES (u2, 1, 'İslam’ın Paylaşma ve Yardımlaşmaya Verdiği Önem', 'islamin-paylasma-ve-yardimlasmaya-verdigi-onem', '8.2.1', true, 'approved')
  RETURNING id INTO t_id;

  INSERT INTO public.outcomes (topic_id, order_index, code, description, curriculum_year, is_current)
  VALUES (t_id, 1, '8.2.1', 'İslam’ın paylaşma ve yardımlaşmaya verdiği önemi ayet ve hadisler ışığında yorumlar.', v_curr_year, true)
  RETURNING id INTO o_id;
  INSERT INTO public.outcome_weeks (outcome_id, start_week, end_week) VALUES (o_id, 8, 8);

  -- 8.2.2. Zekât ve Sadaka İbadeti
  INSERT INTO public.topics (unit_id, order_no, title, slug, curriculum_code, is_active, order_status)
  VALUES (u2, 2, 'Zekât ve Sadaka İbadeti', 'zekat-ve-sadaka-ibadeti', '8.2.2', true, 'approved')
  RETURNING id INTO t_id;

  INSERT INTO public.outcomes (topic_id, order_index, code, description, curriculum_year, is_current)
  VALUES (t_id, 1, '8.2.2', 'Zekât ve sadaka ibadetini ayet ve hadislerle açıklar.', v_curr_year, true)
  RETURNING id INTO o_id;
  INSERT INTO public.outcome_weeks (outcome_id, start_week, end_week) VALUES (o_id, 9, 11);

  -- 8.2.3. Zekât ve Sadakanın Bireysel ve Toplumsal Faydaları
  INSERT INTO public.topics (unit_id, order_no, title, slug, curriculum_code, is_active, order_status)
  VALUES (u2, 3, 'Zekât ve Sadakanın Bireysel ve Toplumsal Faydaları', 'zekat-ve-sadakanin-bireysel-ve-toplumsal-faydalari', '8.2.3', true, 'approved')
  RETURNING id INTO t_id;

  INSERT INTO public.outcomes (topic_id, order_index, code, description, curriculum_year, is_current)
  VALUES (t_id, 1, '8.2.3', 'Zekât, infak ve sadakanın bireysel ve toplumsal önemini fark eder.', v_curr_year, true)
  RETURNING id INTO o_id;
  INSERT INTO public.outcome_weeks (outcome_id, start_week, end_week) VALUES (o_id, 12, 12);

  -- 8.2.4. Bir Peygamber Tanıyorum: Hz. Şuayb (a.s.)
  INSERT INTO public.topics (unit_id, order_no, title, slug, curriculum_code, is_active, order_status)
  VALUES (u2, 4, 'Bir Peygamber Tanıyorum: Hz. Şuayb (a.s.)', 'bir-peygamber-taniyorum-hz-suayb', '8.2.4', true, 'approved')
  RETURNING id INTO t_id;

  INSERT INTO public.outcomes (topic_id, order_index, code, description, curriculum_year, is_current)
  VALUES (t_id, 1, '8.2.4', 'Hz. Şuayb’in (a.s.) hayatını ana hatlarıyla tanır.', v_curr_year, true)
  RETURNING id INTO o_id;
  INSERT INTO public.outcome_weeks (outcome_id, start_week, end_week) VALUES (o_id, 13, 13);

  -- 8.2.5. Bir Sure Tanıyorum: Maun Suresi ve Anlamı
  INSERT INTO public.topics (unit_id, order_no, title, slug, curriculum_code, is_active, order_status)
  VALUES (u2, 5, 'Bir Sure Tanıyorum: Maun Suresi ve Anlamı', 'bir-sure-taniyorum-maun-suresi-ve-anlami', '8.2.5', true, 'approved')
  RETURNING id INTO t_id;

  INSERT INTO public.outcomes (topic_id, order_index, code, description, curriculum_year, is_current)
  VALUES (t_id, 1, '8.2.5', 'Maun suresini okur, anlamını söyler.', v_curr_year, true)
  RETURNING id INTO o_id;
  INSERT INTO public.outcome_weeks (outcome_id, start_week, end_week) VALUES (o_id, 14, 14);

  -- ── 3. ÜNİTE: Din ve Hayat (8.3) ─────────────────────────────────────────
  -- 8.3.1. Din, Birey ve Toplum
  INSERT INTO public.topics (unit_id, order_no, title, slug, curriculum_code, is_active, order_status)
  VALUES (u3, 1, 'Din, Birey ve Toplum', 'din-birey-ve-toplum', '8.3.1', true, 'approved')
  RETURNING id INTO t_id;

  INSERT INTO public.outcomes (topic_id, order_index, code, description, curriculum_year, is_current)
  VALUES (t_id, 1, '8.3.1', 'Din, birey ve toplum arasındaki ilişkiyi yorumlar.', v_curr_year, true)
  RETURNING id INTO o_id;
  INSERT INTO public.outcome_weeks (outcome_id, start_week, end_week) VALUES (o_id, 15, 16);

  -- 8.3.2. Dinin Temel Gayesi
  INSERT INTO public.topics (unit_id, order_no, title, slug, curriculum_code, is_active, order_status)
  VALUES (u3, 2, 'Dinin Temel Gayesi', 'dinin-temel-gayesi', '8.3.2', true, 'approved')
  RETURNING id INTO t_id;

  INSERT INTO public.outcomes (topic_id, order_index, code, description, curriculum_year, is_current)
  VALUES (t_id, 1, '8.3.2', 'İslam dininin can, nesil, akıl, mal ve din emniyetiyle ilgili ortaya koyduğu ilke ve hedefleri analiz eder.', v_curr_year, true)
  RETURNING id INTO o_id;
  INSERT INTO public.outcome_weeks (outcome_id, start_week, end_week) VALUES (o_id, 17, 20);

  -- 8.3.3. Bir Peygamber Tanıyorum: Hz. Yusuf (a.s.)
  INSERT INTO public.topics (unit_id, order_no, title, slug, curriculum_code, is_active, order_status)
  VALUES (u3, 3, 'Bir Peygamber Tanıyorum: Hz. Yusuf (a.s.)', 'bir-peygamber-taniyorum-hz-yusuf', '8.3.3', true, 'approved')
  RETURNING id INTO t_id;

  INSERT INTO public.outcomes (topic_id, order_index, code, description, curriculum_year, is_current)
  VALUES (t_id, 1, '8.3.3', 'Hz. Yusuf’un (a.s.) örnek hayatından ilkeler çıkarır.', v_curr_year, true)
  RETURNING id INTO o_id;
  INSERT INTO public.outcome_weeks (outcome_id, start_week, end_week) VALUES (o_id, 21, 21);

  -- 8.3.4. Bir Sure Tanıyorum: Asr Suresi ve Anlamı
  INSERT INTO public.topics (unit_id, order_no, title, slug, curriculum_code, is_active, order_status)
  VALUES (u3, 4, 'Bir Sure Tanıyorum: Asr Suresi ve Anlamı', 'bir-sure-taniyorum-asr-suresi-ve-anlami', '8.3.4', true, 'approved')
  RETURNING id INTO t_id;

  INSERT INTO public.outcomes (topic_id, order_index, code, description, curriculum_year, is_current)
  VALUES (t_id, 1, '8.3.4', 'Asr suresini okur, anlamını söyler.', v_curr_year, true)
  RETURNING id INTO o_id;
  INSERT INTO public.outcome_weeks (outcome_id, start_week, end_week) VALUES (o_id, 22, 22);

  -- ── 4. ÜNİTE: Hz. Muhammed’in Örnekliği (8.4) ─────────────────────────────
  -- 8.4.1. Hz. Muhammed’in (s.a.v.) Doğruluğu ve Güvenilir Kişiliği
  INSERT INTO public.topics (unit_id, order_no, title, slug, curriculum_code, is_active, order_status)
  VALUES (u4, 1, 'Hz. Muhammed’in (s.a.v.) Doğruluğu ve Güvenilir Kişiliği', 'hz-muhammedin-dogrulugu-ve-guvenilir-kisiligi', '8.4.1', true, 'approved')
  RETURNING id INTO t_id;

  INSERT INTO public.outcomes (topic_id, order_index, code, description, curriculum_year, is_current)
  VALUES (t_id, 1, '8.4.1', 'Hz. Muhammed’in (s.a.v.) doğruluğu ve güvenilir kişiliği ile peygamberlerin özellikleri arasında ilişki kurar.', v_curr_year, true)
  RETURNING id INTO o_id;
  INSERT INTO public.outcome_weeks (outcome_id, start_week, end_week) VALUES (o_id, 23, 24);

  -- 8.4.2. Hz. Muhammed’in (s.a.v.) Merhametli ve Affedici Oluşu
  INSERT INTO public.topics (unit_id, order_no, title, slug, curriculum_code, is_active, order_status)
  VALUES (u4, 2, 'Hz. Muhammed’in (s.a.v.) Merhametli ve Affedici Oluşu', 'hz-muhammedin-merhametli-ve-affedici-olusu', '8.4.2', true, 'approved')
  RETURNING id INTO t_id;

  INSERT INTO public.outcomes (topic_id, order_index, code, description, curriculum_year, is_current)
  VALUES (t_id, 1, '8.4.2', 'Hz. Muhammed’in (s.a.v.) merhametli ve affedici oluşunu davranışlarında yansıtmaya özen gösterir.', v_curr_year, true)
  RETURNING id INTO o_id;
  INSERT INTO public.outcome_weeks (outcome_id, start_week, end_week) VALUES (o_id, 25, 25);

  -- 8.4.3. Hz. Muhammed’in (s.a.v.) İstişareye Önem Vermesi
  INSERT INTO public.topics (unit_id, order_no, title, slug, curriculum_code, is_active, order_status)
  VALUES (u4, 3, 'Hz. Muhammed’in (s.a.v.) İstişareye Önem Vermesi', 'hz-muhammedin-istisareye-onem-vermesi', '8.4.3', true, 'approved')
  RETURNING id INTO t_id;

  INSERT INTO public.outcomes (topic_id, order_index, code, description, curriculum_year, is_current)
  VALUES (t_id, 1, '8.4.3', 'Hz. Muhammed’in (s.a.v.) istişareye verdiği önemi ortaya koyan örnek olaylardan hareketle gündelik hayatla ilgili çıkarımlarda bulunur.', v_curr_year, true)
  RETURNING id INTO o_id;
  INSERT INTO public.outcome_weeks (outcome_id, start_week, end_week) VALUES (o_id, 26, 26);

  -- 8.4.4. Hz. Muhammed’in (s.a.v.) Davasındaki Cesaret ve Kararlılığı
  INSERT INTO public.topics (unit_id, order_no, title, slug, curriculum_code, is_active, order_status)
  VALUES (u4, 4, 'Hz. Muhammed’in (s.a.v.) Davasındaki Cesaret ve Kararlılığı', 'hz-muhammedin-davasindaki-cesaret-ve-kararliligi', '8.4.4', true, 'approved')
  RETURNING id INTO t_id;

  INSERT INTO public.outcomes (topic_id, order_index, code, description, curriculum_year, is_current)
  VALUES (t_id, 1, '8.4.4', 'Hz. Muhammed’in (s.a.v.) cesaret ve kararlılığını örnek olaylarla açıklar.', v_curr_year, true)
  RETURNING id INTO o_id;
  INSERT INTO public.outcome_weeks (outcome_id, start_week, end_week) VALUES (o_id, 27, 27);

  -- 8.4.5. Hz. Muhammed’in (s.a.v.) Hakkı Gözetmedeki Hassasiyeti
  INSERT INTO public.topics (unit_id, order_no, title, slug, curriculum_code, is_active, order_status)
  VALUES (u4, 5, 'Hz. Muhammed’in (s.a.v.) Hakkı Gözetmedeki Hassasiyeti', 'hz-muhammedin-hakki-gozetmedeki-hassasiyeti', '8.4.5', true, 'approved')
  RETURNING id INTO t_id;

  INSERT INTO public.outcomes (topic_id, order_index, code, description, curriculum_year, is_current)
  VALUES (t_id, 1, '8.4.5', 'Hz. Muhammed’in (s.a.v.) hakkı gözetmedeki hassasiyetine örnekler verir.', v_curr_year, true)
  RETURNING id INTO o_id;
  INSERT INTO public.outcome_weeks (outcome_id, start_week, end_week) VALUES (o_id, 28, 28);

  -- 8.4.6. Hz. Muhammed’in (s.a.v.) İnsanlara Değer Vermesi
  INSERT INTO public.topics (unit_id, order_no, title, slug, curriculum_code, is_active, order_status)
  VALUES (u4, 6, 'Hz. Muhammed’in (s.a.v.) İnsanlara Değer Vermesi', 'hz-muhammedin-insanlara-deger-vermesi', '8.4.6', true, 'approved')
  RETURNING id INTO t_id;

  INSERT INTO public.outcomes (topic_id, order_index, code, description, curriculum_year, is_current)
  VALUES (t_id, 1, '8.4.6', 'Hz. Muhammed’in (s.a.v.) insanlara verdiği değeri örneklerle açıklar.', v_curr_year, true)
  RETURNING id INTO o_id;
  INSERT INTO public.outcome_weeks (outcome_id, start_week, end_week) VALUES (o_id, 29, 29);

  INSERT INTO public.outcomes (topic_id, order_index, code, description, curriculum_year, is_current)
  VALUES (t_id, 2, '8.4.7', 'Hz. Muhammed’in (s.a.v.) örnek davranışlarının toplumsal hayattaki önemini değerlendirir.', v_curr_year, true)
  RETURNING id INTO o_id;
  INSERT INTO public.outcome_weeks (outcome_id, start_week, end_week) VALUES (o_id, 29, 29);

  -- 8.4.7. Bir Sure Tanıyorum: Kureyş Suresi ve Anlamı
  INSERT INTO public.topics (unit_id, order_no, title, slug, curriculum_code, is_active, order_status)
  VALUES (u4, 7, 'Bir Sure Tanıyorum: Kureyş Suresi ve Anlamı', 'bir-sure-taniyorum-kureys-suresi-ve-anlami', '8.4.7', true, 'approved')
  RETURNING id INTO t_id;

  INSERT INTO public.outcomes (topic_id, order_index, code, description, curriculum_year, is_current)
  VALUES (t_id, 1, '8.4.8', 'Hz. Muhammed’in (s.a.v.) hikmetli söz ve davranışlarıyla insanları iyiye ve güzele yönlendirdiğini fark eder.', v_curr_year, true)
  RETURNING id INTO o_id;
  INSERT INTO public.outcome_weeks (outcome_id, start_week, end_week) VALUES (o_id, 30, 30);

  INSERT INTO public.outcomes (topic_id, order_index, code, description, curriculum_year, is_current)
  VALUES (t_id, 2, '8.4.9', 'Kureyş suresini okur, anlamını söyler.', v_curr_year, true)
  RETURNING id INTO o_id;
  INSERT INTO public.outcome_weeks (outcome_id, start_week, end_week) VALUES (o_id, 30, 30);

  -- ── 5. ÜNİTE: Kur’an-ı Kerim ve Özellikleri (8.5) ────────────────────────
  -- 8.5.1. İslam Dininin Temel Kaynakları
  INSERT INTO public.topics (unit_id, order_no, title, slug, curriculum_code, is_active, order_status)
  VALUES (u5, 1, 'İslam Dininin Temel Kaynakları', 'islam-dininin-temel-kaynaklari', '8.5.1', true, 'approved')
  RETURNING id INTO t_id;

  INSERT INTO public.outcomes (topic_id, order_index, code, description, curriculum_year, is_current)
  VALUES (t_id, 1, '8.5.1', 'İslam dininin temel kaynaklarını tanır.', v_curr_year, true)
  RETURNING id INTO o_id;
  INSERT INTO public.outcome_weeks (outcome_id, start_week, end_week) VALUES (o_id, 31, 32);

  -- 8.5.2. Kur’an-ı Kerim’in Ana Konuları
  INSERT INTO public.topics (unit_id, order_no, title, slug, curriculum_code, is_active, order_status)
  VALUES (u5, 2, 'Kur’an-ı Kerim’in Ana Konuları', 'kur-an-i-kerim-in-ana-konulari', '8.5.2', true, 'approved')
  RETURNING id INTO t_id;

  INSERT INTO public.outcomes (topic_id, order_index, code, description, curriculum_year, is_current)
  VALUES (t_id, 1, '8.5.2', 'Ayetlerden hareketle Kur’an’ın ana konularını sınıflandırır.', v_curr_year, true)
  RETURNING id INTO o_id;
  INSERT INTO public.outcome_weeks (outcome_id, start_week, end_week) VALUES (o_id, 33, 33);

  -- 8.5.3. Kur’an-ı Kerim’in Temel Özellikleri
  INSERT INTO public.topics (unit_id, order_no, title, slug, curriculum_code, is_active, order_status)
  VALUES (u5, 3, 'Kur’an-ı Kerim’in Temel Özellikleri', 'kur-an-i-kerim-in-temel-ozellikleri', '8.5.3', true, 'approved')
  RETURNING id INTO t_id;

  INSERT INTO public.outcomes (topic_id, order_index, code, description, curriculum_year, is_current)
  VALUES (t_id, 1, '8.5.3', 'Kur’an-ı Kerim’in temel özelliklerini değerlendirir.', v_curr_year, true)
  RETURNING id INTO o_id;
  INSERT INTO public.outcome_weeks (outcome_id, start_week, end_week) VALUES (o_id, 34, 35);

  -- 8.5.4. Bir Peygamber Tanıyorum: Hz. Nuh (a.s.)
  INSERT INTO public.topics (unit_id, order_no, title, slug, curriculum_code, is_active, order_status)
  VALUES (u5, 4, 'Bir Peygamber Tanıyorum: Hz. Nuh (a.s.)', 'bir-peygamber-taniyorum-hz-nuh', '8.5.4', true, 'approved')
  RETURNING id INTO t_id;

  INSERT INTO public.outcomes (topic_id, order_index, code, description, curriculum_year, is_current)
  VALUES (t_id, 1, '8.5.4', 'Hz. Nuh’un (a.s.) tevhide davetini özetler.', v_curr_year, true)
  RETURNING id INTO o_id;
  INSERT INTO public.outcome_weeks (outcome_id, start_week, end_week) VALUES (o_id, 36, 36);

END $$;

COMMIT;
