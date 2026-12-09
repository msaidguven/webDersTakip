-- 2026-2027 Eğitim Öğretim Yılı 8. Sınıf Matematik Dersi (lesson_id = 2, grade_id = 8)
-- Ünite, Konu, Kazanım ve Haftalık Plan (outcome_weeks) verilerinin yüklenmesi.
-- Kaynak: 2026-2027 Ortaokul 8. Sınıf Matematik Dersi Taslak Çerçeve Yıllık Planı (2018 Öğretim Programı).

BEGIN;

DO $$
DECLARE
  v_lesson_id constant bigint := 2; -- Matematik
  v_grade_id  constant bigint := 8; -- 8. Sınıf
  v_curr_year constant text   := '2026-2027';

  u1 bigint; u2 bigint; u3 bigint; u4 bigint; u5 bigint;
  t_id bigint;
  o_id bigint;
BEGIN
  IF EXISTS (SELECT 1 FROM public.units WHERE lesson_id = v_lesson_id AND grade_id = v_grade_id) THEN
    RAISE NOTICE '8. Sınıf Matematik üniteleri zaten mevcut, işlem atlandı.';
    RETURN;
  END IF;

  -- ── ÜNİTELER (Yıllık plandaki işleniş sırasına göre) ─────────────────────
  INSERT INTO public.units (lesson_id, grade_id, order_no, title, slug, curriculum_code, start_week, end_week, is_active, description)
  VALUES (v_lesson_id, v_grade_id, 1, 'Sayılar ve İşlemler', 'sayilar-ve-islemler', 'M.8.1', 1, 10, true, 'Sayılar ve İşlemler ünitesi')
  RETURNING id INTO u1;

  INSERT INTO public.units (lesson_id, grade_id, order_no, title, slug, curriculum_code, start_week, end_week, is_active, description)
  VALUES (v_lesson_id, v_grade_id, 2, 'Veri İşleme', 'veri-isleme', 'M.8.4', 11, 13, true, 'Veri İşleme ünitesi')
  RETURNING id INTO u2;

  INSERT INTO public.units (lesson_id, grade_id, order_no, title, slug, curriculum_code, start_week, end_week, is_active, description)
  VALUES (v_lesson_id, v_grade_id, 3, 'Olasılık', 'olasilik', 'M.8.5', 13, 15, true, 'Olasılık ünitesi')
  RETURNING id INTO u3;

  INSERT INTO public.units (lesson_id, grade_id, order_no, title, slug, curriculum_code, start_week, end_week, is_active, description)
  VALUES (v_lesson_id, v_grade_id, 4, 'Cebir', 'cebir', 'M.8.2', 15, 26, true, 'Cebir ünitesi')
  RETURNING id INTO u4;

  INSERT INTO public.units (lesson_id, grade_id, order_no, title, slug, curriculum_code, start_week, end_week, is_active, description)
  VALUES (v_lesson_id, v_grade_id, 5, 'Geometri ve Ölçme', 'geometri-ve-olcme', 'M.8.3', 26, 36, true, 'Geometri ve Ölçme ünitesi')
  RETURNING id INTO u5;

  -- ── 1. ÜNİTE: Sayılar ve İşlemler (M.8.1) ─────────────────────────────────
  -- M.8.1.1. Çarpanlar ve Katlar
  INSERT INTO public.topics (unit_id, order_no, title, slug, curriculum_code, is_active, order_status)
  VALUES (u1, 1, 'Çarpanlar ve Katlar', 'carpanlar-ve-katlar', 'M.8.1.1', true, 'approved')
  RETURNING id INTO t_id;

  INSERT INTO public.outcomes (topic_id, order_index, code, description, curriculum_year, is_current)
  VALUES (t_id, 1, 'M.8.1.1.1', 'Verilen pozitif tam sayıların pozitif tam sayı çarpanlarını bulur, pozitif tam sayıların pozitif tam sayı çarpanlarını üslü ifadelerin çarpımı şeklinde yazar.', v_curr_year, true)
  RETURNING id INTO o_id;
  INSERT INTO public.outcome_weeks (outcome_id, start_week, end_week) VALUES (o_id, 1, 1);

  INSERT INTO public.outcomes (topic_id, order_index, code, description, curriculum_year, is_current)
  VALUES (t_id, 2, 'M.8.1.1.2', 'İki doğal sayının en büyük ortak bölenini (EBOB) ve en küçük ortak katını (EKOK) hesaplar, ilgili problemleri çözer.', v_curr_year, true)
  RETURNING id INTO o_id;
  INSERT INTO public.outcome_weeks (outcome_id, start_week, end_week) VALUES (o_id, 2, 2);

  INSERT INTO public.outcomes (topic_id, order_index, code, description, curriculum_year, is_current)
  VALUES (t_id, 3, 'M.8.1.1.3', 'Verilen iki doğal sayının aralarında asal olup olmadığını belirler.', v_curr_year, true)
  RETURNING id INTO o_id;
  INSERT INTO public.outcome_weeks (outcome_id, start_week, end_week) VALUES (o_id, 2, 2);

  -- M.8.1.2. Üslü İfadeler
  INSERT INTO public.topics (unit_id, order_no, title, slug, curriculum_code, is_active, order_status)
  VALUES (u1, 2, 'Üslü İfadeler', 'uslu-ifadeler', 'M.8.1.2', true, 'approved')
  RETURNING id INTO t_id;

  INSERT INTO public.outcomes (topic_id, order_index, code, description, curriculum_year, is_current)
  VALUES (t_id, 1, 'M.8.1.2.1', 'Tam sayıların, tam sayı kuvvetlerini hesaplar.', v_curr_year, true)
  RETURNING id INTO o_id;
  INSERT INTO public.outcome_weeks (outcome_id, start_week, end_week) VALUES (o_id, 3, 3);

  INSERT INTO public.outcomes (topic_id, order_index, code, description, curriculum_year, is_current)
  VALUES (t_id, 2, 'M.8.1.2.2', 'Üslü ifadelerle ilgili temel kuralları anlar, birbirine denk ifadeler oluşturur.', v_curr_year, true)
  RETURNING id INTO o_id;
  INSERT INTO public.outcome_weeks (outcome_id, start_week, end_week) VALUES (o_id, 3, 3);

  INSERT INTO public.outcomes (topic_id, order_index, code, description, curriculum_year, is_current)
  VALUES (t_id, 3, 'M.8.1.2.3', 'Sayıların ondalık gösterimlerini 10’un tam sayı kuvvetlerini kullanarak çözümler.', v_curr_year, true)
  RETURNING id INTO o_id;
  INSERT INTO public.outcome_weeks (outcome_id, start_week, end_week) VALUES (o_id, 4, 4);

  INSERT INTO public.outcomes (topic_id, order_index, code, description, curriculum_year, is_current)
  VALUES (t_id, 4, 'M.8.1.2.4', 'Verilen bir sayıyı 10’un farklı tam sayı kuvvetlerini kullanarak ifade eder.', v_curr_year, true)
  RETURNING id INTO o_id;
  INSERT INTO public.outcome_weeks (outcome_id, start_week, end_week) VALUES (o_id, 4, 4);

  INSERT INTO public.outcomes (topic_id, order_index, code, description, curriculum_year, is_current)
  VALUES (t_id, 5, 'M.8.1.2.5', 'Çok büyük ve çok küçük sayıları bilimsel gösterimle ifade eder ve karşılaştırır.', v_curr_year, true)
  RETURNING id INTO o_id;
  INSERT INTO public.outcome_weeks (outcome_id, start_week, end_week) VALUES (o_id, 5, 5);

  -- M.8.1.3. Kareköklü İfadeler
  INSERT INTO public.topics (unit_id, order_no, title, slug, curriculum_code, is_active, order_status)
  VALUES (u1, 3, 'Kareköklü İfadeler', 'karekoklu-ifadeler', 'M.8.1.3', true, 'approved')
  RETURNING id INTO t_id;

  INSERT INTO public.outcomes (topic_id, order_index, code, description, curriculum_year, is_current)
  VALUES (t_id, 1, 'M.8.1.3.1', 'Tamkare pozitif tam sayılarla bu sayıların karekökleri arasındaki ilişkiyi belirler.', v_curr_year, true)
  RETURNING id INTO o_id;
  INSERT INTO public.outcome_weeks (outcome_id, start_week, end_week) VALUES (o_id, 6, 6);

  INSERT INTO public.outcomes (topic_id, order_index, code, description, curriculum_year, is_current)
  VALUES (t_id, 2, 'M.8.1.3.2', 'Tam kare olmayan kareköklü bir sayının hangi iki doğal sayı arasında olduğunu belirler.', v_curr_year, true)
  RETURNING id INTO o_id;
  INSERT INTO public.outcome_weeks (outcome_id, start_week, end_week) VALUES (o_id, 6, 6);

  INSERT INTO public.outcomes (topic_id, order_index, code, description, curriculum_year, is_current)
  VALUES (t_id, 3, 'M.8.1.3.3', 'Kareköklü bir ifadeyi a√b şeklinde yazar ve a√b şeklindeki ifadede katsayıyı kök içine alır.', v_curr_year, true)
  RETURNING id INTO o_id;
  INSERT INTO public.outcome_weeks (outcome_id, start_week, end_week) VALUES (o_id, 7, 7);

  INSERT INTO public.outcomes (topic_id, order_index, code, description, curriculum_year, is_current)
  VALUES (t_id, 4, 'M.8.1.3.4', 'Kareköklü ifadelerde çarpma ve bölme işlemlerini yapar.', v_curr_year, true)
  RETURNING id INTO o_id;
  INSERT INTO public.outcome_weeks (outcome_id, start_week, end_week) VALUES (o_id, 8, 8);

  INSERT INTO public.outcomes (topic_id, order_index, code, description, curriculum_year, is_current)
  VALUES (t_id, 5, 'M.8.1.3.5', 'Kareköklü ifadelerde toplama ve çıkarma işlemlerini yapar.', v_curr_year, true)
  RETURNING id INTO o_id;
  INSERT INTO public.outcome_weeks (outcome_id, start_week, end_week) VALUES (o_id, 8, 9);

  INSERT INTO public.outcomes (topic_id, order_index, code, description, curriculum_year, is_current)
  VALUES (t_id, 6, 'M.8.1.3.6', 'Kareköklü bir ifade ile çarpıldığında, sonucu bir doğal sayı yapan çarpanlara örnek verir.', v_curr_year, true)
  RETURNING id INTO o_id;
  INSERT INTO public.outcome_weeks (outcome_id, start_week, end_week) VALUES (o_id, 9, 9);

  INSERT INTO public.outcomes (topic_id, order_index, code, description, curriculum_year, is_current)
  VALUES (t_id, 7, 'M.8.1.3.7', 'Ondalık ifadelerin kareköklerini belirler.', v_curr_year, true)
  RETURNING id INTO o_id;
  INSERT INTO public.outcome_weeks (outcome_id, start_week, end_week) VALUES (o_id, 10, 10);

  INSERT INTO public.outcomes (topic_id, order_index, code, description, curriculum_year, is_current)
  VALUES (t_id, 8, 'M.8.1.3.8', 'Gerçek sayıları tanır, rasyonel ve irrasyonel sayılarla ilişkilendirir.', v_curr_year, true)
  RETURNING id INTO o_id;
  INSERT INTO public.outcome_weeks (outcome_id, start_week, end_week) VALUES (o_id, 10, 10);

  -- ── 2. ÜNİTE: Veri İşleme (M.8.4) ─────────────────────────────────────────
  -- M.8.4.1. Veri Analizi
  INSERT INTO public.topics (unit_id, order_no, title, slug, curriculum_code, is_active, order_status)
  VALUES (u2, 1, 'Veri Analizi', 'veri-analizi', 'M.8.4.1', true, 'approved')
  RETURNING id INTO t_id;

  INSERT INTO public.outcomes (topic_id, order_index, code, description, curriculum_year, is_current)
  VALUES (t_id, 1, 'M.8.4.1.1', 'En fazla üç veri grubuna ait çizgi ve sütun grafiklerini yorumlar.', v_curr_year, true)
  RETURNING id INTO o_id;
  INSERT INTO public.outcome_weeks (outcome_id, start_week, end_week) VALUES (o_id, 11, 11);

  INSERT INTO public.outcomes (topic_id, order_index, code, description, curriculum_year, is_current)
  VALUES (t_id, 2, 'M.8.4.1.2', 'Verileri sütun, daire veya çizgi grafiği ile gösterir ve bu gösterimler arasında uygun olan dönüşümleri yapar.', v_curr_year, true)
  RETURNING id INTO o_id;
  INSERT INTO public.outcome_weeks (outcome_id, start_week, end_week) VALUES (o_id, 12, 13);

  -- ── 3. ÜNİTE: Olasılık (M.8.5) ────────────────────────────────────────────
  -- M.8.5.1. Basit Olayların Olma Olasılığı
  INSERT INTO public.topics (unit_id, order_no, title, slug, curriculum_code, is_active, order_status)
  VALUES (u3, 1, 'Basit Olayların Olma Olasılığı', 'basit-olaylarin-olma-olasiligi', 'M.8.5.1', true, 'approved')
  RETURNING id INTO t_id;

  INSERT INTO public.outcomes (topic_id, order_index, code, description, curriculum_year, is_current)
  VALUES (t_id, 1, 'M.8.5.1.1', 'Bir olaya ait olası durumları belirler.', v_curr_year, true)
  RETURNING id INTO o_id;
  INSERT INTO public.outcome_weeks (outcome_id, start_week, end_week) VALUES (o_id, 13, 13);

  INSERT INTO public.outcomes (topic_id, order_index, code, description, curriculum_year, is_current)
  VALUES (t_id, 2, 'M.8.5.1.2', '“Daha fazla”, “eşit”, “daha az” olasılıklı olayları ayırt eder, örnek verir.', v_curr_year, true)
  RETURNING id INTO o_id;
  INSERT INTO public.outcome_weeks (outcome_id, start_week, end_week) VALUES (o_id, 13, 13);

  INSERT INTO public.outcomes (topic_id, order_index, code, description, curriculum_year, is_current)
  VALUES (t_id, 3, 'M.8.5.1.3', 'Eşit şansa sahip olan olaylarda her bir çıktının olasılık değerinin eşit olduğunu ve bu değerin 1/n olduğunu açıklar.', v_curr_year, true)
  RETURNING id INTO o_id;
  INSERT INTO public.outcome_weeks (outcome_id, start_week, end_week) VALUES (o_id, 14, 14);

  INSERT INTO public.outcomes (topic_id, order_index, code, description, curriculum_year, is_current)
  VALUES (t_id, 4, 'M.8.5.1.4', 'Olasılık değerinin 0 ile 1 arasında (0 ve 1 dâhil) olduğunu anlar.', v_curr_year, true)
  RETURNING id INTO o_id;
  INSERT INTO public.outcome_weeks (outcome_id, start_week, end_week) VALUES (o_id, 15, 15);

  INSERT INTO public.outcomes (topic_id, order_index, code, description, curriculum_year, is_current)
  VALUES (t_id, 5, 'M.8.5.1.5', 'Basit bir olayın olma olasılığını hesaplar.', v_curr_year, true)
  RETURNING id INTO o_id;
  INSERT INTO public.outcome_weeks (outcome_id, start_week, end_week) VALUES (o_id, 15, 15);

  -- ── 4. ÜNİTE: Cebir (M.8.2) ───────────────────────────────────────────────
  -- M.8.2.1. Cebirsel İfadeler ve Özdeşlikler
  INSERT INTO public.topics (unit_id, order_no, title, slug, curriculum_code, is_active, order_status)
  VALUES (u4, 1, 'Cebirsel İfadeler ve Özdeşlikler', 'cebirsel-ifadeler-ve-ozdeslikler', 'M.8.2.1', true, 'approved')
  RETURNING id INTO t_id;

  INSERT INTO public.outcomes (topic_id, order_index, code, description, curriculum_year, is_current)
  VALUES (t_id, 1, 'M.8.2.1.1', 'Basit cebirsel ifadeleri anlar ve farklı biçimlerde yazar.', v_curr_year, true)
  RETURNING id INTO o_id;
  INSERT INTO public.outcome_weeks (outcome_id, start_week, end_week) VALUES (o_id, 15, 16);

  INSERT INTO public.outcomes (topic_id, order_index, code, description, curriculum_year, is_current)
  VALUES (t_id, 2, 'M.8.2.1.2', 'Cebirsel ifadelerin çarpımını yapar.', v_curr_year, true)
  RETURNING id INTO o_id;
  INSERT INTO public.outcome_weeks (outcome_id, start_week, end_week) VALUES (o_id, 16, 16);

  INSERT INTO public.outcomes (topic_id, order_index, code, description, curriculum_year, is_current)
  VALUES (t_id, 3, 'M.8.2.1.3', 'Özdeşlikleri modellerle açıklar.', v_curr_year, true)
  RETURNING id INTO o_id;
  INSERT INTO public.outcome_weeks (outcome_id, start_week, end_week) VALUES (o_id, 17, 17);

  INSERT INTO public.outcomes (topic_id, order_index, code, description, curriculum_year, is_current)
  VALUES (t_id, 4, 'M.8.2.1.4', 'Cebirsel ifadeleri çarpanlara ayırır.', v_curr_year, true)
  RETURNING id INTO o_id;
  INSERT INTO public.outcome_weeks (outcome_id, start_week, end_week) VALUES (o_id, 18, 18);

  -- M.8.2.2. Doğrusal Denklemler
  INSERT INTO public.topics (unit_id, order_no, title, slug, curriculum_code, is_active, order_status)
  VALUES (u4, 2, 'Doğrusal Denklemler', 'dogrusal-denklemler', 'M.8.2.2', true, 'approved')
  RETURNING id INTO t_id;

  INSERT INTO public.outcomes (topic_id, order_index, code, description, curriculum_year, is_current)
  VALUES (t_id, 1, 'M.8.2.2.1', 'Birinci dereceden bir bilinmeyenli denklemleri çözer.', v_curr_year, true)
  RETURNING id INTO o_id;
  INSERT INTO public.outcome_weeks (outcome_id, start_week, end_week) VALUES (o_id, 18, 19);

  INSERT INTO public.outcomes (topic_id, order_index, code, description, curriculum_year, is_current)
  VALUES (t_id, 2, 'M.8.2.2.2', 'Koordinat sistemini özellikleriyle tanır ve sıralı ikilileri gösterir.', v_curr_year, true)
  RETURNING id INTO o_id;
  INSERT INTO public.outcome_weeks (outcome_id, start_week, end_week) VALUES (o_id, 19, 19);

  INSERT INTO public.outcomes (topic_id, order_index, code, description, curriculum_year, is_current)
  VALUES (t_id, 3, 'M.8.2.2.3', 'Aralarında doğrusal ilişki bulunan iki değişkenden birinin diğerine bağlı olarak nasıl değiştiğini tablo ve denklem ile ifade eder.', v_curr_year, true)
  RETURNING id INTO o_id;
  INSERT INTO public.outcome_weeks (outcome_id, start_week, end_week) VALUES (o_id, 20, 20);

  INSERT INTO public.outcomes (topic_id, order_index, code, description, curriculum_year, is_current)
  VALUES (t_id, 4, 'M.8.2.2.4', 'Doğrusal denklemlerin grafiğini çizer.', v_curr_year, true)
  RETURNING id INTO o_id;
  INSERT INTO public.outcome_weeks (outcome_id, start_week, end_week) VALUES (o_id, 21, 21);

  INSERT INTO public.outcomes (topic_id, order_index, code, description, curriculum_year, is_current)
  VALUES (t_id, 5, 'M.8.2.2.5', 'Doğrusal ilişki içeren gerçek hayat durumlarına ait denklem, tablo ve grafiği oluşturur ve yorumlar.', v_curr_year, true)
  RETURNING id INTO o_id;
  INSERT INTO public.outcome_weeks (outcome_id, start_week, end_week) VALUES (o_id, 22, 22);

  INSERT INTO public.outcomes (topic_id, order_index, code, description, curriculum_year, is_current)
  VALUES (t_id, 6, 'M.8.2.2.6', 'Doğrunun eğimini modellerle açıklar, doğrusal denklemleri ve grafiklerini eğimle ilişkilendirir.', v_curr_year, true)
  RETURNING id INTO o_id;
  INSERT INTO public.outcome_weeks (outcome_id, start_week, end_week) VALUES (o_id, 23, 24);

  -- M.8.2.3. Eşitsizlikler
  INSERT INTO public.topics (unit_id, order_no, title, slug, curriculum_code, is_active, order_status)
  VALUES (u4, 3, 'Eşitsizlikler', 'esitsizlikler', 'M.8.2.3', true, 'approved')
  RETURNING id INTO t_id;

  INSERT INTO public.outcomes (topic_id, order_index, code, description, curriculum_year, is_current)
  VALUES (t_id, 1, 'M.8.2.3.1', 'Birinci dereceden bir bilinmeyenli eşitsizlik içeren günlük hayat durumlarına uygun matematik cümleleri yazar.', v_curr_year, true)
  RETURNING id INTO o_id;
  INSERT INTO public.outcome_weeks (outcome_id, start_week, end_week) VALUES (o_id, 24, 25);

  INSERT INTO public.outcomes (topic_id, order_index, code, description, curriculum_year, is_current)
  VALUES (t_id, 2, 'M.8.2.3.2', 'Birinci dereceden bir bilinmeyenli eşitsizlikleri sayı doğrusunda gösterir.', v_curr_year, true)
  RETURNING id INTO o_id;
  INSERT INTO public.outcome_weeks (outcome_id, start_week, end_week) VALUES (o_id, 25, 25);

  INSERT INTO public.outcomes (topic_id, order_index, code, description, curriculum_year, is_current)
  VALUES (t_id, 3, 'M.8.2.3.3', 'Birinci dereceden bir bilinmeyenli eşitsizlikleri çözer.', v_curr_year, true)
  RETURNING id INTO o_id;
  INSERT INTO public.outcome_weeks (outcome_id, start_week, end_week) VALUES (o_id, 26, 26);

  -- ── 5. ÜNİTE: Geometri ve Ölçme (M.8.3) ───────────────────────────────────
  -- M.8.3.1. Üçgenler
  INSERT INTO public.topics (unit_id, order_no, title, slug, curriculum_code, is_active, order_status)
  VALUES (u5, 1, 'Üçgenler', 'ucgenler', 'M.8.3.1', true, 'approved')
  RETURNING id INTO t_id;

  INSERT INTO public.outcomes (topic_id, order_index, code, description, curriculum_year, is_current)
  VALUES (t_id, 1, 'M.8.3.1.1', 'Üçgende kenarortay, açıortay ve yüksekliği inşa eder.', v_curr_year, true)
  RETURNING id INTO o_id;
  INSERT INTO public.outcome_weeks (outcome_id, start_week, end_week) VALUES (o_id, 26, 27);

  INSERT INTO public.outcomes (topic_id, order_index, code, description, curriculum_year, is_current)
  VALUES (t_id, 2, 'M.8.3.1.2', 'Üçgenin iki kenar uzunluğunun toplamı veya farkı ile üçüncü kenarının uzunluğunu ilişkilendirir.', v_curr_year, true)
  RETURNING id INTO o_id;
  INSERT INTO public.outcome_weeks (outcome_id, start_week, end_week) VALUES (o_id, 27, 27);

  INSERT INTO public.outcomes (topic_id, order_index, code, description, curriculum_year, is_current)
  VALUES (t_id, 3, 'M.8.3.1.3', 'Üçgenin kenar uzunlukları ile bu kenarların karşısındaki açıların ölçülerini ilişkilendirir.', v_curr_year, true)
  RETURNING id INTO o_id;
  INSERT INTO public.outcome_weeks (outcome_id, start_week, end_week) VALUES (o_id, 28, 28);

  INSERT INTO public.outcomes (topic_id, order_index, code, description, curriculum_year, is_current)
  VALUES (t_id, 4, 'M.8.3.1.4', 'Yeterli sayıda elemanının ölçüleri verilen bir üçgeni çizer.', v_curr_year, true)
  RETURNING id INTO o_id;
  INSERT INTO public.outcome_weeks (outcome_id, start_week, end_week) VALUES (o_id, 28, 28);

  INSERT INTO public.outcomes (topic_id, order_index, code, description, curriculum_year, is_current)
  VALUES (t_id, 5, 'M.8.3.1.5', 'Pisagor bağıntısını oluşturur, ilgili problemleri çözer.', v_curr_year, true)
  RETURNING id INTO o_id;
  INSERT INTO public.outcome_weeks (outcome_id, start_week, end_week) VALUES (o_id, 29, 30);

  -- M.8.3.3. Eşlik ve Benzerlik (Planda 30-31. haftalarda, Dönüşüm Geometrisi'nden önce)
  INSERT INTO public.topics (unit_id, order_no, title, slug, curriculum_code, is_active, order_status)
  VALUES (u5, 2, 'Eşlik ve Benzerlik', 'eslik-ve-benzerlik', 'M.8.3.3', true, 'approved')
  RETURNING id INTO t_id;

  INSERT INTO public.outcomes (topic_id, order_index, code, description, curriculum_year, is_current)
  VALUES (t_id, 1, 'M.8.3.3.1', 'Eşlik ve benzerliği ilişkilendirir, eş ve benzer şekillerin kenar ve açı ilişkilerini belirler.', v_curr_year, true)
  RETURNING id INTO o_id;
  INSERT INTO public.outcome_weeks (outcome_id, start_week, end_week) VALUES (o_id, 30, 31);

  INSERT INTO public.outcomes (topic_id, order_index, code, description, curriculum_year, is_current)
  VALUES (t_id, 2, 'M.8.3.3.2', 'Benzer çokgenlerin benzerlik oranını belirler, bir çokgene eş ve benzer çokgenler oluşturur.', v_curr_year, true)
  RETURNING id INTO o_id;
  INSERT INTO public.outcome_weeks (outcome_id, start_week, end_week) VALUES (o_id, 31, 31);

  -- M.8.3.2. Dönüşüm Geometrisi (Planda 32-33. haftalarda)
  INSERT INTO public.topics (unit_id, order_no, title, slug, curriculum_code, is_active, order_status)
  VALUES (u5, 3, 'Dönüşüm Geometrisi', 'donusum-geometrisi', 'M.8.3.2', true, 'approved')
  RETURNING id INTO t_id;

  INSERT INTO public.outcomes (topic_id, order_index, code, description, curriculum_year, is_current)
  VALUES (t_id, 1, 'M.8.3.2.1', 'Nokta, doğru parçası ve diğer şekillerin öteleme sonucundaki görüntülerini çizer.', v_curr_year, true)
  RETURNING id INTO o_id;
  INSERT INTO public.outcome_weeks (outcome_id, start_week, end_week) VALUES (o_id, 32, 32);

  INSERT INTO public.outcomes (topic_id, order_index, code, description, curriculum_year, is_current)
  VALUES (t_id, 2, 'M.8.3.2.2', 'Nokta, doğru parçası ve diğer şekillerin yansıma sonucu oluşan görüntüsünü oluşturur.', v_curr_year, true)
  RETURNING id INTO o_id;
  INSERT INTO public.outcome_weeks (outcome_id, start_week, end_week) VALUES (o_id, 33, 33);

  INSERT INTO public.outcomes (topic_id, order_index, code, description, curriculum_year, is_current)
  VALUES (t_id, 3, 'M.8.3.2.3', 'Çokgenlerin öteleme ve yansımalar sonucunda ortaya çıkan görüntüsünü oluşturur.', v_curr_year, true)
  RETURNING id INTO o_id;
  INSERT INTO public.outcome_weeks (outcome_id, start_week, end_week) VALUES (o_id, 33, 33);

  -- M.8.3.4. Geometrik Cisimler
  INSERT INTO public.topics (unit_id, order_no, title, slug, curriculum_code, is_active, order_status)
  VALUES (u5, 4, 'Geometrik Cisimler', 'geometrik-cisimler', 'M.8.3.4', true, 'approved')
  RETURNING id INTO t_id;

  INSERT INTO public.outcomes (topic_id, order_index, code, description, curriculum_year, is_current)
  VALUES (t_id, 1, 'M.8.3.4.1', 'Dik prizmaları tanır, temel elemanlarını belirler, inşa eder ve açınımını çizer.', v_curr_year, true)
  RETURNING id INTO o_id;
  INSERT INTO public.outcome_weeks (outcome_id, start_week, end_week) VALUES (o_id, 34, 34);

  INSERT INTO public.outcomes (topic_id, order_index, code, description, curriculum_year, is_current)
  VALUES (t_id, 2, 'M.8.3.4.2', 'Dik dairesel silindirin temel elemanlarını belirler, inşa eder ve açınımını çizer.', v_curr_year, true)
  RETURNING id INTO o_id;
  INSERT INTO public.outcome_weeks (outcome_id, start_week, end_week) VALUES (o_id, 34, 34);

  INSERT INTO public.outcomes (topic_id, order_index, code, description, curriculum_year, is_current)
  VALUES (t_id, 3, 'M.8.3.4.3', 'Dik dairesel silindirin yüzey alanı bağıntısını oluşturur, ilgili problemleri çözer.', v_curr_year, true)
  RETURNING id INTO o_id;
  INSERT INTO public.outcome_weeks (outcome_id, start_week, end_week) VALUES (o_id, 35, 35);

  INSERT INTO public.outcomes (topic_id, order_index, code, description, curriculum_year, is_current)
  VALUES (t_id, 4, 'M.8.3.4.4', 'Dik dairesel silindirin hacim bağıntısını oluşturur; ilgili problemleri çözer.', v_curr_year, true)
  RETURNING id INTO o_id;
  INSERT INTO public.outcome_weeks (outcome_id, start_week, end_week) VALUES (o_id, 35, 35);

  INSERT INTO public.outcomes (topic_id, order_index, code, description, curriculum_year, is_current)
  VALUES (t_id, 5, 'M.8.3.4.5', 'Dik piramidi tanır, temel elemanlarını belirler, inşa eder ve açınımını çizer.', v_curr_year, true)
  RETURNING id INTO o_id;
  INSERT INTO public.outcome_weeks (outcome_id, start_week, end_week) VALUES (o_id, 36, 36);

  INSERT INTO public.outcomes (topic_id, order_index, code, description, curriculum_year, is_current)
  VALUES (t_id, 6, 'M.8.3.4.6', 'Dik koniyi tanır, temel elemanlarını belirler, inşa eder ve açınımını çizer.', v_curr_year, true)
  RETURNING id INTO o_id;
  INSERT INTO public.outcome_weeks (outcome_id, start_week, end_week) VALUES (o_id, 36, 36);

END $$;

COMMIT;
