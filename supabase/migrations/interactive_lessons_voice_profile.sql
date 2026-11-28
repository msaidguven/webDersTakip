-- Etkileşimli derslerin hangi ses tonu/profiliyle üretildiğini takip etmek için voice_profile sütunu.
-- Mevcut üretilmiş sesli dersler (2026-11-29 öncesi) eski SSML profili ('emel-pitch12-rate6') ile işaretlenir;
-- bundan sonra üretilen yeni dersler yalın doğal profil ('emel-plain') olarak kaydedilir.
ALTER TABLE public.interactive_lessons
  ADD COLUMN IF NOT EXISTS voice_profile text;

UPDATE public.interactive_lessons
SET voice_profile = 'emel-pitch12-rate6'
WHERE voice_done = true
  AND voice_profile IS NULL;
