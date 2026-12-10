-- 2026-2027 Eğitim Öğretim Yılı 9. Sınıf Biyoloji (lesson_id = 9, grade_id = 9)
-- Yıllık plandaki 10 konunun topics tablosuna eklenmesi, outcomes (5730..5775) ve
-- yearly_plan_rows kayıtlarının bu 10 konuya bağlanması.
--
-- NOT: Eski 4 konu (965, 966, 967, 970) içerik üretimi ve soru dağıtımı tamamlanana kadar
-- yayında kalır (is_active = true); yeni 10 konu şimdilik is_active = false (taslak) olarak
-- açılır ki içeriksiz boş/404 sayfalar sitede görünmesin.

BEGIN;

DO $$
DECLARE
  v_unit_yasam constant bigint := 1632;        -- Yaşam
  v_unit_organizasyon constant bigint := 1633; -- Organizasyon

  t1 bigint; t2 bigint; t3 bigint; t4 bigint; t5 bigint;
  t6 bigint; t7 bigint; t8 bigint; t9 bigint; t10 bigint;
BEGIN
  -- İdempotensi: zaten eklendiyse tekrar ekleme
  IF EXISTS (
    SELECT 1 FROM public.topics
    WHERE unit_id = v_unit_yasam AND slug = 'biyolojinin-onemi-ve-bilimin-dogasi'
  ) THEN
    RAISE NOTICE '9. Sınıf Biyoloji yıllık plan konuları zaten eklenmiş, işlem atlandı.';
    RETURN;
  END IF;

  -- Eski 4 konunun order_no değerlerini çakışmasın diye 1001/1002'ye al (sıralama korunur, URL etkilenmez)
  UPDATE public.topics SET order_no = 1001 WHERE id IN (965, 967) AND order_no = 1;
  UPDATE public.topics SET order_no = 1002 WHERE id IN (966, 970) AND order_no = 2;

  -- ── 1. ÜNİTE: YAŞAM (unit_id = 1632) ─────────────────────────────────────
  INSERT INTO public.topics (unit_id, order_no, title, slug, curriculum_code, learning_outcome, is_active, is_archived, order_status)
  VALUES (
    v_unit_yasam, 1,
    'Biyolojinin Önemi ve Bilimin Doğası',
    'biyolojinin-onemi-ve-bilimin-dogasi',
    '9.1.1',
    'BİY.9.1.1. Biyolojideki dönüm noktalarının insan hayatına katkılarını sorgulayabilme; BİY.9.1.2. Bilimsel araştırma süreçlerinde bilimin doğasını yorumlayabilme',
    false, false, 'approved'
  ) RETURNING id INTO t1;

  INSERT INTO public.topics (unit_id, order_no, title, slug, curriculum_code, learning_outcome, is_active, is_archived, order_status)
  VALUES (
    v_unit_yasam, 2,
    'Bilimsel Araştırma Süreçleri ve Bilim Etiği',
    'bilimsel-arastirma-surecleri-ve-bilim-etigi',
    '9.1.2',
    'BİY.9.1.3. Bilimsel araştırmaların bilim etiğine uygunluğu ile ilgili bilgi toplayabilme',
    false, false, 'approved'
  ) RETURNING id INTO t2;

  INSERT INTO public.topics (unit_id, order_no, title, slug, curriculum_code, learning_outcome, is_active, is_archived, order_status)
  VALUES (
    v_unit_yasam, 3,
    'Canlıların Ortak Özellikleri',
    'canlilarin-ortak-ozellikleri',
    '9.1.3',
    'BİY.9.1.4. Çevresindeki canlıların özelliklerini bilimsel olarak gözlemleyebilme',
    false, false, 'approved'
  ) RETURNING id INTO t3;

  INSERT INTO public.topics (unit_id, order_no, title, slug, curriculum_code, learning_outcome, is_active, is_archived, order_status)
  VALUES (
    v_unit_yasam, 4,
    'İnorganik Moleküller',
    'inorganik-molekuller',
    '9.1.4',
    'BİY.9.1.5. İnorganik moleküllerin önemi hakkında bilimsel çıkarım yapabilme',
    false, false, 'approved'
  ) RETURNING id INTO t4;

  INSERT INTO public.topics (unit_id, order_no, title, slug, curriculum_code, learning_outcome, is_active, is_archived, order_status)
  VALUES (
    v_unit_yasam, 5,
    'Organik Moleküller',
    'organik-molekuller',
    '9.1.5',
    'BİY.9.1.6. Organik moleküllerin yapısı ve çeşitleriyle ilgili bilgi toplayabilme; BİY.9.1.7. Karbohidrat, lipit ve protein varlığını belirlemek için deney yapabilme; BİY.9.1.8. pH ve sıcaklığın enzim aktivitesini etkilediğini gösteren deney yapabilme',
    false, false, 'approved'
  ) RETURNING id INTO t5;

  -- ── 2. ÜNİTE: ORGANİZASYON (unit_id = 1633) ──────────────────────────────
  INSERT INTO public.topics (unit_id, order_no, title, slug, curriculum_code, learning_outcome, is_active, is_archived, order_status)
  VALUES (
    v_unit_organizasyon, 1,
    'Hücre ve Organeller',
    'hucre-ve-organeller',
    '9.2.1',
    'BİY.9.2.1. Hücre alt birimlerini ve bu birimlerin işlevleri arasındaki ilişkileri çözümleyebilme',
    false, false, 'approved'
  ) RETURNING id INTO t6;

  INSERT INTO public.topics (unit_id, order_no, title, slug, curriculum_code, learning_outcome, is_active, is_archived, order_status)
  VALUES (
    v_unit_organizasyon, 2,
    'Hücre Zarından Madde Geçişleri',
    'hucre-zarindan-madde-gecisleri',
    '9.2.2',
    'BİY.9.2.2. Hücre zarından madde geçişlerini sınıflandırabilme; BİY.9.2.3. Küçük moleküllerin hücre zarından pasif geçişi ile ilgili deney yapabilme',
    false, false, 'approved'
  ) RETURNING id INTO t7;

  INSERT INTO public.topics (unit_id, order_no, title, slug, curriculum_code, learning_outcome, is_active, is_archived, order_status)
  VALUES (
    v_unit_organizasyon, 3,
    'Sınıflandırma ve İkili Adlandırma',
    'siniflandirma-ve-ikili-adlandirma',
    '9.2.3',
    'BİY.9.2.4. Canlıları sınıflandırabilme',
    false, false, 'approved'
  ) RETURNING id INTO t8;

  INSERT INTO public.topics (unit_id, order_no, title, slug, curriculum_code, learning_outcome, is_active, is_archived, order_status)
  VALUES (
    v_unit_organizasyon, 4,
    'Üç Üst Âlem (Domain) Sistemi',
    'uc-ust-alem-domain-sistemi',
    '9.2.4',
    'BİY.9.2.5. Üç üst âlem (domain) sisteminde yer alan canlıların özellikleri ile ilgili çıkarım yapabilme',
    false, false, 'approved'
  ) RETURNING id INTO t9;

  INSERT INTO public.topics (unit_id, order_no, title, slug, curriculum_code, learning_outcome, is_active, is_archived, order_status)
  VALUES (
    v_unit_organizasyon, 5,
    'Biyoçeşitlilik',
    'biyocesitlilik',
    '9.2.5',
    'BİY.9.2.6. Biyoçeşitliliği oluşturan unsurlarla ilgili bilimsel çıkarım yapabilme',
    false, false, 'approved'
  ) RETURNING id INTO t10;

  -- ── OUTCOMES BAĞLANTILARI (mevcut 46 süreç bileşeni -> yeni 10 konu) ────
  UPDATE public.outcomes SET topic_id = t1  WHERE id BETWEEN 5730 AND 5737 AND topic_id = 965;
  UPDATE public.outcomes SET topic_id = t2  WHERE id BETWEEN 5738 AND 5741 AND topic_id = 965;
  UPDATE public.outcomes SET topic_id = t3  WHERE id BETWEEN 5742 AND 5744 AND topic_id = 965;
  UPDATE public.outcomes SET topic_id = t4  WHERE id BETWEEN 5745 AND 5747 AND topic_id = 966;
  UPDATE public.outcomes SET topic_id = t5  WHERE id BETWEEN 5748 AND 5755 AND topic_id = 966;
  UPDATE public.outcomes SET topic_id = t6  WHERE id BETWEEN 5756 AND 5757 AND topic_id = 967;
  UPDATE public.outcomes SET topic_id = t7  WHERE id BETWEEN 5758 AND 5763 AND topic_id = 967;
  UPDATE public.outcomes SET topic_id = t8  WHERE id BETWEEN 5764 AND 5767 AND topic_id = 970;
  UPDATE public.outcomes SET topic_id = t9  WHERE id BETWEEN 5768 AND 5772 AND topic_id = 970;
  UPDATE public.outcomes SET topic_id = t10 WHERE id BETWEEN 5773 AND 5775 AND topic_id = 970;

  -- ── YEARLY_PLAN_ROWS BAĞLANTILARI ─────────────────────────────────────────
  UPDATE public.yearly_plan_rows SET topic_id = t1
  WHERE grade = 9 AND subject = 'Biyoloji' AND row_type = 'normal'
    AND outcome_codes IN ('BİY.9.1.1', 'BİY.9.1.2');

  UPDATE public.yearly_plan_rows SET topic_id = t2
  WHERE grade = 9 AND subject = 'Biyoloji' AND row_type = 'normal'
    AND outcome_codes = 'BİY.9.1.3';

  UPDATE public.yearly_plan_rows SET topic_id = t3
  WHERE grade = 9 AND subject = 'Biyoloji' AND row_type = 'normal'
    AND outcome_codes = 'BİY.9.1.4';

  UPDATE public.yearly_plan_rows SET topic_id = t4
  WHERE grade = 9 AND subject = 'Biyoloji' AND row_type = 'normal'
    AND outcome_codes = 'BİY.9.1.5';

  UPDATE public.yearly_plan_rows SET topic_id = t5
  WHERE grade = 9 AND subject = 'Biyoloji' AND row_type = 'normal'
    AND outcome_codes IN ('BİY.9.1.6', 'BİY.9.1.7', 'BİY.9.1.8');

  UPDATE public.yearly_plan_rows SET topic_id = t6
  WHERE grade = 9 AND subject = 'Biyoloji' AND row_type = 'normal'
    AND outcome_codes = 'BİY.9.2.1';

  UPDATE public.yearly_plan_rows SET topic_id = t7
  WHERE grade = 9 AND subject = 'Biyoloji' AND row_type = 'normal'
    AND outcome_codes IN ('BİY.9.2.2', 'BİY.9.2.3');

  UPDATE public.yearly_plan_rows SET topic_id = t8
  WHERE grade = 9 AND subject = 'Biyoloji' AND row_type = 'normal'
    AND outcome_codes = 'BİY.9.2.4';

  UPDATE public.yearly_plan_rows SET topic_id = t9
  WHERE grade = 9 AND subject = 'Biyoloji' AND row_type = 'normal'
    AND outcome_codes = 'BİY.9.2.5';

  UPDATE public.yearly_plan_rows SET topic_id = t10
  WHERE grade = 9 AND subject = 'Biyoloji' AND row_type = 'normal'
    AND outcome_codes = 'BİY.9.2.6';

  RAISE NOTICE '9. Sınıf Biyoloji yıllık plan 10 konu eklendi: t1=% .. t10=%', t1, t10;
END $$;

COMMIT;
