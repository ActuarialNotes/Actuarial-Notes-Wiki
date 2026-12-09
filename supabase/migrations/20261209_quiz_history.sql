-- Quiz history (Pro): every finished quiz listed, and its results screen
-- opened again (docs/quiz-history.md).
--
-- quiz_sessions and question_responses already hold most of a quiz. What the
-- results screen needs and they don't:
--
--   question_responses.position   the question's place in the quiz, from 0
--                                 (rows of one quiz share one answered_at, so
--                                 their order was lost)
--   quiz_sessions.kind            what was sat: 'session' (Today's session),
--                                 'quiz', 'practice-exam', or 'review' (answers
--                                 banked one at a time by the Tutor, a class or a
--                                 question's page, which the history leaves out)
--   quiz_sessions.sitting         a whole past paper sat as a Practice Exam,
--                                 '<year>' or '<year> <session>'
--   quiz_sessions.points_earned / points_possible
--                                 the score as the results screen prints it, so
--                                 the list never re-reads the question bank
--   concept_level_events.session_id
--                                 the quiz a level change came from, for the
--                                 results screen's Levelled up
--
-- Rows written before this migration keep NULLs: the history lists them by
-- `mode`, scores them from their responses and shows no Levelled up.

ALTER TABLE question_responses
  ADD COLUMN IF NOT EXISTS position int;

ALTER TABLE quiz_sessions
  ADD COLUMN IF NOT EXISTS kind text,
  ADD COLUMN IF NOT EXISTS sitting text,
  ADD COLUMN IF NOT EXISTS points_earned numeric,
  ADD COLUMN IF NOT EXISTS points_possible numeric;

DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM pg_constraint WHERE conname = 'quiz_sessions_kind'
  ) THEN
    ALTER TABLE quiz_sessions
      ADD CONSTRAINT quiz_sessions_kind
      CHECK (kind IS NULL OR kind IN ('session', 'quiz', 'practice-exam', 'review'));
  END IF;
END $$;

-- The history reads one account's quizzes newest first.
CREATE INDEX IF NOT EXISTS quiz_sessions_user_completed_idx
  ON quiz_sessions (user_id, completed_at DESC);

ALTER TABLE concept_level_events
  ADD COLUMN IF NOT EXISTS session_id uuid REFERENCES quiz_sessions(id) ON DELETE SET NULL;

CREATE INDEX IF NOT EXISTS concept_level_events_session_idx
  ON concept_level_events (session_id) WHERE session_id IS NOT NULL;
