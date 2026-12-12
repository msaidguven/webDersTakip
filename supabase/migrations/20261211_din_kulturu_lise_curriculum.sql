-- 2026-2027 Eğitim Öğretim Yılı 9, 10, 11 ve 12. Sınıf Din Kültürü ve Ahlak Bilgisi Dersi (lesson_id = 6)
-- Ünite, Konu, Kazanım (Süreç Bileşenleri / Kazanımlar) ve Haftalık Plan (outcome_weeks) verilerinin yüklenmesi.
-- Kaynak: 2026-2027dkab9_TYMM.xlsx, 2026-2027dkab10_TYMM.xlsx, 2026-2027dkab11_TYMM.xlsx (TYMM) ve 2026-2027dkab12.xlsx.

BEGIN;

-- ════════════════════════════════════════════════════════════════════════════
-- 9. SINIF DİN KÜLTÜRÜ VE AHLAK BİLGİSİ
-- ════════════════════════════════════════════════════════════════════════════
DO $$
DECLARE
  v_lesson_id constant bigint := 6;
  v_grade_id  constant bigint := 9;
  v_curr_year constant text   := '2026-2027';
  u_id bigint;
  t_id bigint;
  o_id bigint;
BEGIN
  IF EXISTS (SELECT 1 FROM public.units WHERE lesson_id = v_lesson_id AND grade_id = v_grade_id) THEN
    RAISE NOTICE '9. Sınıf Din Kültürü ve Ahlak Bilgisi üniteleri zaten mevcut, işlem atlandı.';
    RETURN;
  END IF;

  INSERT INTO public.lesson_grades (lesson_id, grade_id, is_active, weekly_hours)
  VALUES (v_lesson_id, v_grade_id, true, 2)
  ON CONFLICT (lesson_id, grade_id) DO UPDATE
    SET is_active = true, weekly_hours = COALESCE(public.lesson_grades.weekly_hours, 2);

  -- 1. Ünite: Allah-İnsan İlişkisi (9.1)
  INSERT INTO public.units (lesson_id, grade_id, order_no, title, slug, curriculum_code, start_week, end_week, key_concepts, is_active, description)
  VALUES (v_lesson_id, v_grade_id, 1, 'Allah-İnsan İlişkisi', 'allah-insan-iliskisi', '9.1', 1, 7, ARRAY['dua', 'fıtrat', 'hamt', 'marifet', 'mükellef', 'tövbe'], true, 'Allah-İnsan İlişkisi ünitesi')
  RETURNING id INTO u_id;

  INSERT INTO public.topics (unit_id, order_no, title, slug, curriculum_code, is_active, order_status)
  VALUES (u_id, 1, 'İnsan ve İnsanın Yaratılışı', 'insan-ve-insanin-yaratilisi', '9.1.1', true, 'approved')
  RETURNING id INTO t_id;
  INSERT INTO public.outcomes (topic_id, order_index, code, description, curriculum_year, is_current)
  VALUES (t_id, 1, 'a', 'İnsanın yaratılışı ve özellikleriyle ilgili merak ettiklerini belirler.', v_curr_year, true)
  RETURNING id INTO o_id;
  INSERT INTO public.outcome_weeks (outcome_id, start_week, end_week) VALUES (o_id, 1, 1);
  INSERT INTO public.outcomes (topic_id, order_index, code, description, curriculum_year, is_current)
  VALUES (t_id, 2, 'b', 'İnsanın yaratılışına ve özelliklerine dair sorular sorar.', v_curr_year, true)
  RETURNING id INTO o_id;
  INSERT INTO public.outcome_weeks (outcome_id, start_week, end_week) VALUES (o_id, 1, 1);
  INSERT INTO public.outcomes (topic_id, order_index, code, description, curriculum_year, is_current)
  VALUES (t_id, 3, 'c', 'İnsanın yaratılışını ve özelliklerini İslam’ın temel kaynaklarından faydalanarak inceler.', v_curr_year, true)
  RETURNING id INTO o_id;
  INSERT INTO public.outcome_weeks (outcome_id, start_week, end_week) VALUES (o_id, 2, 2);
  INSERT INTO public.outcomes (topic_id, order_index, code, description, curriculum_year, is_current)
  VALUES (t_id, 4, 'ç', 'İnsanın yaratılışına ve özelliklerine dair çıkarımlarda bulunur.', v_curr_year, true)
  RETURNING id INTO o_id;
  INSERT INTO public.outcome_weeks (outcome_id, start_week, end_week) VALUES (o_id, 2, 2);

  INSERT INTO public.topics (unit_id, order_no, title, slug, curriculum_code, is_active, order_status)
  VALUES (u_id, 2, 'Doğruyu Arayan Bir Varlık Olarak İnsan', 'dogruyu-arayan-bir-varlik-olarak-insan', '9.1.2', true, 'approved')
  RETURNING id INTO t_id;
  INSERT INTO public.outcomes (topic_id, order_index, code, description, curriculum_year, is_current)
  VALUES (t_id, 1, 'a', 'İnsanın doğru bilgiye ulaşması konusunda akıl ve duyuların yeterliliğini sorgular.', v_curr_year, true)
  RETURNING id INTO o_id;
  INSERT INTO public.outcome_weeks (outcome_id, start_week, end_week) VALUES (o_id, 3, 3);
  INSERT INTO public.outcomes (topic_id, order_index, code, description, curriculum_year, is_current)
  VALUES (t_id, 2, 'b', 'Vahyin ve peygamberin gönderiliş amacına dair akıl yürütür.', v_curr_year, true)
  RETURNING id INTO o_id;
  INSERT INTO public.outcome_weeks (outcome_id, start_week, end_week) VALUES (o_id, 3, 3);
  INSERT INTO public.outcomes (topic_id, order_index, code, description, curriculum_year, is_current)
  VALUES (t_id, 3, 'c', 'Akıl yürütmeyle ulaştığı çıkarımları yansıtır.', v_curr_year, true)
  RETURNING id INTO o_id;
  INSERT INTO public.outcome_weeks (outcome_id, start_week, end_week) VALUES (o_id, 4, 4);

  INSERT INTO public.topics (unit_id, order_no, title, slug, curriculum_code, is_active, order_status)
  VALUES (u_id, 3, 'İbadet ve Dua Eden Bir Varlık Olarak İnsan', 'ibadet-ve-dua-eden-bir-varlik-olarak-insan', '9.1.3', true, 'approved')
  RETURNING id INTO t_id;
  INSERT INTO public.outcomes (topic_id, order_index, code, description, curriculum_year, is_current)
  VALUES (t_id, 1, 'a', 'İbadet ve dua deneyimlerini gözden geçirir.', v_curr_year, true)
  RETURNING id INTO o_id;
  INSERT INTO public.outcome_weeks (outcome_id, start_week, end_week) VALUES (o_id, 5, 5);
  INSERT INTO public.outcomes (topic_id, order_index, code, description, curriculum_year, is_current)
  VALUES (t_id, 2, 'b', 'İbadet ve dua deneyimlerine dayalı çıkarım yapar.', v_curr_year, true)
  RETURNING id INTO o_id;
  INSERT INTO public.outcome_weeks (outcome_id, start_week, end_week) VALUES (o_id, 5, 5);
  INSERT INTO public.outcomes (topic_id, order_index, code, description, curriculum_year, is_current)
  VALUES (t_id, 3, 'c', 'İbadet ve dua deneyimlerine dayalı yaptığı çıkarımları değerlendirir.', v_curr_year, true)
  RETURNING id INTO o_id;
  INSERT INTO public.outcome_weeks (outcome_id, start_week, end_week) VALUES (o_id, 6, 6);

  INSERT INTO public.topics (unit_id, order_no, title, slug, curriculum_code, is_active, order_status)
  VALUES (u_id, 4, 'Kur’an’dan Mesajlar', 'kur-an-dan-mesajlar', '9.1.4', true, 'approved')
  RETURNING id INTO t_id;
  INSERT INTO public.outcomes (topic_id, order_index, code, description, curriculum_year, is_current)
  VALUES (t_id, 1, 'a', 'Rum suresinin 17-27. ayetlerinin mesajlarını anlamada Kur’an-ı Kerim meallerine başvurur.', v_curr_year, true)
  RETURNING id INTO o_id;
  INSERT INTO public.outcome_weeks (outcome_id, start_week, end_week) VALUES (o_id, 7, 7);
  INSERT INTO public.outcomes (topic_id, order_index, code, description, curriculum_year, is_current)
  VALUES (t_id, 2, 'b', 'Rum suresinin 17-27. ayetlerinin mesajlarını anlamada hadis kaynaklarına başvurur.', v_curr_year, true)
  RETURNING id INTO o_id;
  INSERT INTO public.outcome_weeks (outcome_id, start_week, end_week) VALUES (o_id, 7, 7);

  -- 2. Ünite: İslam’da İnanç Esasları (9.2)
  INSERT INTO public.units (lesson_id, grade_id, order_no, title, slug, curriculum_code, start_week, end_week, key_concepts, is_active, description)
  VALUES (v_lesson_id, v_grade_id, 2, 'İslam’da İnanç Esasları', 'islam-da-inanc-esaslari', '9.2', 8, 15, ARRAY['ahiret', 'iman', 'kutsal kitap', 'melek', 'tevhit'], true, 'İslam’da İnanç Esasları ünitesi')
  RETURNING id INTO u_id;

  INSERT INTO public.topics (unit_id, order_no, title, slug, curriculum_code, is_active, order_status)
  VALUES (u_id, 1, 'İman ve İmanın Mahiyeti', 'iman-ve-imanin-mahiyeti', '9.2.1', true, 'approved')
  RETURNING id INTO t_id;
  INSERT INTO public.outcomes (topic_id, order_index, code, description, curriculum_year, is_current)
  VALUES (t_id, 1, 'a', 'İmanın mahiyetiyle ilgili merak ettiği konuları belirler.', v_curr_year, true)
  RETURNING id INTO o_id;
  INSERT INTO public.outcome_weeks (outcome_id, start_week, end_week) VALUES (o_id, 8, 8);
  INSERT INTO public.outcomes (topic_id, order_index, code, description, curriculum_year, is_current)
  VALUES (t_id, 2, 'b', 'İmanın mahiyetini anlayabilmek için sorular sorar.', v_curr_year, true)
  RETURNING id INTO o_id;
  INSERT INTO public.outcome_weeks (outcome_id, start_week, end_week) VALUES (o_id, 8, 8);
  INSERT INTO public.outcomes (topic_id, order_index, code, description, curriculum_year, is_current)
  VALUES (t_id, 3, 'c', 'İmanın mahiyetiyle ilgili konuları inceler.', v_curr_year, true)
  RETURNING id INTO o_id;
  INSERT INTO public.outcome_weeks (outcome_id, start_week, end_week) VALUES (o_id, 9, 9);
  INSERT INTO public.outcomes (topic_id, order_index, code, description, curriculum_year, is_current)
  VALUES (t_id, 4, 'ç', 'İmanın mahiyeti hakkındaki incelemelerinden faydalanarak çıkarım yapar.', v_curr_year, true)
  RETURNING id INTO o_id;
  INSERT INTO public.outcome_weeks (outcome_id, start_week, end_week) VALUES (o_id, 9, 9);

  INSERT INTO public.topics (unit_id, order_no, title, slug, curriculum_code, is_active, order_status)
  VALUES (u_id, 2, 'İslam’da İman Esasları', 'islam-da-iman-esaslari', '9.2.2', true, 'approved')
  RETURNING id INTO t_id;
  INSERT INTO public.outcomes (topic_id, order_index, code, description, curriculum_year, is_current)
  VALUES (t_id, 1, 'a', 'Ayet ve hadislerden hareketle İslam’ın iman esaslarına ilişkin çözümleme yapar.', v_curr_year, true)
  RETURNING id INTO o_id;
  INSERT INTO public.outcome_weeks (outcome_id, start_week, end_week) VALUES (o_id, 10, 10);
  INSERT INTO public.outcomes (topic_id, order_index, code, description, curriculum_year, is_current)
  VALUES (t_id, 2, 'b', 'Ayet ve hadislerden hareketle iman esaslarını sınıflandırır.', v_curr_year, true)
  RETURNING id INTO o_id;
  INSERT INTO public.outcome_weeks (outcome_id, start_week, end_week) VALUES (o_id, 10, 10);
  INSERT INTO public.outcomes (topic_id, order_index, code, description, curriculum_year, is_current)
  VALUES (t_id, 3, 'c', 'Ayet ve hadislerden hareketle iman esaslarını açıklar.', v_curr_year, true)
  RETURNING id INTO o_id;
  INSERT INTO public.outcome_weeks (outcome_id, start_week, end_week) VALUES (o_id, 11, 11);

  INSERT INTO public.topics (unit_id, order_no, title, slug, curriculum_code, is_active, order_status)
  VALUES (u_id, 3, 'İmanın Bireye ve Topluma Kazandırdıkları', 'imanin-bireye-ve-topluma-kazandirdiklari', '9.2.3', true, 'approved')
  RETURNING id INTO t_id;
  INSERT INTO public.outcomes (topic_id, order_index, code, description, curriculum_year, is_current)
  VALUES (t_id, 1, 'a', 'İmanın bireye ve topluma kazandırdıklarıyla ilgili tefekkür sürecini gözden geçirir.', v_curr_year, true)
  RETURNING id INTO o_id;
  INSERT INTO public.outcome_weeks (outcome_id, start_week, end_week) VALUES (o_id, 12, 12);
  INSERT INTO public.outcomes (topic_id, order_index, code, description, curriculum_year, is_current)
  VALUES (t_id, 2, 'b', 'İmanın bireye ve topluma kazandırdıklarıyla ilgili çıkarımlar yapar.', v_curr_year, true)
  RETURNING id INTO o_id;
  INSERT INTO public.outcome_weeks (outcome_id, start_week, end_week) VALUES (o_id, 12, 12);
  INSERT INTO public.outcomes (topic_id, order_index, code, description, curriculum_year, is_current)
  VALUES (t_id, 3, 'c', 'İmanın bireye ve topluma kazandırdıklarıyla ilgili ulaştığı çıkarımları değerlendirir.', v_curr_year, true)
  RETURNING id INTO o_id;
  INSERT INTO public.outcome_weeks (outcome_id, start_week, end_week) VALUES (o_id, 13, 13);

  INSERT INTO public.topics (unit_id, order_no, title, slug, curriculum_code, is_active, order_status)
  VALUES (u_id, 4, 'Kur’an’dan Mesajlar', 'kur-an-dan-mesajlar', '9.2.4', true, 'approved')
  RETURNING id INTO t_id;
  INSERT INTO public.outcomes (topic_id, order_index, code, description, curriculum_year, is_current)
  VALUES (t_id, 1, 'a', 'Ayetin mealini bulur.', v_curr_year, true)
  RETURNING id INTO o_id;
  INSERT INTO public.outcome_weeks (outcome_id, start_week, end_week) VALUES (o_id, 14, 14);
  INSERT INTO public.outcomes (topic_id, order_index, code, description, curriculum_year, is_current)
  VALUES (t_id, 2, 'b', 'Ayette geçen konu ve kavramları belirler.', v_curr_year, true)
  RETURNING id INTO o_id;
  INSERT INTO public.outcome_weeks (outcome_id, start_week, end_week) VALUES (o_id, 14, 14);
  INSERT INTO public.outcomes (topic_id, order_index, code, description, curriculum_year, is_current)
  VALUES (t_id, 3, 'c', 'Ayette geçen konuları sınıflandırır.', v_curr_year, true)
  RETURNING id INTO o_id;
  INSERT INTO public.outcome_weeks (outcome_id, start_week, end_week) VALUES (o_id, 14, 14);
  INSERT INTO public.outcomes (topic_id, order_index, code, description, curriculum_year, is_current)
  VALUES (t_id, 4, 'ç', 'Ayetin içerdiği mesajlarla ilgili çıkarım yapar.', v_curr_year, true)
  RETURNING id INTO o_id;
  INSERT INTO public.outcome_weeks (outcome_id, start_week, end_week) VALUES (o_id, 15, 15);
  INSERT INTO public.outcomes (topic_id, order_index, code, description, curriculum_year, is_current)
  VALUES (t_id, 5, 'd', 'Ayette verilen mesajlarla ilgili çıkarımlarını kendi cümleleriyle ifade eder.', v_curr_year, true)
  RETURNING id INTO o_id;
  INSERT INTO public.outcome_weeks (outcome_id, start_week, end_week) VALUES (o_id, 15, 15);

  -- 3. Ünite: İslam’da İbadetler (9.3)
  INSERT INTO public.units (lesson_id, grade_id, order_no, title, slug, curriculum_code, start_week, end_week, key_concepts, is_active, description)
  VALUES (v_lesson_id, v_grade_id, 3, 'İslam’da İbadetler', 'islam-da-ibadetler', '9.3', 16, 23, ARRAY['ibadet', 'ihlas', 'ihsan', 'itidal', 'tefekkür', 'tesettür', 'tevazu', 'yardımlaşma'], true, 'İslam’da İbadetler ünitesi')
  RETURNING id INTO u_id;

  INSERT INTO public.topics (unit_id, order_no, title, slug, curriculum_code, is_active, order_status)
  VALUES (u_id, 1, 'İslam’da İbadetin Kapsamı', 'islam-da-ibadetin-kapsami', '9.3.1', true, 'approved')
  RETURNING id INTO t_id;
  INSERT INTO public.outcomes (topic_id, order_index, code, description, curriculum_year, is_current)
  VALUES (t_id, 1, 'a', 'İslam’da ibadet ve ibadetin temel ilkeleri hakkında bilgiye ulaşmak için kullanacağı kaynakları araştırır.', v_curr_year, true)
  RETURNING id INTO o_id;
  INSERT INTO public.outcome_weeks (outcome_id, start_week, end_week) VALUES (o_id, 16, 16);
  INSERT INTO public.outcomes (topic_id, order_index, code, description, curriculum_year, is_current)
  VALUES (t_id, 2, 'b', 'Kaynakları kullanarak İslam’da ibadet ve ibadetin temel ilkelerine dair bilgi toplar.', v_curr_year, true)
  RETURNING id INTO o_id;
  INSERT INTO public.outcome_weeks (outcome_id, start_week, end_week) VALUES (o_id, 16, 16);
  INSERT INTO public.outcomes (topic_id, order_index, code, description, curriculum_year, is_current)
  VALUES (t_id, 3, 'c', 'İslam’da ibadet ve ibadetin temel ilkeleri hakkında ulaştığı bilgileri temel kaynaklardan faydalanarak doğrular.', v_curr_year, true)
  RETURNING id INTO o_id;
  INSERT INTO public.outcome_weeks (outcome_id, start_week, end_week) VALUES (o_id, 17, 17);
  INSERT INTO public.outcomes (topic_id, order_index, code, description, curriculum_year, is_current)
  VALUES (t_id, 4, 'ç', 'İslam’da ibadet ve ibadetin temel ilkeleri hakkında ulaştığı bilgileri kaydeder.', v_curr_year, true)
  RETURNING id INTO o_id;
  INSERT INTO public.outcome_weeks (outcome_id, start_week, end_week) VALUES (o_id, 17, 17);

  INSERT INTO public.topics (unit_id, order_no, title, slug, curriculum_code, is_active, order_status)
  VALUES (u_id, 2, 'İslam’da Temel İbadetler', 'islam-da-temel-ibadetler', '9.3.2', true, 'approved')
  RETURNING id INTO t_id;
  INSERT INTO public.outcomes (topic_id, order_index, code, description, curriculum_year, is_current)
  VALUES (t_id, 1, 'a', 'İslam’da ibadetlerin sınıflandırılmasında kullanılan ölçütleri açıklar.', v_curr_year, true)
  RETURNING id INTO o_id;
  INSERT INTO public.outcome_weeks (outcome_id, start_week, end_week) VALUES (o_id, 19, 19);
  INSERT INTO public.outcomes (topic_id, order_index, code, description, curriculum_year, is_current)
  VALUES (t_id, 2, 'b', 'Sınıflandırma ölçütlerine göre İslam’da temel ibadetleri ayırt eder.', v_curr_year, true)
  RETURNING id INTO o_id;
  INSERT INTO public.outcome_weeks (outcome_id, start_week, end_week) VALUES (o_id, 19, 19);
  INSERT INTO public.outcomes (topic_id, order_index, code, description, curriculum_year, is_current)
  VALUES (t_id, 3, 'c', 'İslam’da temel ibadetleri tasnif eder.', v_curr_year, true)
  RETURNING id INTO o_id;
  INSERT INTO public.outcome_weeks (outcome_id, start_week, end_week) VALUES (o_id, 20, 20);
  INSERT INTO public.outcomes (topic_id, order_index, code, description, curriculum_year, is_current)
  VALUES (t_id, 4, 'ç', 'İslam’da temel ibadetlerin neler olduğunu isimlendirir.', v_curr_year, true)
  RETURNING id INTO o_id;
  INSERT INTO public.outcome_weeks (outcome_id, start_week, end_week) VALUES (o_id, 20, 20);

  INSERT INTO public.topics (unit_id, order_no, title, slug, curriculum_code, is_active, order_status)
  VALUES (u_id, 3, 'İnsan ve İbadet', 'insan-ve-ibadet', '9.3.3', true, 'approved')
  RETURNING id INTO t_id;
  INSERT INTO public.outcomes (topic_id, order_index, code, description, curriculum_year, is_current)
  VALUES (t_id, 1, 'a', 'İnsan ve ibadet ilişkisini inceler.', v_curr_year, true)
  RETURNING id INTO o_id;
  INSERT INTO public.outcome_weeks (outcome_id, start_week, end_week) VALUES (o_id, 21, 21);
  INSERT INTO public.outcomes (topic_id, order_index, code, description, curriculum_year, is_current)
  VALUES (t_id, 2, 'b', 'İnsan ve ibadet ilişkisini kendi hayatı için anlamlı hâle getirir.', v_curr_year, true)
  RETURNING id INTO o_id;
  INSERT INTO public.outcome_weeks (outcome_id, start_week, end_week) VALUES (o_id, 21, 21);
  INSERT INTO public.outcomes (topic_id, order_index, code, description, curriculum_year, is_current)
  VALUES (t_id, 3, 'c', 'İnsan ve ibadet ilişkisini doğru bir şekilde ifade eder.', v_curr_year, true)
  RETURNING id INTO o_id;
  INSERT INTO public.outcome_weeks (outcome_id, start_week, end_week) VALUES (o_id, 22, 22);

  INSERT INTO public.topics (unit_id, order_no, title, slug, curriculum_code, is_active, order_status)
  VALUES (u_id, 4, 'Kur’an’dan Mesajlar', 'kur-an-dan-mesajlar', '9.3.4', true, 'approved')
  RETURNING id INTO t_id;
  INSERT INTO public.outcomes (topic_id, order_index, code, description, curriculum_year, is_current)
  VALUES (t_id, 1, 'a', 'Ayetlerin meallerini bulur.', v_curr_year, true)
  RETURNING id INTO o_id;
  INSERT INTO public.outcome_weeks (outcome_id, start_week, end_week) VALUES (o_id, 23, 23);
  INSERT INTO public.outcomes (topic_id, order_index, code, description, curriculum_year, is_current)
  VALUES (t_id, 2, 'b', 'Ayetlerde geçen konu ve kavramları belirler.', v_curr_year, true)
  RETURNING id INTO o_id;
  INSERT INTO public.outcome_weeks (outcome_id, start_week, end_week) VALUES (o_id, 23, 23);
  INSERT INTO public.outcomes (topic_id, order_index, code, description, curriculum_year, is_current)
  VALUES (t_id, 3, 'c', 'Ayetleri içeriklerine göre sınıflandırır.', v_curr_year, true)
  RETURNING id INTO o_id;
  INSERT INTO public.outcome_weeks (outcome_id, start_week, end_week) VALUES (o_id, 23, 23);
  INSERT INTO public.outcomes (topic_id, order_index, code, description, curriculum_year, is_current)
  VALUES (t_id, 4, 'ç', 'Ayet mealleri doğrultusunda konuyla ilgili çıkarım yapar.', v_curr_year, true)
  RETURNING id INTO o_id;
  INSERT INTO public.outcome_weeks (outcome_id, start_week, end_week) VALUES (o_id, 23, 23);
  INSERT INTO public.outcomes (topic_id, order_index, code, description, curriculum_year, is_current)
  VALUES (t_id, 5, 'd', 'Ayetlerde verilen mesajlarla ilgili yaptığı çıkarımları kendi cümleleriyle ifade eder.', v_curr_year, true)
  RETURNING id INTO o_id;
  INSERT INTO public.outcome_weeks (outcome_id, start_week, end_week) VALUES (o_id, 23, 23);

  -- 4. Ünite: İslam’da Ahlak İlkeleri (9.4)
  INSERT INTO public.units (lesson_id, grade_id, order_no, title, slug, curriculum_code, start_week, end_week, key_concepts, is_active, description)
  VALUES (v_lesson_id, v_grade_id, 4, 'İslam’da Ahlak İlkeleri', 'islam-da-ahlak-ilkeleri', '9.4', 24, 29, ARRAY['adalet', 'ahilik', 'ahlak', 'şecaat', 'hikmet', 'iffet', 'vicdan', 'terbiye'], true, 'İslam’da Ahlak İlkeleri ünitesi')
  RETURNING id INTO u_id;

  INSERT INTO public.topics (unit_id, order_no, title, slug, curriculum_code, is_active, order_status)
  VALUES (u_id, 1, 'İslam’da Ahlakın Mahiyeti', 'islam-da-ahlakin-mahiyeti', '9.4.1', true, 'approved')
  RETURNING id INTO t_id;
  INSERT INTO public.outcomes (topic_id, order_index, code, description, curriculum_year, is_current)
  VALUES (t_id, 1, 'a', 'İslam’da ahlakın mahiyetine yönelik merak ettiği konuları belirler.', v_curr_year, true)
  RETURNING id INTO o_id;
  INSERT INTO public.outcome_weeks (outcome_id, start_week, end_week) VALUES (o_id, 24, 24);
  INSERT INTO public.outcomes (topic_id, order_index, code, description, curriculum_year, is_current)
  VALUES (t_id, 2, 'b', 'İslam’da ahlakın mahiyeti hakkında sorular sorar.', v_curr_year, true)
  RETURNING id INTO o_id;
  INSERT INTO public.outcome_weeks (outcome_id, start_week, end_week) VALUES (o_id, 24, 24);
  INSERT INTO public.outcomes (topic_id, order_index, code, description, curriculum_year, is_current)
  VALUES (t_id, 3, 'c', 'İslam’da ahlakın mahiyetiyle ilgili inceleme yapar.', v_curr_year, true)
  RETURNING id INTO o_id;
  INSERT INTO public.outcome_weeks (outcome_id, start_week, end_week) VALUES (o_id, 25, 25);
  INSERT INTO public.outcomes (topic_id, order_index, code, description, curriculum_year, is_current)
  VALUES (t_id, 4, 'ç', 'İslam’da ahlakın mahiyeti hakkında yapılan incelemelerden faydalanarak çıkarım yapar.', v_curr_year, true)
  RETURNING id INTO o_id;
  INSERT INTO public.outcome_weeks (outcome_id, start_week, end_week) VALUES (o_id, 25, 25);

  INSERT INTO public.topics (unit_id, order_no, title, slug, curriculum_code, is_active, order_status)
  VALUES (u_id, 2, 'Ahlakın Temel Unsurları', 'ahlakin-temel-unsurlari', '9.4.2', true, 'approved')
  RETURNING id INTO t_id;
  INSERT INTO public.outcomes (topic_id, order_index, code, description, curriculum_year, is_current)
  VALUES (t_id, 1, 'a', 'Ahlakın temel unsurlarının neler olduğunu ifade eder.', v_curr_year, true)
  RETURNING id INTO o_id;
  INSERT INTO public.outcome_weeks (outcome_id, start_week, end_week) VALUES (o_id, 26, 26);
  INSERT INTO public.outcomes (topic_id, order_index, code, description, curriculum_year, is_current)
  VALUES (t_id, 2, 'b', 'Ahlakın temel unsurları arasında ilişki kurar.', v_curr_year, true)
  RETURNING id INTO o_id;
  INSERT INTO public.outcome_weeks (outcome_id, start_week, end_week) VALUES (o_id, 26, 26);
  INSERT INTO public.outcomes (topic_id, order_index, code, description, curriculum_year, is_current)
  VALUES (t_id, 3, 'c', 'Bu unsurlar arasında özgün bir bakış açısı oluşturur.', v_curr_year, true)
  RETURNING id INTO o_id;
  INSERT INTO public.outcome_weeks (outcome_id, start_week, end_week) VALUES (o_id, 26, 26);

  INSERT INTO public.topics (unit_id, order_no, title, slug, curriculum_code, is_active, order_status)
  VALUES (u_id, 3, 'Ahlaki Tutum ve Davranışlar', 'ahlaki-tutum-ve-davranislar', '9.4.3', true, 'approved')
  RETURNING id INTO t_id;
  INSERT INTO public.outcomes (topic_id, order_index, code, description, curriculum_year, is_current)
  VALUES (t_id, 1, 'a', 'Ahlaki tutum ve davranışlarla ilgili tefekkür sürecini gözden geçirir.', v_curr_year, true)
  RETURNING id INTO o_id;
  INSERT INTO public.outcome_weeks (outcome_id, start_week, end_week) VALUES (o_id, 27, 27);
  INSERT INTO public.outcomes (topic_id, order_index, code, description, curriculum_year, is_current)
  VALUES (t_id, 2, 'b', 'Ahlaki tutum ve davranışlarla ilgili tefekkür sürecine dayalı çıkarımlar yapar.', v_curr_year, true)
  RETURNING id INTO o_id;
  INSERT INTO public.outcome_weeks (outcome_id, start_week, end_week) VALUES (o_id, 27, 27);
  INSERT INTO public.outcomes (topic_id, order_index, code, description, curriculum_year, is_current)
  VALUES (t_id, 3, 'c', 'Ahlaki tutum ve davranışlarla ilgili ulaştığı çıkarımları değerlendirir.', v_curr_year, true)
  RETURNING id INTO o_id;
  INSERT INTO public.outcome_weeks (outcome_id, start_week, end_week) VALUES (o_id, 28, 28);

  INSERT INTO public.topics (unit_id, order_no, title, slug, curriculum_code, is_active, order_status)
  VALUES (u_id, 4, 'Kur’an’dan Mesajlar', 'kur-an-dan-mesajlar', '9.4.4', true, 'approved')
  RETURNING id INTO t_id;
  INSERT INTO public.outcomes (topic_id, order_index, code, description, curriculum_year, is_current)
  VALUES (t_id, 1, 'a', 'Ayetlerin meallerini bulur.', v_curr_year, true)
  RETURNING id INTO o_id;
  INSERT INTO public.outcome_weeks (outcome_id, start_week, end_week) VALUES (o_id, 29, 29);
  INSERT INTO public.outcomes (topic_id, order_index, code, description, curriculum_year, is_current)
  VALUES (t_id, 2, 'b', 'Ayetlerde geçen konu ve kavramları belirler.', v_curr_year, true)
  RETURNING id INTO o_id;
  INSERT INTO public.outcome_weeks (outcome_id, start_week, end_week) VALUES (o_id, 29, 29);
  INSERT INTO public.outcomes (topic_id, order_index, code, description, curriculum_year, is_current)
  VALUES (t_id, 3, 'c', 'Ayetleri içeriklerine göre sınıflandırır.', v_curr_year, true)
  RETURNING id INTO o_id;
  INSERT INTO public.outcome_weeks (outcome_id, start_week, end_week) VALUES (o_id, 29, 29);
  INSERT INTO public.outcomes (topic_id, order_index, code, description, curriculum_year, is_current)
  VALUES (t_id, 4, 'ç', 'Ayet mealleri doğrultusunda konuyla ilgili çıkarım yapar.', v_curr_year, true)
  RETURNING id INTO o_id;
  INSERT INTO public.outcome_weeks (outcome_id, start_week, end_week) VALUES (o_id, 29, 29);
  INSERT INTO public.outcomes (topic_id, order_index, code, description, curriculum_year, is_current)
  VALUES (t_id, 5, 'd', 'Ayetlerde verilen mesajlarla ilgili yaptığı çıkarımları kendi cümleleriyle ifade eder.', v_curr_year, true)
  RETURNING id INTO o_id;
  INSERT INTO public.outcome_weeks (outcome_id, start_week, end_week) VALUES (o_id, 29, 29);

  -- 5. Ünite: Kur’an’a Göre Hz. Muhammed (9.5)
  INSERT INTO public.units (lesson_id, grade_id, order_no, title, slug, curriculum_code, start_week, end_week, key_concepts, is_active, description)
  VALUES (v_lesson_id, v_grade_id, 5, 'Kur’an’a Göre Hz. Muhammed', 'kur-an-a-gore-hz-muhammed', '9.5', 30, 35, ARRAY['Ehlibeyt', 'hadis', 'hatemülenbiya', 'nübüvvet', 'peygamber', 'sünnet', 'tebliğ', 'tebyin', 'temsil', 'teşri', 'üsveihasene'], true, 'Kur’an’a Göre Hz. Muhammed ünitesi')
  RETURNING id INTO u_id;

  INSERT INTO public.topics (unit_id, order_no, title, slug, curriculum_code, is_active, order_status)
  VALUES (u_id, 1, 'Hz. Muhammed’in Beşerî ve Peygamberlik Yönü', 'hz-muhammed-in-beseri-ve-peygamberlik-yonu', '9.5.1', true, 'approved')
  RETURNING id INTO t_id;
  INSERT INTO public.outcomes (topic_id, order_index, code, description, curriculum_year, is_current)
  VALUES (t_id, 1, 'a', 'Hz. Muhammed’in (sav) beşerî ve peygamberlik yönünü temel kaynaklardan yararlanarak inceler.', v_curr_year, true)
  RETURNING id INTO o_id;
  INSERT INTO public.outcome_weeks (outcome_id, start_week, end_week) VALUES (o_id, 30, 30);
  INSERT INTO public.outcomes (topic_id, order_index, code, description, curriculum_year, is_current)
  VALUES (t_id, 2, 'b', 'Hz. Muhammed’in (sav) özelliklerini beşerî ve peygamberlik yönü açısından sınıflandırır.', v_curr_year, true)
  RETURNING id INTO o_id;
  INSERT INTO public.outcome_weeks (outcome_id, start_week, end_week) VALUES (o_id, 30, 30);
  INSERT INTO public.outcomes (topic_id, order_index, code, description, curriculum_year, is_current)
  VALUES (t_id, 3, 'c', 'Hz. Muhammed’in (sav) beşerî ve peygamberlik yönünü öğrendiklerinden hareketle ifade eder.', v_curr_year, true)
  RETURNING id INTO o_id;
  INSERT INTO public.outcome_weeks (outcome_id, start_week, end_week) VALUES (o_id, 31, 31);

  INSERT INTO public.topics (unit_id, order_no, title, slug, curriculum_code, is_active, order_status)
  VALUES (u_id, 2, 'Hz. Muhammed’in Örnekliği', 'hz-muhammed-in-ornekligi', '9.5.2', true, 'approved')
  RETURNING id INTO t_id;
  INSERT INTO public.outcomes (topic_id, order_index, code, description, curriculum_year, is_current)
  VALUES (t_id, 1, 'a', 'Hz. Muhammed’in (sav) neden örnek alınması gerektiğiyle ilgili mantıksal ilişkiler kurar.', v_curr_year, true)
  RETURNING id INTO o_id;
  INSERT INTO public.outcome_weeks (outcome_id, start_week, end_week) VALUES (o_id, 32, 32);
  INSERT INTO public.outcomes (topic_id, order_index, code, description, curriculum_year, is_current)
  VALUES (t_id, 2, 'b', 'Hz. Muhammed’in (sav) neden örnek alınması gerektiğiyle ilgili kurduğu ilişkilerden yararlanarak uyumlu bir bütün oluşturur.', v_curr_year, true)
  RETURNING id INTO o_id;
  INSERT INTO public.outcome_weeks (outcome_id, start_week, end_week) VALUES (o_id, 32, 32);

  INSERT INTO public.topics (unit_id, order_no, title, slug, curriculum_code, is_active, order_status)
  VALUES (u_id, 3, 'Kültürümüzde Hz. Muhammed ve Ehlibeyt Sevgisi', 'kulturumuzde-hz-muhammed-ve-ehlibeyt-sevgisi', '9.5.3', true, 'approved')
  RETURNING id INTO t_id;
  INSERT INTO public.outcomes (topic_id, order_index, code, description, curriculum_year, is_current)
  VALUES (t_id, 1, 'a', 'Kültürümüzde Hz. Muhammed (sav) ve Ehlibeyt sevgisini inceler.', v_curr_year, true)
  RETURNING id INTO o_id;
  INSERT INTO public.outcome_weeks (outcome_id, start_week, end_week) VALUES (o_id, 33, 33);
  INSERT INTO public.outcomes (topic_id, order_index, code, description, curriculum_year, is_current)
  VALUES (t_id, 2, 'b', 'Kültürümüzde oluşan Hz. Muhammed (sav) ve Ehlibeyt sevgisini bağlamından koparmadan hayatı için anlamlı hâle getirir.', v_curr_year, true)
  RETURNING id INTO o_id;
  INSERT INTO public.outcome_weeks (outcome_id, start_week, end_week) VALUES (o_id, 33, 33);
  INSERT INTO public.outcomes (topic_id, order_index, code, description, curriculum_year, is_current)
  VALUES (t_id, 3, 'c', 'Kültürümüzde Hz. Muhammed (sav) ve Ehlibeyt sevgisini doğru bir şekilde ifade eder.', v_curr_year, true)
  RETURNING id INTO o_id;
  INSERT INTO public.outcome_weeks (outcome_id, start_week, end_week) VALUES (o_id, 34, 34);

  INSERT INTO public.topics (unit_id, order_no, title, slug, curriculum_code, is_active, order_status)
  VALUES (u_id, 4, 'Kur’an’dan Mesajlar', 'kur-an-dan-mesajlar', '9.5.4', true, 'approved')
  RETURNING id INTO t_id;
  INSERT INTO public.outcomes (topic_id, order_index, code, description, curriculum_year, is_current)
  VALUES (t_id, 1, 'a', 'Ayetlerin meallerini bulur.', v_curr_year, true)
  RETURNING id INTO o_id;
  INSERT INTO public.outcome_weeks (outcome_id, start_week, end_week) VALUES (o_id, 35, 35);
  INSERT INTO public.outcomes (topic_id, order_index, code, description, curriculum_year, is_current)
  VALUES (t_id, 2, 'b', 'Ayetlerde geçen konu ve kavramları belirler.', v_curr_year, true)
  RETURNING id INTO o_id;
  INSERT INTO public.outcome_weeks (outcome_id, start_week, end_week) VALUES (o_id, 35, 35);
  INSERT INTO public.outcomes (topic_id, order_index, code, description, curriculum_year, is_current)
  VALUES (t_id, 3, 'c', 'Ayetlerde geçen konuları içeriklerine göre sınıflandırır.', v_curr_year, true)
  RETURNING id INTO o_id;
  INSERT INTO public.outcome_weeks (outcome_id, start_week, end_week) VALUES (o_id, 35, 35);
  INSERT INTO public.outcomes (topic_id, order_index, code, description, curriculum_year, is_current)
  VALUES (t_id, 4, 'ç', 'Ayetlerin içerdiği mesajlarla ilgili çıkarım yapar.', v_curr_year, true)
  RETURNING id INTO o_id;
  INSERT INTO public.outcome_weeks (outcome_id, start_week, end_week) VALUES (o_id, 35, 35);
  INSERT INTO public.outcomes (topic_id, order_index, code, description, curriculum_year, is_current)
  VALUES (t_id, 5, 'd', 'Ayetlerde verilen mesajlarla ilgili çıkarımlarını kendi cümleleriyle ifade eder.', v_curr_year, true)
  RETURNING id INTO o_id;
  INSERT INTO public.outcome_weeks (outcome_id, start_week, end_week) VALUES (o_id, 35, 35);

