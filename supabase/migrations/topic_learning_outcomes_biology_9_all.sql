-- 9. Sınıf Biyoloji kalan 3 konunun (966, 967, 970) öğrenme çıktıları için
-- öğrenci dostu kısa konu başlıkları (display_title).
UPDATE public.topic_learning_outcomes
SET display_title = CASE code
  -- 1. Ünite 2. Konu: Temel Bileşenler (966)
  WHEN 'BİY.9.1.5' THEN 'İnorganik Moleküller (Su ve Mineraller)'
  WHEN 'BİY.9.1.6' THEN 'Organik Moleküller'
  WHEN 'BİY.9.1.7' THEN 'Besinlerde Karbohidrat, Lipit ve Protein Tayini'
  WHEN 'BİY.9.1.8' THEN 'Enzimler ve Çalışma Koşulları'
  -- 2. Ünite 1. Konu: Hücrenin Organizasyonu (967)
  WHEN 'BİY.9.2.1' THEN 'Hücre Yapısı ve Organeller'
  WHEN 'BİY.9.2.2' THEN 'Hücre Zarından Madde Geçişleri'
  WHEN 'BİY.9.2.3' THEN 'Pasif Taşıma ve Ozmoz Deneyleri'
  -- 2. Ünite 2. Konu: Sınıflandırma ve Biyoçeşitlilik (970)
  WHEN 'BİY.9.2.4' THEN 'Canlıların Sınıflandırılması ve İkili Adlandırma'
  WHEN 'BİY.9.2.5' THEN 'Üç Üst Âlem (Domain) ve Canlı Âlemleri'
  WHEN 'BİY.9.2.6' THEN 'Biyoçeşitlilik ve Türkiye''nin Biyolojik Zenginliği'
  ELSE display_title
END
WHERE topic_id IN (966, 967, 970);
