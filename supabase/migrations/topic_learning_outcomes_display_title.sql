-- Öğrenme çıktılarının öğrenci arayüzünde kısa/anlaşılır konu başlığı olarak
-- gösterilebilmesi için isteğe bağlı display_title kolonu.
ALTER TABLE public.topic_learning_outcomes
  ADD COLUMN IF NOT EXISTS display_title text;

-- Örnek pilot: 9. Sınıf Biyoloji, 1. Ünite 1. Konu (topic_id = 965: Yaşam Bilimi: Biyoloji)
UPDATE public.topic_learning_outcomes
SET display_title = CASE code
  WHEN 'BİY.9.1.1' THEN 'Biyolojinin Önemi ve Tarihsel Dönüm Noktaları'
  WHEN 'BİY.9.1.2' THEN 'Bilim ve Bilimin Doğası'
  WHEN 'BİY.9.1.3' THEN 'Bilimsel Yöntem Basamakları ve Bilim Etiği'
  WHEN 'BİY.9.1.4' THEN 'Canlıların Ortak Özellikleri ve Virüsler'
  ELSE display_title
END
WHERE topic_id = 965;
