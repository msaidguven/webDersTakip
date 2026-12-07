-- Öğretmen Bulut Soru Paketleri (2026-12-07).
-- Öğretmen sınıf -> ders -> ünite -> konu seçerek tüm soru tiplerinden (çoktan seçmeli,
-- klasik, boşluk doldurma, eşleştirme) karışık paketler oluşturur; telefonda seçtiği
-- sorular hesabında saklanır ve PC'de açtığında anında geri gelir.

CREATE TABLE IF NOT EXISTS public.teacher_question_sets (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  teacher_id uuid NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  title text NOT NULL DEFAULT 'Yeni Soru Paketi',
  grade_name text,
  lesson_name text,
  question_ids integer[] NOT NULL DEFAULT '{}',
  created_at timestamp with time zone NOT NULL DEFAULT now(),
  updated_at timestamp with time zone NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_teacher_question_sets_teacher_updated
  ON public.teacher_question_sets (teacher_id, updated_at DESC);

ALTER TABLE public.teacher_question_sets ENABLE ROW LEVEL SECURITY;
-- Okuma ve yazma API rotaları (getTeacherAccess + service_role) üzerinden yapılır.