END $$;

-- ════════════════════════════════════════════════════════════════════════════
-- 10. SINIF DİN KÜLTÜRÜ VE AHLAK BİLGİSİ
-- ════════════════════════════════════════════════════════════════════════════
DO $$
DECLARE
  v_lesson_id constant bigint := 6;
  v_grade_id  constant bigint := 10;
  v_curr_year constant text   := '2026-2027';
  u_id bigint;
  t_id bigint;
  o_id bigint;
BEGIN
  IF EXISTS (SELECT 1 FROM public.units WHERE lesson_id = v_lesson_id AND grade_id = v_grade_id) THEN
    RAISE NOTICE '10. Sınıf Din Kültürü ve Ahlak Bilgisi üniteleri zaten mevcut, işlem atlandı.';
    RETURN;
  END IF;

  INSERT INTO public.lesson_grades (lesson_id, grade_id, is_active, weekly_hours)
  VALUES (v_lesson_id, v_grade_id, true, 2)
  ON CONFLICT (lesson_id, grade_id) DO UPDATE
    SET is_active = true, weekly_hours = COALESCE(public.lesson_grades.weekly_hours, 2);

  -- 1. Ünite: İslam’da Varlık ve Bilgi (10.1)
  INSERT INTO public.units (lesson_id, grade_id, order_no, title, slug, curriculum_code, start_week, end_week, key_concepts, is_active, description)
  VALUES (v_lesson_id, v_grade_id, 1, 'İslam’da Varlık ve Bilgi', 'islam-da-varlik-ve-bilgi', '10.1', 1, 7, ARRAY['akıl', 'bilgi', 'gayb', 'mütevatir', 'sadık haber', 'şehadet', 'varlık'], true, 'İslam’da Varlık ve Bilgi ünitesi')
  RETURNING id INTO u_id;

  INSERT INTO public.topics (unit_id, order_no, title, slug, curriculum_code, is_active, order_status)
  VALUES (u_id, 1, 'İslam’da Bilgi ve Bilginin Kaynakları', 'islam-da-bilgi-ve-bilginin-kaynaklari', '10.1.1', true, 'approved')
  RETURNING id INTO t_id;
  INSERT INTO public.outcomes (topic_id, order_index, code, description, curriculum_year, is_current)
  VALUES (t_id, 1, 'a', 'İslam düşüncesinde bilginin yerini ve kaynaklarını inceler.', v_curr_year, true)
  RETURNING id INTO o_id;
  INSERT INTO public.outcome_weeks (outcome_id, start_week, end_week) VALUES (o_id, 1, 1);
  INSERT INTO public.outcomes (topic_id, order_index, code, description, curriculum_year, is_current)
  VALUES (t_id, 2, 'b', 'İslam düşüncesinde bilginin yeri ve kaynakları arasındaki ilişkiyi belirler.', v_curr_year, true)
  RETURNING id INTO o_id;
  INSERT INTO public.outcome_weeks (outcome_id, start_week, end_week) VALUES (o_id, 2, 2);

  INSERT INTO public.topics (unit_id, order_no, title, slug, curriculum_code, is_active, order_status)
  VALUES (u_id, 2, 'Allah-Âlem İlişkisi', 'allah-alem-iliskisi', '10.1.2', true, 'approved')
  RETURNING id INTO t_id;
  INSERT INTO public.outcomes (topic_id, order_index, code, description, curriculum_year, is_current)
  VALUES (t_id, 1, 'a', 'Allah-âlem ilişkisiyle ilgili merak ettiklerini belirler.', v_curr_year, true)
  RETURNING id INTO o_id;
  INSERT INTO public.outcome_weeks (outcome_id, start_week, end_week) VALUES (o_id, 3, 3);
  INSERT INTO public.outcomes (topic_id, order_index, code, description, curriculum_year, is_current)
  VALUES (t_id, 2, 'b', 'Allah-âlem ilişkisiyle ilgili merak ettiklerine dair sorular sorar.', v_curr_year, true)
  RETURNING id INTO o_id;
  INSERT INTO public.outcome_weeks (outcome_id, start_week, end_week) VALUES (o_id, 3, 3);
  INSERT INTO public.outcomes (topic_id, order_index, code, description, curriculum_year, is_current)
  VALUES (t_id, 3, 'c', 'Allah-âlem ilişkisiyle ilgili kavramları inceler.', v_curr_year, true)
  RETURNING id INTO o_id;
  INSERT INTO public.outcome_weeks (outcome_id, start_week, end_week) VALUES (o_id, 4, 4);
  INSERT INTO public.outcomes (topic_id, order_index, code, description, curriculum_year, is_current)
  VALUES (t_id, 4, 'ç', 'Allah-âlem ilişkisi hakkında inceleme sonuçlarından hareketle çıkarım yapar.', v_curr_year, true)
  RETURNING id INTO o_id;
  INSERT INTO public.outcome_weeks (outcome_id, start_week, end_week) VALUES (o_id, 5, 5);

  INSERT INTO public.topics (unit_id, order_no, title, slug, curriculum_code, is_active, order_status)
  VALUES (u_id, 3, 'Kur’an’dan Mesajlar', 'kur-an-dan-mesajlar', '10.1.3', true, 'approved')
  RETURNING id INTO t_id;
  INSERT INTO public.outcomes (topic_id, order_index, code, description, curriculum_year, is_current)
  VALUES (t_id, 1, 'a', 'Ayetlerin meallerini bulur.', v_curr_year, true)
  RETURNING id INTO o_id;
  INSERT INTO public.outcome_weeks (outcome_id, start_week, end_week) VALUES (o_id, 6, 6);
  INSERT INTO public.outcomes (topic_id, order_index, code, description, curriculum_year, is_current)
  VALUES (t_id, 2, 'b', 'Ayetlerde geçen konu ve kavramları belirler.', v_curr_year, true)
  RETURNING id INTO o_id;
  INSERT INTO public.outcome_weeks (outcome_id, start_week, end_week) VALUES (o_id, 6, 6);
  INSERT INTO public.outcomes (topic_id, order_index, code, description, curriculum_year, is_current)
  VALUES (t_id, 3, 'c', 'Ayetleri içeriklerine göre sınıflandırır.', v_curr_year, true)
  RETURNING id INTO o_id;
  INSERT INTO public.outcome_weeks (outcome_id, start_week, end_week) VALUES (o_id, 6, 6);
  INSERT INTO public.outcomes (topic_id, order_index, code, description, curriculum_year, is_current)
  VALUES (t_id, 4, 'ç', 'Ayetlerin içerdiği mesajlarla ilgili çıkarım yapar.', v_curr_year, true)
  RETURNING id INTO o_id;
  INSERT INTO public.outcome_weeks (outcome_id, start_week, end_week) VALUES (o_id, 7, 7);
  INSERT INTO public.outcomes (topic_id, order_index, code, description, curriculum_year, is_current)
  VALUES (t_id, 5, 'd', 'Ayetlerde verilen mesajlarla ilgili çıkarımlarını kendi cümleleriyle ifade eder.', v_curr_year, true)
  RETURNING id INTO o_id;
  INSERT INTO public.outcome_weeks (outcome_id, start_week, end_week) VALUES (o_id, 7, 7);

  -- 2. Ünite: Allah’ı Tanımak (10.2)
  INSERT INTO public.units (lesson_id, grade_id, order_no, title, slug, curriculum_code, start_week, end_week, key_concepts, is_active, description)
  VALUES (v_lesson_id, v_grade_id, 2, 'Allah’ı Tanımak', 'allah-i-tanimak', '10.2', 8, 15, ARRAY['delil', 'evren', 'gaye', 'marifetullah', 'nizam', 'teleoloji'], true, 'Allah’ı Tanımak ünitesi')
  RETURNING id INTO u_id;

  INSERT INTO public.topics (unit_id, order_no, title, slug, curriculum_code, is_active, order_status)
  VALUES (u_id, 1, 'Allah’ın Varlığının Delilleri', 'allah-in-varliginin-delilleri', '10.2.1', true, 'approved')
  RETURNING id INTO t_id;
  INSERT INTO public.outcomes (topic_id, order_index, code, description, curriculum_year, is_current)
  VALUES (t_id, 1, 'a', 'Allah’ın (cc) varlığının delilleriyle ilgili merak ettiklerini belirler.', v_curr_year, true)
  RETURNING id INTO o_id;
  INSERT INTO public.outcome_weeks (outcome_id, start_week, end_week) VALUES (o_id, 8, 8);
  INSERT INTO public.outcomes (topic_id, order_index, code, description, curriculum_year, is_current)
  VALUES (t_id, 2, 'b', 'Allah’ın (cc) varlığının delilleriyle ilgili sorular sorar.', v_curr_year, true)
  RETURNING id INTO o_id;
  INSERT INTO public.outcome_weeks (outcome_id, start_week, end_week) VALUES (o_id, 8, 8);
  INSERT INTO public.outcomes (topic_id, order_index, code, description, curriculum_year, is_current)
  VALUES (t_id, 3, 'c', 'Allah’ın (cc) varlığının delillerini inceler.', v_curr_year, true)
  RETURNING id INTO o_id;
  INSERT INTO public.outcome_weeks (outcome_id, start_week, end_week) VALUES (o_id, 9, 9);
  INSERT INTO public.outcomes (topic_id, order_index, code, description, curriculum_year, is_current)
  VALUES (t_id, 4, 'ç', 'Allah’ın (cc) varlığının delilleriyle ilgili inceleme sonuçları hakkında çıkarım yapar.', v_curr_year, true)
  RETURNING id INTO o_id;
  INSERT INTO public.outcome_weeks (outcome_id, start_week, end_week) VALUES (o_id, 9, 9);

  INSERT INTO public.topics (unit_id, order_no, title, slug, curriculum_code, is_active, order_status)
  VALUES (u_id, 2, 'Allah’ı İsim ve Sıfatlarıyla Tanımak', 'allah-i-isim-ve-sifatlariyla-tanimak', '10.2.2', true, 'approved')
  RETURNING id INTO t_id;
  INSERT INTO public.outcomes (topic_id, order_index, code, description, curriculum_year, is_current)
  VALUES (t_id, 1, 'a', 'Ayet ve hadislerde yer alan Allah’ın (cc) isim ve sıfatlarını fark eder.', v_curr_year, true)
  RETURNING id INTO o_id;
  INSERT INTO public.outcome_weeks (outcome_id, start_week, end_week) VALUES (o_id, 10, 10);
  INSERT INTO public.outcomes (topic_id, order_index, code, description, curriculum_year, is_current)
  VALUES (t_id, 2, 'b', 'Allah’ın (cc) isimleri ve sıfatları arasında ilişki kurar.', v_curr_year, true)
  RETURNING id INTO o_id;
  INSERT INTO public.outcome_weeks (outcome_id, start_week, end_week) VALUES (o_id, 11, 11);
  INSERT INTO public.outcomes (topic_id, order_index, code, description, curriculum_year, is_current)
  VALUES (t_id, 3, 'c', 'Allah’ın (cc) isimleri ve sıfatlarının benzerliklerini ve farklılıklarını açıklar.', v_curr_year, true)
  RETURNING id INTO o_id;
  INSERT INTO public.outcome_weeks (outcome_id, start_week, end_week) VALUES (o_id, 12, 12);
  INSERT INTO public.outcomes (topic_id, order_index, code, description, curriculum_year, is_current)
  VALUES (t_id, 4, 'ç', 'Allah’ın (cc) isim ve sıfatlarına sözlü ve yazılı iletişimde bağlamına uygun olarak yer verir.', v_curr_year, true)
  RETURNING id INTO o_id;
  INSERT INTO public.outcome_weeks (outcome_id, start_week, end_week) VALUES (o_id, 13, 13);

  INSERT INTO public.topics (unit_id, order_no, title, slug, curriculum_code, is_active, order_status)
  VALUES (u_id, 3, 'Kur’an’dan Mesajlar', 'kur-an-dan-mesajlar', '10.2.3', true, 'approved')
  RETURNING id INTO t_id;
  INSERT INTO public.outcomes (topic_id, order_index, code, description, curriculum_year, is_current)
  VALUES (t_id, 1, 'a', 'Ayetlerin mealini bulur.', v_curr_year, true)
  RETURNING id INTO o_id;
  INSERT INTO public.outcome_weeks (outcome_id, start_week, end_week) VALUES (o_id, 14, 14);
  INSERT INTO public.outcomes (topic_id, order_index, code, description, curriculum_year, is_current)
  VALUES (t_id, 2, 'b', 'Ayetlerde geçen konu ve kavramları belirler.', v_curr_year, true)
  RETURNING id INTO o_id;
  INSERT INTO public.outcome_weeks (outcome_id, start_week, end_week) VALUES (o_id, 14, 14);
  INSERT INTO public.outcomes (topic_id, order_index, code, description, curriculum_year, is_current)
  VALUES (t_id, 3, 'c', 'Ayetleri içeriklerine göre sınıflandırır.', v_curr_year, true)
  RETURNING id INTO o_id;
  INSERT INTO public.outcome_weeks (outcome_id, start_week, end_week) VALUES (o_id, 14, 14);
  INSERT INTO public.outcomes (topic_id, order_index, code, description, curriculum_year, is_current)
  VALUES (t_id, 4, 'ç', 'Ayetlerin içerdiği mesajlarla ilgili çıkarım yapar.', v_curr_year, true)
  RETURNING id INTO o_id;
  INSERT INTO public.outcome_weeks (outcome_id, start_week, end_week) VALUES (o_id, 15, 15);
  INSERT INTO public.outcomes (topic_id, order_index, code, description, curriculum_year, is_current)
  VALUES (t_id, 5, 'd', 'Ayetlerde verilen mesajlarla ilgili çıkarımlarını kendi cümleleriyle ifade eder.', v_curr_year, true)
  RETURNING id INTO o_id;
  INSERT INTO public.outcome_weeks (outcome_id, start_week, end_week) VALUES (o_id, 15, 15);

  -- 3. Ünite: İslam’ın Evrensel Mesajları (10.3)
  INSERT INTO public.units (lesson_id, grade_id, order_no, title, slug, curriculum_code, start_week, end_week, key_concepts, is_active, description)
  VALUES (v_lesson_id, v_grade_id, 3, 'İslam’ın Evrensel Mesajları', 'islam-in-evrensel-mesajlari', '10.3', 16, 23, ARRAY['cihat', 'emanet', 'emniyet', 'güven', 'hak', 'hukuk', 'liyakat'], true, 'İslam’ın Evrensel Mesajları ünitesi')
  RETURNING id INTO u_id;

  INSERT INTO public.topics (unit_id, order_no, title, slug, curriculum_code, is_active, order_status)
  VALUES (u_id, 1, 'İslam’ın Tevhit İlkesi', 'islam-in-tevhit-ilkesi', '10.3.1', true, 'approved')
  RETURNING id INTO t_id;
  INSERT INTO public.outcomes (topic_id, order_index, code, description, curriculum_year, is_current)
  VALUES (t_id, 1, 'a', 'İslam’da tevhit ilkesi hakkında bilgiye ulaşmak için kullanacağı kaynakları araştırır.', v_curr_year, true)
  RETURNING id INTO o_id;
  INSERT INTO public.outcome_weeks (outcome_id, start_week, end_week) VALUES (o_id, 16, 16);
  INSERT INTO public.outcomes (topic_id, order_index, code, description, curriculum_year, is_current)
  VALUES (t_id, 2, 'b', 'Belirlediği kaynaklardan İslam’da tevhit ilkesi hakkında bilgileri bulur.', v_curr_year, true)
  RETURNING id INTO o_id;
  INSERT INTO public.outcome_weeks (outcome_id, start_week, end_week) VALUES (o_id, 16, 16);
  INSERT INTO public.outcomes (topic_id, order_index, code, description, curriculum_year, is_current)
  VALUES (t_id, 3, 'c', 'İslam’da tevhit ilkesi hakkında elde ettiği bilgileri ayet ve hadisler ışığında doğrular.', v_curr_year, true)
  RETURNING id INTO o_id;
  INSERT INTO public.outcome_weeks (outcome_id, start_week, end_week) VALUES (o_id, 17, 17);
  INSERT INTO public.outcomes (topic_id, order_index, code, description, curriculum_year, is_current)
  VALUES (t_id, 4, 'ç', 'İslam’da tevhit ilkesi hakkında elde ettiği bilgileri kaydeder.', v_curr_year, true)
  RETURNING id INTO o_id;
  INSERT INTO public.outcome_weeks (outcome_id, start_week, end_week) VALUES (o_id, 17, 17);

  INSERT INTO public.topics (unit_id, order_no, title, slug, curriculum_code, is_active, order_status)
  VALUES (u_id, 2, 'İslam’da Adalet ve Eşitlik', 'islam-da-adalet-ve-esitlik', '10.3.2', true, 'approved')
  RETURNING id INTO t_id;
  INSERT INTO public.outcomes (topic_id, order_index, code, description, curriculum_year, is_current)
  VALUES (t_id, 1, 'a', 'İslam’da adalet ve eşitlik kavramlarının önemini fark eder.', v_curr_year, true)
  RETURNING id INTO o_id;
  INSERT INTO public.outcome_weeks (outcome_id, start_week, end_week) VALUES (o_id, 19, 19);
  INSERT INTO public.outcomes (topic_id, order_index, code, description, curriculum_year, is_current)
  VALUES (t_id, 2, 'b', 'İslam’da adalet ve eşitlik kavramları arasında ilişki kurar.', v_curr_year, true)
  RETURNING id INTO o_id;
  INSERT INTO public.outcome_weeks (outcome_id, start_week, end_week) VALUES (o_id, 19, 19);
  INSERT INTO public.outcomes (topic_id, order_index, code, description, curriculum_year, is_current)
  VALUES (t_id, 3, 'c', 'İslam’da adalet ve eşitlik kavramlarının benzerliklerini ve farklılıklarını açıklar.', v_curr_year, true)
  RETURNING id INTO o_id;
  INSERT INTO public.outcome_weeks (outcome_id, start_week, end_week) VALUES (o_id, 20, 20);
  INSERT INTO public.outcomes (topic_id, order_index, code, description, curriculum_year, is_current)
  VALUES (t_id, 4, 'ç', 'İslam’da adalet ve eşitlik kavramlarına sözlü ve yazılı iletişimde bağlamına uygun olarak yer verir.', v_curr_year, true)
  RETURNING id INTO o_id;
  INSERT INTO public.outcome_weeks (outcome_id, start_week, end_week) VALUES (o_id, 20, 20);

  INSERT INTO public.topics (unit_id, order_no, title, slug, curriculum_code, is_active, order_status)
  VALUES (u_id, 3, 'İslam ve Barış', 'islam-ve-baris', '10.3.3', true, 'approved')
  RETURNING id INTO t_id;
  INSERT INTO public.outcomes (topic_id, order_index, code, description, curriculum_year, is_current)
  VALUES (t_id, 1, 'a', 'İslam ve barış ilişkisini inceler.', v_curr_year, true)
  RETURNING id INTO o_id;
  INSERT INTO public.outcome_weeks (outcome_id, start_week, end_week) VALUES (o_id, 21, 21);
  INSERT INTO public.outcomes (topic_id, order_index, code, description, curriculum_year, is_current)
  VALUES (t_id, 2, 'b', 'İslam ve barış ilişkisini bağlamı içerisinde kendisi için anlamlı hâle getirir.', v_curr_year, true)
  RETURNING id INTO o_id;
  INSERT INTO public.outcome_weeks (outcome_id, start_week, end_week) VALUES (o_id, 21, 21);
  INSERT INTO public.outcomes (topic_id, order_index, code, description, curriculum_year, is_current)
  VALUES (t_id, 3, 'c', 'İslam ve barış ilişkisini nesnel ve doğru bir şekilde ifade eder.', v_curr_year, true)
  RETURNING id INTO o_id;
  INSERT INTO public.outcome_weeks (outcome_id, start_week, end_week) VALUES (o_id, 22, 22);

  INSERT INTO public.topics (unit_id, order_no, title, slug, curriculum_code, is_active, order_status)
  VALUES (u_id, 4, 'Kur’an’dan Mesajlar', 'kur-an-dan-mesajlar', '10.3.4', true, 'approved')
  RETURNING id INTO t_id;
  INSERT INTO public.outcomes (topic_id, order_index, code, description, curriculum_year, is_current)
  VALUES (t_id, 1, 'a', 'Ayetlerin meallerini bulur.', v_curr_year, true)
  RETURNING id INTO o_id;
  INSERT INTO public.outcome_weeks (outcome_id, start_week, end_week) VALUES (o_id, 23, 23);
  INSERT INTO public.outcomes (topic_id, order_index, code, description, curriculum_year, is_current)
  VALUES (t_id, 2, 'b', 'Ayetlerde geçen konu ve kavramları belirler.', v_curr_year, true)
  RETURNING id INTO o_id;
  INSERT INTO public.outcome_weeks (outcome_id, start_week, end_week) VALUES (o_id, 23, 23);
  INSERT INTO public.outcomes (topic_id, order_index, code, description, curriculum_year, is_current)
  VALUES (t_id, 3, 'c', 'Ayetleri içeriklerine göre sınıflandırır.', v_curr_year, true)
  RETURNING id INTO o_id;
  INSERT INTO public.outcome_weeks (outcome_id, start_week, end_week) VALUES (o_id, 23, 23);
  INSERT INTO public.outcomes (topic_id, order_index, code, description, curriculum_year, is_current)
  VALUES (t_id, 4, 'ç', 'Ayetlerin içerdiği mesajlarla ilgili çıkarım yapar.', v_curr_year, true)
  RETURNING id INTO o_id;
  INSERT INTO public.outcome_weeks (outcome_id, start_week, end_week) VALUES (o_id, 23, 23);
  INSERT INTO public.outcomes (topic_id, order_index, code, description, curriculum_year, is_current)
  VALUES (t_id, 5, 'd', 'Ayetlerde verilen mesajlarla ilgili yaptığı çıkarımları kendi cümleleriyle ifade eder.', v_curr_year, true)
  RETURNING id INTO o_id;
  INSERT INTO public.outcome_weeks (outcome_id, start_week, end_week) VALUES (o_id, 23, 23);

  -- 4. Ünite: Din, Çevre ve Teknoloji (10.4)
  INSERT INTO public.units (lesson_id, grade_id, order_no, title, slug, curriculum_code, start_week, end_week, key_concepts, is_active, description)
  VALUES (v_lesson_id, v_grade_id, 4, 'Din, Çevre ve Teknoloji', 'din-cevre-ve-teknoloji', '10.4', 24, 29, ARRAY['çevre', 'teknoloji'], true, 'Din, Çevre ve Teknoloji ünitesi')
  RETURNING id INTO u_id;

  INSERT INTO public.topics (unit_id, order_no, title, slug, curriculum_code, is_active, order_status)
  VALUES (u_id, 1, 'İnsan, Çevre ve Ahlak', 'insan-cevre-ve-ahlak', '10.4.1', true, 'approved')
  RETURNING id INTO t_id;
  INSERT INTO public.outcomes (topic_id, order_index, code, description, curriculum_year, is_current)
  VALUES (t_id, 1, 'a', 'İnsan, çevre ve ahlak arasındaki ilişkiyi inceler.', v_curr_year, true)
  RETURNING id INTO o_id;
  INSERT INTO public.outcome_weeks (outcome_id, start_week, end_week) VALUES (o_id, 24, 24);
  INSERT INTO public.outcomes (topic_id, order_index, code, description, curriculum_year, is_current)
  VALUES (t_id, 2, 'b', 'Çevreye karşı ahlaki sorumluluklarını bağlamından koparmadan kendi yaşantısı için anlamlı hâle getirir.', v_curr_year, true)
  RETURNING id INTO o_id;
  INSERT INTO public.outcome_weeks (outcome_id, start_week, end_week) VALUES (o_id, 24, 24);
  INSERT INTO public.outcomes (topic_id, order_index, code, description, curriculum_year, is_current)
  VALUES (t_id, 3, 'c', 'İnsan ve çevre arasındaki ilişkiyi nesnel bir biçimde ifade eder.', v_curr_year, true)
  RETURNING id INTO o_id;
  INSERT INTO public.outcome_weeks (outcome_id, start_week, end_week) VALUES (o_id, 25, 25);

  INSERT INTO public.topics (unit_id, order_no, title, slug, curriculum_code, is_active, order_status)
  VALUES (u_id, 2, 'Teknoloji ve Ahlak', 'teknoloji-ve-ahlak', '10.4.2', true, 'approved')
  RETURNING id INTO t_id;
  INSERT INTO public.outcomes (topic_id, order_index, code, description, curriculum_year, is_current)
  VALUES (t_id, 1, 'a', 'Teknoloji ve ahlakla ilgili unsurları araştırır.', v_curr_year, true)
  RETURNING id INTO o_id;
  INSERT INTO public.outcome_weeks (outcome_id, start_week, end_week) VALUES (o_id, 26, 26);
  INSERT INTO public.outcomes (topic_id, order_index, code, description, curriculum_year, is_current)
  VALUES (t_id, 2, 'b', 'Teknoloji ve ahlakla ilgili unsurlar arasındaki ilişkileri belirler.', v_curr_year, true)
  RETURNING id INTO o_id;
  INSERT INTO public.outcome_weeks (outcome_id, start_week, end_week) VALUES (o_id, 26, 26);

  INSERT INTO public.topics (unit_id, order_no, title, slug, curriculum_code, is_active, order_status)
  VALUES (u_id, 3, 'Çevre ve Teknoloji', 'cevre-ve-teknoloji', '10.4.3', true, 'approved')
  RETURNING id INTO t_id;
  INSERT INTO public.outcomes (topic_id, order_index, code, description, curriculum_year, is_current)
  VALUES (t_id, 1, 'a', 'Çevre ve teknoloji ilişkisi ile ilgili çözümleme yapar.', v_curr_year, true)
  RETURNING id INTO o_id;
  INSERT INTO public.outcome_weeks (outcome_id, start_week, end_week) VALUES (o_id, 27, 27);
  INSERT INTO public.outcomes (topic_id, order_index, code, description, curriculum_year, is_current)
  VALUES (t_id, 2, 'b', 'Çevre ve teknoloji arasındaki ilişkileri sınıflandırır.', v_curr_year, true)
  RETURNING id INTO o_id;
  INSERT INTO public.outcome_weeks (outcome_id, start_week, end_week) VALUES (o_id, 27, 27);
  INSERT INTO public.outcomes (topic_id, order_index, code, description, curriculum_year, is_current)
  VALUES (t_id, 3, 'c', 'Çevre ve teknoloji ilişkisini açıklar.', v_curr_year, true)
  RETURNING id INTO o_id;
  INSERT INTO public.outcome_weeks (outcome_id, start_week, end_week) VALUES (o_id, 28, 28);

  INSERT INTO public.topics (unit_id, order_no, title, slug, curriculum_code, is_active, order_status)
  VALUES (u_id, 4, 'Kur’an’dan Mesajlar', 'kur-an-dan-mesajlar', '10.4.4', true, 'approved')
  RETURNING id INTO t_id;
  INSERT INTO public.outcomes (topic_id, order_index, code, description, curriculum_year, is_current)
  VALUES (t_id, 1, 'a', 'Ayetin mealini bulur.', v_curr_year, true)
  RETURNING id INTO o_id;
  INSERT INTO public.outcome_weeks (outcome_id, start_week, end_week) VALUES (o_id, 29, 29);
  INSERT INTO public.outcomes (topic_id, order_index, code, description, curriculum_year, is_current)
  VALUES (t_id, 2, 'b', 'Ayette geçen konu ve kavramları belirler.', v_curr_year, true)
  RETURNING id INTO o_id;
  INSERT INTO public.outcome_weeks (outcome_id, start_week, end_week) VALUES (o_id, 29, 29);
  INSERT INTO public.outcomes (topic_id, order_index, code, description, curriculum_year, is_current)
  VALUES (t_id, 3, 'c', 'Ayette geçen konuları sınıflandırır.', v_curr_year, true)
  RETURNING id INTO o_id;
  INSERT INTO public.outcome_weeks (outcome_id, start_week, end_week) VALUES (o_id, 29, 29);
  INSERT INTO public.outcomes (topic_id, order_index, code, description, curriculum_year, is_current)
  VALUES (t_id, 4, 'ç', 'Ayetin içerdiği mesajlarla ilgili çıkarım yapar.', v_curr_year, true)
  RETURNING id INTO o_id;
  INSERT INTO public.outcome_weeks (outcome_id, start_week, end_week) VALUES (o_id, 29, 29);
  INSERT INTO public.outcomes (topic_id, order_index, code, description, curriculum_year, is_current)
  VALUES (t_id, 5, 'd', 'Ayette verilen mesajlarla ilgili çıkarımlarını kendi cümleleriyle ifade eder.', v_curr_year, true)
  RETURNING id INTO o_id;
  INSERT INTO public.outcome_weeks (outcome_id, start_week, end_week) VALUES (o_id, 29, 29);

  -- 5. Ünite: İslam Düşüncesinde İtikadi-Siyasi ve Fıkhi Yorumlar (10.5)
  INSERT INTO public.units (lesson_id, grade_id, order_no, title, slug, curriculum_code, start_week, end_week, key_concepts, is_active, description)
  VALUES (v_lesson_id, v_grade_id, 5, 'İslam Düşüncesinde İtikadi-Siyasi ve Fıkhi Yorumlar', 'islam-dusuncesinde-itikadi-siyasi-ve-fikhi-yorumlar', '10.5', 30, 35, ARRAY['Ehlisünnet', 'fıkıh', 'itikat', 'mezhep', 'tevil'], true, 'İslam Düşüncesinde İtikadi-Siyasi ve Fıkhi Yorumlar ünitesi')
  RETURNING id INTO u_id;

  INSERT INTO public.topics (unit_id, order_no, title, slug, curriculum_code, is_active, order_status)
  VALUES (u_id, 1, 'Dinî Yorum Farklılıklarının Sebepleri', 'dini-yorum-farkliliklarinin-sebepleri', '10.5.1', true, 'approved')
  RETURNING id INTO t_id;
  INSERT INTO public.outcomes (topic_id, order_index, code, description, curriculum_year, is_current)
  VALUES (t_id, 1, 'a', 'Dinî yorum farklılıklarının ortaya çıkış sebeplerinin neler olduğunu belirler.', v_curr_year, true)
  RETURNING id INTO o_id;
  INSERT INTO public.outcome_weeks (outcome_id, start_week, end_week) VALUES (o_id, 30, 30);
  INSERT INTO public.outcomes (topic_id, order_index, code, description, curriculum_year, is_current)
  VALUES (t_id, 2, 'b', 'Dinî yorum farklılıklarının ortaya çıkış sebepleri arasında ilişki kurar.', v_curr_year, true)
  RETURNING id INTO o_id;
  INSERT INTO public.outcome_weeks (outcome_id, start_week, end_week) VALUES (o_id, 30, 30);
  INSERT INTO public.outcomes (topic_id, order_index, code, description, curriculum_year, is_current)
  VALUES (t_id, 3, 'c', 'Dinî yorum farklılıklarının ortaya çıkış sebepleriyle ilgili bütünsel bakış açısına ulaşır.', v_curr_year, true)
  RETURNING id INTO o_id;
  INSERT INTO public.outcome_weeks (outcome_id, start_week, end_week) VALUES (o_id, 31, 31);

  INSERT INTO public.topics (unit_id, order_no, title, slug, curriculum_code, is_active, order_status)
  VALUES (u_id, 2, 'İslam Düşüncesinde İtikadi-Siyasi ve Fıkhi Yorumlar', 'islam-dusuncesinde-itikadi-siyasi-ve-fikhi-yorumlar', '10.5.2', true, 'approved')
  RETURNING id INTO t_id;
  INSERT INTO public.outcomes (topic_id, order_index, code, description, curriculum_year, is_current)
  VALUES (t_id, 1, 'a', 'İslam düşüncesindeki itikadi-siyasi ve fıkhi yorumları tespit eder.', v_curr_year, true)
  RETURNING id INTO o_id;
  INSERT INTO public.outcome_weeks (outcome_id, start_week, end_week) VALUES (o_id, 32, 32);
  INSERT INTO public.outcomes (topic_id, order_index, code, description, curriculum_year, is_current)
  VALUES (t_id, 2, 'b', 'İslam düşüncesindeki itikadi-siyasi ve fıkhi yorumları karşılaştırır.', v_curr_year, true)
  RETURNING id INTO o_id;
  INSERT INTO public.outcome_weeks (outcome_id, start_week, end_week) VALUES (o_id, 32, 32);
  INSERT INTO public.outcomes (topic_id, order_index, code, description, curriculum_year, is_current)
  VALUES (t_id, 3, 'c', 'İslam düşüncesindeki itikadi-siyasi ve fıkhi yorumları temel dinî bilgi kaynaklarını ölçüt alarak inceler.', v_curr_year, true)
  RETURNING id INTO o_id;
  INSERT INTO public.outcome_weeks (outcome_id, start_week, end_week) VALUES (o_id, 33, 33);
  INSERT INTO public.outcomes (topic_id, order_index, code, description, curriculum_year, is_current)
  VALUES (t_id, 4, 'ç', 'İslam düşüncesindeki itikadi-siyasi ve fıkhi yorumları açıklar.', v_curr_year, true)
  RETURNING id INTO o_id;
  INSERT INTO public.outcome_weeks (outcome_id, start_week, end_week) VALUES (o_id, 33, 33);

  INSERT INTO public.topics (unit_id, order_no, title, slug, curriculum_code, is_active, order_status)
  VALUES (u_id, 3, 'Kur’an’dan Mesajlar', 'kur-an-dan-mesajlar', '10.5.3', true, 'approved')
  RETURNING id INTO t_id;
  INSERT INTO public.outcomes (topic_id, order_index, code, description, curriculum_year, is_current)
  VALUES (t_id, 1, 'a', 'Ayetin mealini bulur.', v_curr_year, true)
  RETURNING id INTO o_id;
  INSERT INTO public.outcome_weeks (outcome_id, start_week, end_week) VALUES (o_id, 34, 34);
  INSERT INTO public.outcomes (topic_id, order_index, code, description, curriculum_year, is_current)
  VALUES (t_id, 2, 'b', 'Ayette geçen konu ve kavramları belirler.', v_curr_year, true)
  RETURNING id INTO o_id;
  INSERT INTO public.outcome_weeks (outcome_id, start_week, end_week) VALUES (o_id, 34, 34);
  INSERT INTO public.outcomes (topic_id, order_index, code, description, curriculum_year, is_current)
  VALUES (t_id, 3, 'c', 'Ayette geçen konuları sınıflandırır.', v_curr_year, true)
  RETURNING id INTO o_id;
  INSERT INTO public.outcome_weeks (outcome_id, start_week, end_week) VALUES (o_id, 34, 34);
  INSERT INTO public.outcomes (topic_id, order_index, code, description, curriculum_year, is_current)
  VALUES (t_id, 4, 'ç', 'Ayetin içerdiği mesajlarla ilgili çıkarım yapar.', v_curr_year, true)
  RETURNING id INTO o_id;
  INSERT INTO public.outcome_weeks (outcome_id, start_week, end_week) VALUES (o_id, 35, 35);
  INSERT INTO public.outcomes (topic_id, order_index, code, description, curriculum_year, is_current)
  VALUES (t_id, 5, 'd', 'Ayette verilen mesajlarla ilgili çıkarımları kendi cümleleriyle ifade eder.', v_curr_year, true)
  RETURNING id INTO o_id;
  INSERT INTO public.outcome_weeks (outcome_id, start_week, end_week) VALUES (o_id, 35, 35);

