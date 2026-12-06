-- 5. Sınıf Matematik çoklu öğrenme çıktılı konular (784, 785, 786, 787, 788) için
-- öğrenci dostu kısa konu başlıkları (display_title).
UPDATE public.topic_learning_outcomes
SET display_title = CASE code
  -- Geometrik Şekiller (785)
  WHEN 'MAT.5.3.1' THEN 'Temel Geometrik Kavramlar ve Çizim Araçları'
  WHEN 'MAT.5.3.2' THEN 'Temel Geometrik Çizimler'
  WHEN 'MAT.5.3.3' THEN 'Açı Ölçme ve Açı Türleri'
  WHEN 'MAT.5.3.4' THEN 'Doğruların Birbirine Göre Durumları ve Açılar'
  WHEN 'MAT.5.3.5' THEN 'Çokgenler ve Temel Elemanları'
  WHEN 'MAT.5.3.6' THEN 'Çokgenlerin Özellikleri'
  WHEN 'MAT.5.3.7' THEN 'Üçgen Çeşitleri ve Çemberle Üçgen İnşası'
  -- Geometrik Nicelikler (786)
  WHEN 'MAT.5.4.1' THEN 'Dikdörtgenin Çevre Uzunluğu'
  WHEN 'MAT.5.4.2' THEN 'Dikdörtgenin Alanı'
  WHEN 'MAT.5.4.3' THEN 'Dikdörtgende Çevre ve Alan İlişkisi'
  WHEN 'MAT.5.4.4' THEN 'Çevre ve Alan Problemleri'
  -- İstatistiksel Araştırma Süreci (787)
  WHEN 'MAT.5.5.1' THEN 'Kategorik Veri Toplama ve Görselleştirme'
  WHEN 'MAT.5.5.2' THEN 'Veri Analizi ve İstatistik Okuryazarlığı'
  -- İşlemlerle Cebirsel Düşünme (784)
  WHEN 'MAT.5.2.1' THEN 'Eşitliğin Korunumu ve İşlem Özellikleri'
  WHEN 'MAT.5.2.2' THEN 'İşlem Önceliği ve Üslü İfadeler'
  WHEN 'MAT.5.2.3' THEN 'Sayı ve Şekil Örüntüleri'
  WHEN 'MAT.5.2.4' THEN 'Temel Aritmetik İşlemler ve Algoritma'
  -- Veriden Olasılığa (788)
  WHEN 'MAT.5.6.1' THEN 'Olasılık Spektrumu (İmkânsızdan Kesine)'
  WHEN 'MAT.5.6.2' THEN 'Az ve Çok Olasılıklı Olaylar'
  ELSE display_title
END
WHERE topic_id IN (784, 785, 786, 787, 788);
