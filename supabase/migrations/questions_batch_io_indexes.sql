-- Optimize questions & batch claiming queries to eliminate full sequential scans
-- and reduce CPU / Disk I/O overhead.

CREATE INDEX IF NOT EXISTS idx_questions_topic_active_type
  ON public.questions (topic_id, is_active, question_type_id, id);

CREATE INDEX IF NOT EXISTS idx_questions_section_id
  ON public.questions (section_id)
  WHERE section_id IS NOT NULL;

CREATE INDEX IF NOT EXISTS idx_questions_topic_general
  ON public.questions (topic_id)
  WHERE section_id IS NULL;

CREATE INDEX IF NOT EXISTS idx_questions_svg_pending
  ON public.questions (id)
  WHERE svg_prompt IS NOT NULL AND svg_content IS NULL;

CREATE INDEX IF NOT EXISTS idx_ai_topic_question_batches_status
  ON public.ai_topic_question_batches (status, round_no, started_at);

ANALYZE public.questions;
ANALYZE public.ai_topic_question_batches;