END $$;

-- ════════════════════════════════════════════════════════════════════════════
-- 11. SINIF DİN KÜLTÜRÜ VE AHLAK BİLGİSİ
-- ════════════════════════════════════════════════════════════════════════════
DO $$
DECLARE
  v_lesson_id constant bigint := 6;
  v_grade_id  constant bigint := 11;
  v_curr_year constant text   := '2026-2027';
  u_id bigint;
  t_id bigint;
  o_id bigint;
BEGIN
  IF EXISTS (SELECT 1 FROM public.units WHERE lesson_id = v_lesson_id AND grade_id = v_grade_id) THEN
    RAISE NOTICE '11. Sınıf Din Kültürü ve Ahlak Bilgisi üniteleri zaten mevcut, işlem atlandı.';
    RETURN;
  END IF;

  INSERT INTO public.lesson_grades (lesson_id, grade_id, is_active, weekly_hours)
  VALUES (v_lesson_id, v_grade_id, true, 2)
  ON CONFLICT (lesson_id, grade_id) DO UPDATE
    SET is_active = true, weekly_hours = COALESCE(public.lesson_grades.weekly_hours, 2);

  -- 1. Ünite: Kader, İrade ve Sorumluluk (11.1)
  INSERT INTO public.units (lesson_id, grade_id, order_no, title, slug, curriculum_code, start_week, end_week, key_concepts, is_active, description)
  VALUES (v_lesson_id, v_grade_id, 1, 'Kader, İrade ve Sorumluluk', 'kader-irade-ve-sorumluluk', '11.1', 1, 7, ARRAY['insan', 'irade', 'kader', 'kaza', 'özgürlük', 'sorumluluk'], true, 'Kader, İrade ve Sorumluluk ünitesi')
  RETURNING id INTO u_id;

  INSERT INTO public.topics (unit_id, order_no, title, slug, curriculum_code, is_active, order_status)
  VALUES (u_id, 1, 'İnsan ve Kader', 'insan-ve-kader', '11.1.1', true, 'approved')
  RETURNING id INTO t_id;
  INSERT INTO public.outcomes (topic_id, order_index, code, description, curriculum_year, is_current)
  VALUES (t_id, 1, 'a', 'Kader ve kaderle ilgili kavramları inceleyerek nedensel ilişkiler ortaya koyar.', v_curr_year, true)
  RETURNING id INTO o_id;
  INSERT INTO public.outcome_weeks (outcome_id, start_week, end_week) VALUES (o_id, 1, 1);
  INSERT INTO public.outcomes (topic_id, order_index, code, description, curriculum_year, is_current)
  VALUES (t_id, 2, 'b', 'Kader ve kaderle ilgili kavramlara dair elde ettiği bilgilere dayalı olarak bütüncül bir bakış açısı ortaya koyar.', v_curr_year, true)
  RETURNING id INTO o_id;
  INSERT INTO public.outcome_weeks (outcome_id, start_week, end_week) VALUES (o_id, 2, 2);

  INSERT INTO public.topics (unit_id, order_no, title, slug, curriculum_code, is_active, order_status)
  VALUES (u_id, 2, 'Akıl, İrade ve Sorumluluk Sahibi Bir Varlık Olarak İnsan', 'akil-irade-ve-sorumluluk-sahibi-bir-varlik-olarak-insan', '11.1.2', true, 'approved')
  RETURNING id INTO t_id;
  INSERT INTO public.outcomes (topic_id, order_index, code, description, curriculum_year, is_current)
  VALUES (t_id, 1, 'a', 'İnsan, akıl, irade ve sorumluluk arasındaki ilişkiyi sorgular.', v_curr_year, true)
  RETURNING id INTO o_id;
  INSERT INTO public.outcome_weeks (outcome_id, start_week, end_week) VALUES (o_id, 3, 3);
  INSERT INTO public.outcomes (topic_id, order_index, code, description, curriculum_year, is_current)
  VALUES (t_id, 2, 'b', 'İnsan, akıl, irade ilişkisi bağlamında insanın özgür ve sorumlu bir varlık olduğu ile ilgili akıl yürütür.', v_curr_year, true)
  RETURNING id INTO o_id;
  INSERT INTO public.outcome_weeks (outcome_id, start_week, end_week) VALUES (o_id, 4, 4);
  INSERT INTO public.outcomes (topic_id, order_index, code, description, curriculum_year, is_current)
  VALUES (t_id, 3, 'c', 'İnsanın özgürlüğü ve sorumluluğu konusunda akıl yürütmeyle ulaştığı çıkarımları yansıtır.', v_curr_year, true)
  RETURNING id INTO o_id;
  INSERT INTO public.outcome_weeks (outcome_id, start_week, end_week) VALUES (o_id, 5, 5);

  INSERT INTO public.topics (unit_id, order_no, title, slug, curriculum_code, is_active, order_status)
  VALUES (u_id, 3, 'Kur’an’dan Mesajlar', 'kur-an-dan-mesajlar', '11.1.3', true, 'approved')
  RETURNING id INTO t_id;
  INSERT INTO public.outcomes (topic_id, order_index, code, description, curriculum_year, is_current)
  VALUES (t_id, 1, 'a', 'Ayet mealini bulur.', v_curr_year, true)
  RETURNING id INTO o_id;
  INSERT INTO public.outcome_weeks (outcome_id, start_week, end_week) VALUES (o_id, 6, 6);
  INSERT INTO public.outcomes (topic_id, order_index, code, description, curriculum_year, is_current)
  VALUES (t_id, 2, 'b', 'Ayette geçen konu ve kavramları belirler.', v_curr_year, true)
  RETURNING id INTO o_id;
  INSERT INTO public.outcome_weeks (outcome_id, start_week, end_week) VALUES (o_id, 6, 6);
  INSERT INTO public.outcomes (topic_id, order_index, code, description, curriculum_year, is_current)
  VALUES (t_id, 3, 'c', 'Ayette geçen konuları sınıflandırır.', v_curr_year, true)
  RETURNING id INTO o_id;
  INSERT INTO public.outcome_weeks (outcome_id, start_week, end_week) VALUES (o_id, 6, 6);
  INSERT INTO public.outcomes (topic_id, order_index, code, description, curriculum_year, is_current)
  VALUES (t_id, 4, 'ç', 'Ayetin içerdiği mesajlarla ilgili çıkarım yapar.', v_curr_year, true)
  RETURNING id INTO o_id;
  INSERT INTO public.outcome_weeks (outcome_id, start_week, end_week) VALUES (o_id, 7, 7);
  INSERT INTO public.outcomes (topic_id, order_index, code, description, curriculum_year, is_current)
  VALUES (t_id, 5, 'd', 'Ayette verilen mesajlarla ilgili çıkarımlarını kendi cümleleriyle ifade eder.', v_curr_year, true)
  RETURNING id INTO o_id;
  INSERT INTO public.outcome_weeks (outcome_id, start_week, end_week) VALUES (o_id, 7, 7);

  -- 2. Ünite: Din, Felsefe, Bilim ve Sanat (11.2)
  INSERT INTO public.units (lesson_id, grade_id, order_no, title, slug, curriculum_code, start_week, end_week, key_concepts, is_active, description)
  VALUES (v_lesson_id, v_grade_id, 2, 'Din, Felsefe, Bilim ve Sanat', 'din-felsefe-bilim-ve-sanat', '11.2', 8, 14, ARRAY['âlim', 'Beytülhikme', 'darülhadis', 'darülkurra', 'filozof', 'ilim', 'medrese', 'rasathane'], true, 'Din, Felsefe, Bilim ve Sanat ünitesi')
  RETURNING id INTO u_id;

  INSERT INTO public.topics (unit_id, order_no, title, slug, curriculum_code, is_active, order_status)
  VALUES (u_id, 1, 'Din', 'din', '11.2.1', true, 'approved')
  RETURNING id INTO t_id;
  INSERT INTO public.outcomes (topic_id, order_index, code, description, curriculum_year, is_current)
  VALUES (t_id, 1, 'a', 'Din tanımlarını ve farklı disiplinlerin dine yaklaşımlarını belirler.', v_curr_year, true)
  RETURNING id INTO o_id;
  INSERT INTO public.outcome_weeks (outcome_id, start_week, end_week) VALUES (o_id, 8, 8);
  INSERT INTO public.outcomes (topic_id, order_index, code, description, curriculum_year, is_current)
  VALUES (t_id, 2, 'b', 'Din tanımlarının ve farklı disiplinlerin dine yaklaşımlarıyla ilgili benzerliklerini ortaya koyar.', v_curr_year, true)
  RETURNING id INTO o_id;
  INSERT INTO public.outcome_weeks (outcome_id, start_week, end_week) VALUES (o_id, 8, 8);
  INSERT INTO public.outcomes (topic_id, order_index, code, description, curriculum_year, is_current)
  VALUES (t_id, 3, 'c', 'Din tanımlarının ve farklı disiplinlerin dine yaklaşımlarıyla ilgili farklılıklarını ortaya koyar.', v_curr_year, true)
  RETURNING id INTO o_id;
  INSERT INTO public.outcome_weeks (outcome_id, start_week, end_week) VALUES (o_id, 8, 8);
  INSERT INTO public.outcomes (topic_id, order_index, code, description, curriculum_year, is_current)
  VALUES (t_id, 4, 'ç', 'Din tanımları ve farklı disiplinlerin dine yaklaşımlarına ilişkin özellikler arasında ilişki kurar.', v_curr_year, true)
  RETURNING id INTO o_id;
  INSERT INTO public.outcome_weeks (outcome_id, start_week, end_week) VALUES (o_id, 9, 9);
  INSERT INTO public.outcomes (topic_id, order_index, code, description, curriculum_year, is_current)
  VALUES (t_id, 5, 'd', 'Din tanımları ve farklı disiplinlerin dine yaklaşımlarına ilişkin benzerlik ve farklılıklara dayalı olarak çıkarım yapar.', v_curr_year, true)
  RETURNING id INTO o_id;
  INSERT INTO public.outcome_weeks (outcome_id, start_week, end_week) VALUES (o_id, 9, 9);

  INSERT INTO public.topics (unit_id, order_no, title, slug, curriculum_code, is_active, order_status)
  VALUES (u_id, 2, 'Din, Felsefe ve Bilim', 'din-felsefe-ve-bilim', '11.2.2', true, 'approved')
  RETURNING id INTO t_id;
  INSERT INTO public.outcomes (topic_id, order_index, code, description, curriculum_year, is_current)
  VALUES (t_id, 1, 'a', 'Dinin felsefe ve bilimle ilişkisi hakkında merak ettiklerini tanımlar.', v_curr_year, true)
  RETURNING id INTO o_id;
  INSERT INTO public.outcome_weeks (outcome_id, start_week, end_week) VALUES (o_id, 10, 10);
  INSERT INTO public.outcomes (topic_id, order_index, code, description, curriculum_year, is_current)
  VALUES (t_id, 2, 'b', 'Dinin felsefe ve bilimle ilişkisi hakkında sorular sorar.', v_curr_year, true)
  RETURNING id INTO o_id;
  INSERT INTO public.outcome_weeks (outcome_id, start_week, end_week) VALUES (o_id, 10, 10);
  INSERT INTO public.outcomes (topic_id, order_index, code, description, curriculum_year, is_current)
  VALUES (t_id, 3, 'c', 'Dinin felsefe ve bilimle ilişkisi hakkında bilgi toplar.', v_curr_year, true)
  RETURNING id INTO o_id;
  INSERT INTO public.outcome_weeks (outcome_id, start_week, end_week) VALUES (o_id, 10, 10);
  INSERT INTO public.outcomes (topic_id, order_index, code, description, curriculum_year, is_current)
  VALUES (t_id, 4, 'ç', 'Dinin felsefe ve bilimle ilişkisine yönelik elde ettiği bilgilerin doğruluğunu değerlendirir.', v_curr_year, true)
  RETURNING id INTO o_id;
  INSERT INTO public.outcome_weeks (outcome_id, start_week, end_week) VALUES (o_id, 11, 11);
  INSERT INTO public.outcomes (topic_id, order_index, code, description, curriculum_year, is_current)
  VALUES (t_id, 5, 'd', 'Felsefe ve bilimin İslam kültüründeki yerine ve İslam düşüncesine katkılarına dair çıkarımda bulunur.', v_curr_year, true)
  RETURNING id INTO o_id;
  INSERT INTO public.outcome_weeks (outcome_id, start_week, end_week) VALUES (o_id, 11, 11);

  INSERT INTO public.topics (unit_id, order_no, title, slug, curriculum_code, is_active, order_status)
  VALUES (u_id, 3, 'Din ve Sanat', 'din-ve-sanat', '11.2.3', true, 'approved')
  RETURNING id INTO t_id;
  INSERT INTO public.outcomes (topic_id, order_index, code, description, curriculum_year, is_current)
  VALUES (t_id, 1, 'a', 'Din ve sanat ilişkisinin temel unsurlarını araştırır.', v_curr_year, true)
  RETURNING id INTO o_id;
  INSERT INTO public.outcome_weeks (outcome_id, start_week, end_week) VALUES (o_id, 12, 12);
  INSERT INTO public.outcomes (topic_id, order_index, code, description, curriculum_year, is_current)
  VALUES (t_id, 2, 'b', 'Belirlediği unsurlar arasındaki ilişkileri tespit eder.', v_curr_year, true)
  RETURNING id INTO o_id;
  INSERT INTO public.outcome_weeks (outcome_id, start_week, end_week) VALUES (o_id, 13, 13);

  INSERT INTO public.topics (unit_id, order_no, title, slug, curriculum_code, is_active, order_status)
  VALUES (u_id, 4, 'Kur’an’dan Mesajlar', 'kur-an-dan-mesajlar', '11.2.4', true, 'approved')
  RETURNING id INTO t_id;
  INSERT INTO public.outcomes (topic_id, order_index, code, description, curriculum_year, is_current)
  VALUES (t_id, 1, 'a', 'Ayetlerin mealini bulur.', v_curr_year, true)
  RETURNING id INTO o_id;
  INSERT INTO public.outcome_weeks (outcome_id, start_week, end_week) VALUES (o_id, 14, 14);
  INSERT INTO public.outcomes (topic_id, order_index, code, description, curriculum_year, is_current)
  VALUES (t_id, 2, 'b', 'Ayetlerde geçen konu ve kavramları belirler.', v_curr_year, true)
  RETURNING id INTO o_id;
  INSERT INTO public.outcome_weeks (outcome_id, start_week, end_week) VALUES (o_id, 14, 14);
  INSERT INTO public.outcomes (topic_id, order_index, code, description, curriculum_year, is_current)
  VALUES (t_id, 3, 'c', 'Ayetleri içeriklerine göre sınıflandırır.', v_curr_year, true)
  RETURNING id INTO o_id;
  INSERT INTO public.outcome_weeks (outcome_id, start_week, end_week) VALUES (o_id, 14, 14);
  INSERT INTO public.outcomes (topic_id, order_index, code, description, curriculum_year, is_current)
  VALUES (t_id, 4, 'ç', 'Ayetlerin içerdiği mesajlarla ilgili çıkarım yapar.', v_curr_year, true)
  RETURNING id INTO o_id;
  INSERT INTO public.outcome_weeks (outcome_id, start_week, end_week) VALUES (o_id, 14, 14);
  INSERT INTO public.outcomes (topic_id, order_index, code, description, curriculum_year, is_current)
  VALUES (t_id, 5, 'd', 'Ayetlerde verilen mesajlarla ilgili çıkarımlarını kendi cümleleriyle ifade eder.', v_curr_year, true)
  RETURNING id INTO o_id;
  INSERT INTO public.outcome_weeks (outcome_id, start_week, end_week) VALUES (o_id, 14, 14);

  -- 3. Ünite: İslam Medeniyeti ve Gönül Coğrafyamız (11.3)
  INSERT INTO public.units (lesson_id, grade_id, order_no, title, slug, curriculum_code, start_week, end_week, key_concepts, is_active, description)
  VALUES (v_lesson_id, v_grade_id, 3, 'İslam Medeniyeti ve Gönül Coğrafyamız', 'islam-medeniyeti-ve-gonul-cografyamiz', '11.3', 15, 22, ARRAY['medeniyet', 'mimari', 'musiki', 'vakıf'], true, 'İslam Medeniyeti ve Gönül Coğrafyamız ünitesi')
  RETURNING id INTO u_id;

  INSERT INTO public.topics (unit_id, order_no, title, slug, curriculum_code, is_active, order_status)
  VALUES (u_id, 1, 'Medeniyetin Oluşumu', 'medeniyetin-olusumu', '11.3.1', true, 'approved')
  RETURNING id INTO t_id;
  INSERT INTO public.outcomes (topic_id, order_index, code, description, curriculum_year, is_current)
  VALUES (t_id, 1, 'a', 'Medeniyetin oluşumuna ilişkin unsurları araştırır.', v_curr_year, true)
  RETURNING id INTO o_id;
  INSERT INTO public.outcome_weeks (outcome_id, start_week, end_week) VALUES (o_id, 15, 15);
  INSERT INTO public.outcomes (topic_id, order_index, code, description, curriculum_year, is_current)
  VALUES (t_id, 2, 'b', 'Medeniyetin oluşumuna etki eden unsurlar arasındaki ilişkileri belirler.', v_curr_year, true)
  RETURNING id INTO o_id;
  INSERT INTO public.outcome_weeks (outcome_id, start_week, end_week) VALUES (o_id, 16, 16);

  INSERT INTO public.topics (unit_id, order_no, title, slug, curriculum_code, is_active, order_status)
  VALUES (u_id, 2, 'İslam Medeniyetinin İzleri', 'islam-medeniyetinin-izleri', '11.3.2', true, 'approved')
  RETURNING id INTO t_id;
  INSERT INTO public.outcomes (topic_id, order_index, code, description, curriculum_year, is_current)
  VALUES (t_id, 1, 'a', 'İslam medeniyetinin mimari, musiki, dil ve edebiyata olan etkisini çözümler.', v_curr_year, true)
  RETURNING id INTO o_id;
  INSERT INTO public.outcome_weeks (outcome_id, start_week, end_week) VALUES (o_id, 17, 17);
  INSERT INTO public.outcomes (topic_id, order_index, code, description, curriculum_year, is_current)
  VALUES (t_id, 2, 'b', 'İslam medeniyetinin izlerini bölgelere göre sınıflandırır.', v_curr_year, true)
  RETURNING id INTO o_id;
  INSERT INTO public.outcome_weeks (outcome_id, start_week, end_week) VALUES (o_id, 17, 17);
  INSERT INTO public.outcomes (topic_id, order_index, code, description, curriculum_year, is_current)
  VALUES (t_id, 3, 'c', 'İslam medeniyetinin Anadolu ve Balkanlara taşınmasında Horasan, Anadolu ve Rumeli erenlerinin rolünü açıklar.', v_curr_year, true)
  RETURNING id INTO o_id;
  INSERT INTO public.outcome_weeks (outcome_id, start_week, end_week) VALUES (o_id, 17, 17);

  INSERT INTO public.topics (unit_id, order_no, title, slug, curriculum_code, is_active, order_status)
  VALUES (u_id, 3, 'İslam Medeniyetinin Bugünü ve Geleceği', 'islam-medeniyetinin-bugunu-ve-gelecegi', '11.3.3', true, 'approved')
  RETURNING id INTO t_id;
  INSERT INTO public.outcomes (topic_id, order_index, code, description, curriculum_year, is_current)
  VALUES (t_id, 1, 'a', 'Türk İşbirliği ve Koordinasyon Ajansı Başkanlığı (TİKA), Yurtdışı Türkler ve Akraba Topluluklar Başkanlığı (YTB), Yunus Emre Enstitüsü (YEE), Türkiye Maarif Vakfı (TMV), Türkiye Diyanet Vakfı (TDV) gibi kurumların gönül coğrafyamızda gerçekleştirdiği çalışmaları gözlemler.', v_curr_year, true)
  RETURNING id INTO o_id;
  INSERT INTO public.outcome_weeks (outcome_id, start_week, end_week) VALUES (o_id, 19, 19);
  INSERT INTO public.outcomes (topic_id, order_index, code, description, curriculum_year, is_current)
  VALUES (t_id, 2, 'b', 'Bu kurumların gönül coğrafyamızda yaptıkları çalışmaların niteliklerini tespit eder.', v_curr_year, true)
  RETURNING id INTO o_id;
  INSERT INTO public.outcome_weeks (outcome_id, start_week, end_week) VALUES (o_id, 20, 20);
  INSERT INTO public.outcomes (topic_id, order_index, code, description, curriculum_year, is_current)
  VALUES (t_id, 3, 'c', 'Gönül coğrafyamızda yapılan çalışmaların birliğe, beraberliğe, yardımlaşma ve dayanışmaya olan katkısıyla ilgili çıkarım yapar.', v_curr_year, true)
  RETURNING id INTO o_id;
  INSERT INTO public.outcome_weeks (outcome_id, start_week, end_week) VALUES (o_id, 21, 21);

  INSERT INTO public.topics (unit_id, order_no, title, slug, curriculum_code, is_active, order_status)
  VALUES (u_id, 4, 'Kur’an’dan Mesajlar', 'kur-an-dan-mesajlar', '11.3.4', true, 'approved')
  RETURNING id INTO t_id;
  INSERT INTO public.outcomes (topic_id, order_index, code, description, curriculum_year, is_current)
  VALUES (t_id, 1, 'a', 'Temel İslam bilimlerinin usullerine göre bir ayeti yorumlamada yararlanılacak ilkeleri seçer.', v_curr_year, true)
  RETURNING id INTO o_id;
  INSERT INTO public.outcome_weeks (outcome_id, start_week, end_week) VALUES (o_id, 22, 22);
  INSERT INTO public.outcomes (topic_id, order_index, code, description, curriculum_year, is_current)
  VALUES (t_id, 2, 'b', 'Belirlenen ilkeler çerçevesinde ayetin mesajını inceler.', v_curr_year, true)
  RETURNING id INTO o_id;
  INSERT INTO public.outcome_weeks (outcome_id, start_week, end_week) VALUES (o_id, 22, 22);
  INSERT INTO public.outcomes (topic_id, order_index, code, description, curriculum_year, is_current)
  VALUES (t_id, 3, 'c', 'Ayetin mesajını bağlamı içinde kendi cümleleri ile ifade eder.', v_curr_year, true)
  RETURNING id INTO o_id;
  INSERT INTO public.outcome_weeks (outcome_id, start_week, end_week) VALUES (o_id, 22, 22);

  -- 4. Ünite: İnançla İlgili Meseleler (11.4)
  INSERT INTO public.units (lesson_id, grade_id, order_no, title, slug, curriculum_code, start_week, end_week, key_concepts, is_active, description)
  VALUES (v_lesson_id, v_grade_id, 4, 'İnançla İlgili Meseleler', 'inancla-ilgili-meseleler', '11.4', 23, 30, ARRAY['din istismarı', 'İslamofobi', 'iyilik', 'kötülük'], true, 'İnançla İlgili Meseleler ünitesi')
  RETURNING id INTO u_id;

  INSERT INTO public.topics (unit_id, order_no, title, slug, curriculum_code, is_active, order_status)
  VALUES (u_id, 1, 'İnançla İlgili Felsefi Yaklaşımlar', 'inancla-ilgili-felsefi-yaklasimlar', '11.4.1', true, 'approved')
  RETURNING id INTO t_id;
  INSERT INTO public.outcomes (topic_id, order_index, code, description, curriculum_year, is_current)
  VALUES (t_id, 1, 'a', 'İnançla ilgili felsefi yaklaşımlar hakkında merak ettiklerini tanımlar.', v_curr_year, true)
  RETURNING id INTO o_id;
  INSERT INTO public.outcome_weeks (outcome_id, start_week, end_week) VALUES (o_id, 23, 23);
  INSERT INTO public.outcomes (topic_id, order_index, code, description, curriculum_year, is_current)
  VALUES (t_id, 2, 'b', 'İnançla ilgili felsefi yaklaşımlar hakkında soru sorar.', v_curr_year, true)
  RETURNING id INTO o_id;
  INSERT INTO public.outcome_weeks (outcome_id, start_week, end_week) VALUES (o_id, 23, 23);
  INSERT INTO public.outcomes (topic_id, order_index, code, description, curriculum_year, is_current)
  VALUES (t_id, 3, 'c', 'İnançla ilgili felsefi yaklaşımlar hakkında bilgi toplar.', v_curr_year, true)
  RETURNING id INTO o_id;
  INSERT INTO public.outcome_weeks (outcome_id, start_week, end_week) VALUES (o_id, 23, 23);
  INSERT INTO public.outcomes (topic_id, order_index, code, description, curriculum_year, is_current)
  VALUES (t_id, 4, 'ç', 'Topladığı bilgilerin doğruluğunu değerlendirir.', v_curr_year, true)
  RETURNING id INTO o_id;
  INSERT INTO public.outcome_weeks (outcome_id, start_week, end_week) VALUES (o_id, 24, 24);
  INSERT INTO public.outcomes (topic_id, order_index, code, description, curriculum_year, is_current)
  VALUES (t_id, 5, 'd', 'Toplanan bilgiler üzerinde çıkarım yapar.', v_curr_year, true)
  RETURNING id INTO o_id;
  INSERT INTO public.outcome_weeks (outcome_id, start_week, end_week) VALUES (o_id, 24, 24);

  INSERT INTO public.topics (unit_id, order_no, title, slug, curriculum_code, is_active, order_status)
  VALUES (u_id, 2, 'Kötülük Problemi', 'kotuluk-problemi', '11.4.2', true, 'approved')
  RETURNING id INTO t_id;
  INSERT INTO public.outcomes (topic_id, order_index, code, description, curriculum_year, is_current)
  VALUES (t_id, 1, 'a', 'Kötülük problemini sorgular.', v_curr_year, true)
  RETURNING id INTO o_id;
  INSERT INTO public.outcome_weeks (outcome_id, start_week, end_week) VALUES (o_id, 25, 25);
  INSERT INTO public.outcomes (topic_id, order_index, code, description, curriculum_year, is_current)
  VALUES (t_id, 2, 'b', 'Kötülük problemi ve tanrı inancıyla ilgili akıl yürütür.', v_curr_year, true)
  RETURNING id INTO o_id;
  INSERT INTO public.outcome_weeks (outcome_id, start_week, end_week) VALUES (o_id, 25, 25);
  INSERT INTO public.outcomes (topic_id, order_index, code, description, curriculum_year, is_current)
  VALUES (t_id, 3, 'c', 'Akıl yürütmeyle ulaştığı çıkarımları yansıtır.', v_curr_year, true)
  RETURNING id INTO o_id;
  INSERT INTO public.outcome_weeks (outcome_id, start_week, end_week) VALUES (o_id, 26, 26);

  INSERT INTO public.topics (unit_id, order_no, title, slug, curriculum_code, is_active, order_status)
  VALUES (u_id, 3, 'Yeni Dinî Hareketler ve Din İstismarı', 'yeni-dini-hareketler-ve-din-istismari', '11.4.3', true, 'approved')
  RETURNING id INTO t_id;
  INSERT INTO public.outcomes (topic_id, order_index, code, description, curriculum_year, is_current)
  VALUES (t_id, 1, 'a', 'Din istismarı ve yeni dinî hareketlerle ilgili merak ettiklerini tanımlar.', v_curr_year, true)
  RETURNING id INTO o_id;
  INSERT INTO public.outcome_weeks (outcome_id, start_week, end_week) VALUES (o_id, 27, 27);
  INSERT INTO public.outcomes (topic_id, order_index, code, description, curriculum_year, is_current)
  VALUES (t_id, 2, 'b', 'Din istismarı ve yeni dinî hareketlerle ilgili sorular sorar.', v_curr_year, true)
  RETURNING id INTO o_id;
  INSERT INTO public.outcome_weeks (outcome_id, start_week, end_week) VALUES (o_id, 27, 27);
  INSERT INTO public.outcomes (topic_id, order_index, code, description, curriculum_year, is_current)
  VALUES (t_id, 3, 'c', 'Din istismarı ve yeni dinî hareketlerle ilgili bilgi toplar.', v_curr_year, true)
  RETURNING id INTO o_id;
  INSERT INTO public.outcome_weeks (outcome_id, start_week, end_week) VALUES (o_id, 27, 27);
  INSERT INTO public.outcomes (topic_id, order_index, code, description, curriculum_year, is_current)
  VALUES (t_id, 4, 'ç', 'Toplanan bilgilerin doğruluğunu temel kaynakları dikkate alarak değerlendirir.', v_curr_year, true)
  RETURNING id INTO o_id;
  INSERT INTO public.outcome_weeks (outcome_id, start_week, end_week) VALUES (o_id, 28, 28);
  INSERT INTO public.outcomes (topic_id, order_index, code, description, curriculum_year, is_current)
  VALUES (t_id, 5, 'd', 'Toplanan bilgiler üzerinde çıkarım yapar.', v_curr_year, true)
  RETURNING id INTO o_id;
  INSERT INTO public.outcome_weeks (outcome_id, start_week, end_week) VALUES (o_id, 28, 28);

  INSERT INTO public.topics (unit_id, order_no, title, slug, curriculum_code, is_active, order_status)
  VALUES (u_id, 4, 'Kur’an’dan Mesajlar', 'kur-an-dan-mesajlar', '11.4.4', true, 'approved')
  RETURNING id INTO t_id;
  INSERT INTO public.outcomes (topic_id, order_index, code, description, curriculum_year, is_current)
  VALUES (t_id, 1, 'a', 'Temel İslam bilimlerinin usullerine göre ayetleri incelemede yararlanılacak ilkeleri seçer.', v_curr_year, true)
  RETURNING id INTO o_id;
  INSERT INTO public.outcome_weeks (outcome_id, start_week, end_week) VALUES (o_id, 29, 29);
  INSERT INTO public.outcomes (topic_id, order_index, code, description, curriculum_year, is_current)
  VALUES (t_id, 2, 'b', 'Ayetlerdeki kavram, değer ve hükümleri tespit eder.', v_curr_year, true)
  RETURNING id INTO o_id;
  INSERT INTO public.outcome_weeks (outcome_id, start_week, end_week) VALUES (o_id, 29, 29);
  INSERT INTO public.outcomes (topic_id, order_index, code, description, curriculum_year, is_current)
  VALUES (t_id, 3, 'c', 'Belirlenen ilkelere göre ayetleri inceler.', v_curr_year, true)
  RETURNING id INTO o_id;
  INSERT INTO public.outcome_weeks (outcome_id, start_week, end_week) VALUES (o_id, 30, 30);
  INSERT INTO public.outcomes (topic_id, order_index, code, description, curriculum_year, is_current)
  VALUES (t_id, 4, 'ç', 'Ayetlerden çıkardığı sonuçları değerlendirir.', v_curr_year, true)
  RETURNING id INTO o_id;
  INSERT INTO public.outcome_weeks (outcome_id, start_week, end_week) VALUES (o_id, 30, 30);

  -- 5. Ünite: Yahudilik ve Hristiyanlık (11.5)
  INSERT INTO public.units (lesson_id, grade_id, order_no, title, slug, curriculum_code, start_week, end_week, key_concepts, is_active, description)
  VALUES (v_lesson_id, v_grade_id, 5, 'Yahudilik ve Hristiyanlık', 'yahudilik-ve-hristiyanlik', '11.5', 31, 35, ARRAY['Ahd-i Atik', 'Ahd-i Cedit', 'Elohim', 'haç', 'havra', 'İncil', 'katedral', 'kilise', 'Kitab-ı Mukaddes', 'Musevi', 'ritüel', 'sakrament', 'sinagog', 'şapel', 'Tanah', 'teslis', 'Tevrat', 'vaftiz', 'Yehova'], true, 'Yahudilik ve Hristiyanlık ünitesi')
  RETURNING id INTO u_id;

  INSERT INTO public.topics (unit_id, order_no, title, slug, curriculum_code, is_active, order_status)
  VALUES (u_id, 1, 'Yahudilik', 'yahudilik', '11.5.1', true, 'approved')
  RETURNING id INTO t_id;
  INSERT INTO public.outcomes (topic_id, order_index, code, description, curriculum_year, is_current)
  VALUES (t_id, 1, 'a', 'Yahudilik ve Hristiyanlığın tarihi ve temel özellikleriyle ilgili çözümleme yapar.', v_curr_year, true)
  RETURNING id INTO o_id;
  INSERT INTO public.outcome_weeks (outcome_id, start_week, end_week) VALUES (o_id, 31, 31);
  INSERT INTO public.outcomes (topic_id, order_index, code, description, curriculum_year, is_current)
  VALUES (t_id, 2, 'b', 'Yahudilik ve Hristiyanlığın tarihi ve temel özellikleriyle ilgili sınıflandırma yapar.', v_curr_year, true)
  RETURNING id INTO o_id;
  INSERT INTO public.outcome_weeks (outcome_id, start_week, end_week) VALUES (o_id, 32, 32);
  INSERT INTO public.outcomes (topic_id, order_index, code, description, curriculum_year, is_current)
  VALUES (t_id, 3, 'c', 'Yahudilik ve Hristiyanlığın tarihini ve temel özelliklerini açıklar.', v_curr_year, true)
  RETURNING id INTO o_id;
  INSERT INTO public.outcome_weeks (outcome_id, start_week, end_week) VALUES (o_id, 33, 33);

  INSERT INTO public.topics (unit_id, order_no, title, slug, curriculum_code, is_active, order_status)
  VALUES (u_id, 2, 'Hristiyanlık', 'hristiyanlik', '11.5.2', true, 'approved')
  RETURNING id INTO t_id;
  INSERT INTO public.outcomes (topic_id, order_index, code, description, curriculum_year, is_current)
  VALUES (t_id, 1, 'a', 'Yahudilik ve Hristiyanlığın tarihi ve temel özellikleriyle ilgili çözümleme yapar.', v_curr_year, true)
  RETURNING id INTO o_id;
  INSERT INTO public.outcome_weeks (outcome_id, start_week, end_week) VALUES (o_id, 34, 34);
  INSERT INTO public.outcomes (topic_id, order_index, code, description, curriculum_year, is_current)
  VALUES (t_id, 2, 'b', 'Yahudilik ve Hristiyanlığın tarihi ve temel özellikleriyle ilgili sınıflandırma yapar.', v_curr_year, true)
  RETURNING id INTO o_id;
  INSERT INTO public.outcome_weeks (outcome_id, start_week, end_week) VALUES (o_id, 34, 34);
  INSERT INTO public.outcomes (topic_id, order_index, code, description, curriculum_year, is_current)
  VALUES (t_id, 3, 'c', 'Yahudilik ve Hristiyanlığın tarihini ve temel özelliklerini açıklar.', v_curr_year, true)
  RETURNING id INTO o_id;
  INSERT INTO public.outcome_weeks (outcome_id, start_week, end_week) VALUES (o_id, 35, 35);

END $$;

-- ════════════════════════════════════════════════════════════════════════════
-- 12. SINIF DİN KÜLTÜRÜ VE AHLAK BİLGİSİ
-- ════════════════════════════════════════════════════════════════════════════
DO $$
DECLARE
  v_lesson_id constant bigint := 6;
  v_grade_id  constant bigint := 12;
  v_curr_year constant text   := '2026-2027';
  u_id bigint;
  t_id bigint;
  o_id bigint;
BEGIN
  IF EXISTS (SELECT 1 FROM public.units WHERE lesson_id = v_lesson_id AND grade_id = v_grade_id) THEN
    RAISE NOTICE '12. Sınıf Din Kültürü ve Ahlak Bilgisi üniteleri zaten mevcut, işlem atlandı.';
    RETURN;
  END IF;

  INSERT INTO public.lesson_grades (lesson_id, grade_id, is_active, weekly_hours)
  VALUES (v_lesson_id, v_grade_id, true, 2)
  ON CONFLICT (lesson_id, grade_id) DO UPDATE
    SET is_active = true, weekly_hours = COALESCE(public.lesson_grades.weekly_hours, 2);

  -- 1. Ünite: İslam ve Bilim (12.1)
  INSERT INTO public.units (lesson_id, grade_id, order_no, title, slug, curriculum_code, start_week, end_week, key_concepts, is_active, description)
  VALUES (v_lesson_id, v_grade_id, 1, 'İslam ve Bilim', 'islam-ve-bilim', '12.1', 1, 8, ARRAY['ilim', 'bilim', 'âlim', 'bilgin'], true, 'İslam ve Bilim ünitesi')
  RETURNING id INTO u_id;

  INSERT INTO public.topics (unit_id, order_no, title, slug, curriculum_code, is_active, order_status)
  VALUES (u_id, 1, 'Din-Bilim İlişkisi', 'din-bilim-iliskisi', '12.1.1', true, 'approved')
  RETURNING id INTO t_id;
  INSERT INTO public.outcomes (topic_id, order_index, code, description, curriculum_year, is_current)
  VALUES (t_id, 1, '12.1.1', 'Din-bilim ilişkisini tartışır.', v_curr_year, true)
  RETURNING id INTO o_id;
  INSERT INTO public.outcome_weeks (outcome_id, start_week, end_week) VALUES (o_id, 1, 2);

  INSERT INTO public.topics (unit_id, order_no, title, slug, curriculum_code, is_active, order_status)
  VALUES (u_id, 2, 'İslam Medeniyetinde Bilim ve Düşüncenin Gelişimi', 'islam-medeniyetinde-bilim-ve-dusuncenin-gelisimi', '12.1.2', true, 'approved')
  RETURNING id INTO t_id;
  INSERT INTO public.outcomes (topic_id, order_index, code, description, curriculum_year, is_current)
  VALUES (t_id, 1, '12.1.2', 'İslam medeniyetinde bilim ve düşüncenin gelişim sürecini değerlendirir.', v_curr_year, true)
  RETURNING id INTO o_id;
  INSERT INTO public.outcome_weeks (outcome_id, start_week, end_week) VALUES (o_id, 3, 3);

  INSERT INTO public.topics (unit_id, order_no, title, slug, curriculum_code, is_active, order_status)
  VALUES (u_id, 3, 'İslam Medeniyetinde Öne Çıkan Eğitim Kurumları', 'islam-medeniyetinde-one-cikan-egitim-kurumlari', '12.1.3', true, 'approved')
  RETURNING id INTO t_id;
  INSERT INTO public.outcomes (topic_id, order_index, code, description, curriculum_year, is_current)
  VALUES (t_id, 1, '12.1.3', 'İslam medeniyetinde öne çıkan eğitim ve bilim kurumlarını tanır.', v_curr_year, true)
  RETURNING id INTO o_id;
  INSERT INTO public.outcome_weeks (outcome_id, start_week, end_week) VALUES (o_id, 4, 5);

  INSERT INTO public.topics (unit_id, order_no, title, slug, curriculum_code, is_active, order_status)
  VALUES (u_id, 4, 'Müslümanların Bilim Alanında Yaptığı Öncü ve Özgün Çalışmalar', 'muslumanlarin-bilim-alaninda-yaptigi-oncu-ve-ozgun-calismalar', '12.1.4', true, 'approved')
  RETURNING id INTO t_id;
  INSERT INTO public.outcomes (topic_id, order_index, code, description, curriculum_year, is_current)
  VALUES (t_id, 1, '12.1.4', 'Müslümanların bilim alanında yaptığı özgün çalışmaları sınıflandırır.', v_curr_year, true)
  RETURNING id INTO o_id;
  INSERT INTO public.outcome_weeks (outcome_id, start_week, end_week) VALUES (o_id, 6, 7);

  INSERT INTO public.topics (unit_id, order_no, title, slug, curriculum_code, is_active, order_status)
  VALUES (u_id, 5, 'Kur’an’dan Mesajlar: Fatır Suresi 27-28. Ayetler', 'kur-an-dan-mesajlar-fatir-suresi-27-28-ayetler', '12.1.5', true, 'approved')
  RETURNING id INTO t_id;
  INSERT INTO public.outcomes (topic_id, order_index, code, description, curriculum_year, is_current)
  VALUES (t_id, 1, '12.1.5', 'Fatır suresi 27-28. ayette verilen mesajları değerlendirir.', v_curr_year, true)
  RETURNING id INTO o_id;
  INSERT INTO public.outcome_weeks (outcome_id, start_week, end_week) VALUES (o_id, 8, 8);

  -- 2. Ünite: Anadolu’da İslam (12.2)
  INSERT INTO public.units (lesson_id, grade_id, order_no, title, slug, curriculum_code, start_week, end_week, key_concepts, is_active, description)
  VALUES (v_lesson_id, v_grade_id, 2, 'Anadolu’da İslam', 'anadolu-da-islam', '12.2', 9, 15, ARRAY['âlim', 'fakih', 'tasavvuf', 'veli'], true, 'Anadolu’da İslam ünitesi')
  RETURNING id INTO u_id;

  INSERT INTO public.topics (unit_id, order_no, title, slug, curriculum_code, is_active, order_status)
  VALUES (u_id, 1, 'Türklerin Müslüman Olmaları', 'turklerin-musluman-olmalari', '12.2.1', true, 'approved')
  RETURNING id INTO t_id;
  INSERT INTO public.outcomes (topic_id, order_index, code, description, curriculum_year, is_current)
  VALUES (t_id, 1, '12.2.1', 'Türklerin Müslüman olma sürecini açıklar.', v_curr_year, true)
  RETURNING id INTO o_id;
  INSERT INTO public.outcome_weeks (outcome_id, start_week, end_week) VALUES (o_id, 9, 9);

  INSERT INTO public.topics (unit_id, order_no, title, slug, curriculum_code, is_active, order_status)
  VALUES (u_id, 2, 'Milletimizin İslam Anlayışının Oluşmasında Etkili Olan Bazı Şahsiyetler', 'milletimizin-islam-anlayisinin-olusmasinda-etkili-olan-bazi-sahsiyetler', '12.2.2', true, 'approved')
  RETURNING id INTO t_id;
  INSERT INTO public.outcomes (topic_id, order_index, code, description, curriculum_year, is_current)
  VALUES (t_id, 1, '12.2.2', 'Dinî anlayış ve kültürümüzün oluşmasında etkili olan bazı şahsiyetleri tanır.', v_curr_year, true)
  RETURNING id INTO o_id;
  INSERT INTO public.outcome_weeks (outcome_id, start_week, end_week) VALUES (o_id, 10, 14);

  INSERT INTO public.topics (unit_id, order_no, title, slug, curriculum_code, is_active, order_status)
  VALUES (u_id, 3, 'Kur’an’dan Mesajlar: Nisa Suresi 136. Ayet', 'kur-an-dan-mesajlar-nisa-suresi-136-ayet', '12.2.3', true, 'approved')
  RETURNING id INTO t_id;
  INSERT INTO public.outcomes (topic_id, order_index, code, description, curriculum_year, is_current)
  VALUES (t_id, 1, '12.2.3', 'Nisa suresi 136. ayette verilen mesajları değerlendirir.', v_curr_year, true)
  RETURNING id INTO o_id;
  INSERT INTO public.outcome_weeks (outcome_id, start_week, end_week) VALUES (o_id, 15, 15);

  -- 3. Ünite: İslam Düşüncesinde Tasavvufi Yorumlar (12.3)
  INSERT INTO public.units (lesson_id, grade_id, order_no, title, slug, curriculum_code, start_week, end_week, key_concepts, is_active, description)
  VALUES (v_lesson_id, v_grade_id, 3, 'İslam Düşüncesinde Tasavvufi Yorumlar', 'islam-dusuncesinde-tasavvufi-yorumlar', '12.3', 16, 23, ARRAY['tasavvuf', 'edep', 'veli', 'mürşid', 'insanıkâmil', 'erkân', 'semâ'], true, 'İslam Düşüncesinde Tasavvufi Yorumlar ünitesi')
  RETURNING id INTO u_id;

  INSERT INTO public.topics (unit_id, order_no, title, slug, curriculum_code, is_active, order_status)
  VALUES (u_id, 1, 'Tasavvufi Düşüncenin Oluşumu', 'tasavvufi-dusuncenin-olusumu', '12.3.1', true, 'approved')
  RETURNING id INTO t_id;
  INSERT INTO public.outcomes (topic_id, order_index, code, description, curriculum_year, is_current)
  VALUES (t_id, 1, '12.3.1', 'İslam düşüncesinde tasavvufi düşüncenin oluşum sürecini değerlendirir.', v_curr_year, true)
  RETURNING id INTO o_id;
  INSERT INTO public.outcome_weeks (outcome_id, start_week, end_week) VALUES (o_id, 16, 16);

  INSERT INTO public.topics (unit_id, order_no, title, slug, curriculum_code, is_active, order_status)
  VALUES (u_id, 2, 'Tasavvufi Düşüncenin Ahlaki Boyutu', 'tasavvufi-dusuncenin-ahlaki-boyutu', '12.3.2', true, 'approved')
  RETURNING id INTO t_id;
  INSERT INTO public.outcomes (topic_id, order_index, code, description, curriculum_year, is_current)
  VALUES (t_id, 1, '12.3.2', 'Tasavvufi düşüncede ahlaki boyutun önemini fark eder.', v_curr_year, true)
  RETURNING id INTO o_id;
  INSERT INTO public.outcome_weeks (outcome_id, start_week, end_week) VALUES (o_id, 17, 17);

  INSERT INTO public.topics (unit_id, order_no, title, slug, curriculum_code, is_active, order_status)
  VALUES (u_id, 3, 'Kültürümüzde Etkin Olan Tasavvufi Yorumlar', 'kulturumuzde-etkin-olan-tasavvufi-yorumlar', '12.3.3', true, 'approved')
  RETURNING id INTO t_id;
  INSERT INTO public.outcomes (topic_id, order_index, code, description, curriculum_year, is_current)
  VALUES (t_id, 1, '12.3.3', 'Kültürümüzde etkin olan bazı tasavvufi yorumları tanır.', v_curr_year, true)
  RETURNING id INTO o_id;
  INSERT INTO public.outcome_weeks (outcome_id, start_week, end_week) VALUES (o_id, 19, 21);
  INSERT INTO public.outcomes (topic_id, order_index, code, description, curriculum_year, is_current)
  VALUES (t_id, 2, '12.3.4', 'Alevilik Bektaşilikteki temel kavram ve erkânları tanır.', v_curr_year, true)
  RETURNING id INTO o_id;
  INSERT INTO public.outcome_weeks (outcome_id, start_week, end_week) VALUES (o_id, 22, 22);

  INSERT INTO public.topics (unit_id, order_no, title, slug, curriculum_code, is_active, order_status)
  VALUES (u_id, 4, 'Kur’an’dan Mesajlar: Hucurat Suresi 10. Ayet', 'kur-an-dan-mesajlar-hucurat-suresi-10-ayet', '12.3.4', true, 'approved')
  RETURNING id INTO t_id;
  INSERT INTO public.outcomes (topic_id, order_index, code, description, curriculum_year, is_current)
  VALUES (t_id, 1, '12.3.5', 'Hucurât suresi 10. ayette verilen mesajları değerlendirir.', v_curr_year, true)
  RETURNING id INTO o_id;
  INSERT INTO public.outcome_weeks (outcome_id, start_week, end_week) VALUES (o_id, 23, 23);

  -- 4. Ünite: Güncel Dinî Meseleler (12.4)
  INSERT INTO public.units (lesson_id, grade_id, order_no, title, slug, curriculum_code, start_week, end_week, key_concepts, is_active, description)
  VALUES (v_lesson_id, v_grade_id, 4, 'Güncel Dinî Meseleler', 'guncel-dini-meseleler', '12.4', 24, 30, ARRAY['icma', 'helal', 'haram', 'mekruh', 'mübah'], true, 'Güncel Dinî Meseleler ünitesi')
  RETURNING id INTO u_id;

  INSERT INTO public.topics (unit_id, order_no, title, slug, curriculum_code, is_active, order_status)
  VALUES (u_id, 1, 'Dinî Meselelerin Çözümünde Temel İlke ve Yöntemler', 'dini-meselelerin-cozumunde-temel-ilke-ve-yontemler', '12.4.1', true, 'approved')
  RETURNING id INTO t_id;
  INSERT INTO public.outcomes (topic_id, order_index, code, description, curriculum_year, is_current)
  VALUES (t_id, 1, '12.4.1', 'Dinî meselelerin çözümüyle ilgili temel ilke ve yöntemleri analiz eder.', v_curr_year, true)
  RETURNING id INTO o_id;
  INSERT INTO public.outcome_weeks (outcome_id, start_week, end_week) VALUES (o_id, 24, 24);

  INSERT INTO public.topics (unit_id, order_no, title, slug, curriculum_code, is_active, order_status)
  VALUES (u_id, 2, 'İktisadi Hayatla İlgili Meseleler', 'iktisadi-hayatla-ilgili-meseleler', '12.4.2', true, 'approved')
  RETURNING id INTO t_id;
  INSERT INTO public.outcomes (topic_id, order_index, code, description, curriculum_year, is_current)
  VALUES (t_id, 1, '12.4.2', 'İslam’ın ekonomik hayatla ilgili ahlaki ölçülerini yorumlar.', v_curr_year, true)
  RETURNING id INTO o_id;
  INSERT INTO public.outcome_weeks (outcome_id, start_week, end_week) VALUES (o_id, 25, 26);

  INSERT INTO public.topics (unit_id, order_no, title, slug, curriculum_code, is_active, order_status)
  VALUES (u_id, 3, 'Gıda Maddeleri ve Bağımlılıkla İlgili Meseleler', 'gida-maddeleri-ve-bagimlilikla-ilgili-meseleler', '12.4.3', true, 'approved')
  RETURNING id INTO t_id;
  INSERT INTO public.outcomes (topic_id, order_index, code, description, curriculum_year, is_current)
  VALUES (t_id, 1, '12.4.3', 'Gıda maddeleri ve bağımlılık konusundaki dinî ve ahlaki ilkeleri açıklar.', v_curr_year, true)
  RETURNING id INTO o_id;
  INSERT INTO public.outcome_weeks (outcome_id, start_week, end_week) VALUES (o_id, 27, 28);

  INSERT INTO public.topics (unit_id, order_no, title, slug, curriculum_code, is_active, order_status)
  VALUES (u_id, 4, 'Sağlık ve Tıpla İlgili Meseleler', 'saglik-ve-tipla-ilgili-meseleler', '12.4.4', true, 'approved')
  RETURNING id INTO t_id;
  INSERT INTO public.outcomes (topic_id, order_index, code, description, curriculum_year, is_current)
  VALUES (t_id, 1, '12.4.4', 'Sağlık ve tıpla ilgili bazı meseleleri dinî ve ahlaki ölçüler çerçevesinde yorumlar.', v_curr_year, true)
  RETURNING id INTO o_id;
  INSERT INTO public.outcome_weeks (outcome_id, start_week, end_week) VALUES (o_id, 29, 29);

  INSERT INTO public.topics (unit_id, order_no, title, slug, curriculum_code, is_active, order_status)
  VALUES (u_id, 5, 'Kur’an’dan Mesajlar: Enam Suresi 151-152. Ayetler', 'kur-an-dan-mesajlar-enam-suresi-151-152-ayetler', '12.4.5', true, 'approved')
  RETURNING id INTO t_id;
  INSERT INTO public.outcomes (topic_id, order_index, code, description, curriculum_year, is_current)
  VALUES (t_id, 1, '12.4.5', 'Enam suresi 151-152. ayetlerde verilen mesajları değerlendirir.', v_curr_year, true)
  RETURNING id INTO o_id;
  INSERT INTO public.outcome_weeks (outcome_id, start_week, end_week) VALUES (o_id, 30, 30);

  -- 5. Ünite: Hint ve Çin Dinleri (12.5)
  INSERT INTO public.units (lesson_id, grade_id, order_no, title, slug, curriculum_code, start_week, end_week, key_concepts, is_active, description)
  VALUES (v_lesson_id, v_grade_id, 5, 'Hint ve Çin Dinleri', 'hint-ve-cin-dinleri', '12.5', 31, 36, ARRAY['karma', 'tenasüh', 'reenkarnasyon'], true, 'Hint ve Çin Dinleri ünitesi')
  RETURNING id INTO u_id;

  INSERT INTO public.topics (unit_id, order_no, title, slug, curriculum_code, is_active, order_status)
  VALUES (u_id, 1, 'Hinduizm', 'hinduizm', '12.5.1', true, 'approved')
  RETURNING id INTO t_id;
  INSERT INTO public.outcomes (topic_id, order_index, code, description, curriculum_year, is_current)
  VALUES (t_id, 1, '12.5.1', 'Hinduizm’in doğuşunu ve gelişim sürecini özetler.', v_curr_year, true)
  RETURNING id INTO o_id;
  INSERT INTO public.outcome_weeks (outcome_id, start_week, end_week) VALUES (o_id, 31, 32);

  INSERT INTO public.topics (unit_id, order_no, title, slug, curriculum_code, is_active, order_status)
  VALUES (u_id, 2, 'Budizm', 'budizm', '12.5.2', true, 'approved')
  RETURNING id INTO t_id;
  INSERT INTO public.outcomes (topic_id, order_index, code, description, curriculum_year, is_current)
  VALUES (t_id, 1, '12.5.2', 'Budizm’in doğuşunu ve gelişim sürecini özetler.', v_curr_year, true)
  RETURNING id INTO o_id;
  INSERT INTO public.outcome_weeks (outcome_id, start_week, end_week) VALUES (o_id, 33, 34);

  INSERT INTO public.topics (unit_id, order_no, title, slug, curriculum_code, is_active, order_status)
  VALUES (u_id, 3, 'Konfüçyanizm', 'konfucyanizm', '12.5.3', true, 'approved')
  RETURNING id INTO t_id;
  INSERT INTO public.outcomes (topic_id, order_index, code, description, curriculum_year, is_current)
  VALUES (t_id, 1, '12.5.3', 'Konfüçyanizm’in doğuşunu ve gelişim sürecini özetler.', v_curr_year, true)
  RETURNING id INTO o_id;
  INSERT INTO public.outcome_weeks (outcome_id, start_week, end_week) VALUES (o_id, 35, 35);

  INSERT INTO public.topics (unit_id, order_no, title, slug, curriculum_code, is_active, order_status)
  VALUES (u_id, 4, 'Taoizm', 'taoizm', '12.5.4', true, 'approved')
  RETURNING id INTO t_id;
  INSERT INTO public.outcomes (topic_id, order_index, code, description, curriculum_year, is_current)
  VALUES (t_id, 1, '12.5.4', 'Taoizm’in doğuşunu ve gelişim sürecini özetler.', v_curr_year, true)
  RETURNING id INTO o_id;
  INSERT INTO public.outcome_weeks (outcome_id, start_week, end_week) VALUES (o_id, 36, 36);

END $$;

COMMIT;
