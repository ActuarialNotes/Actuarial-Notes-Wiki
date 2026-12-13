-- Exam outcomes (roadmap L18, decision D34): how a reader's exam went, asked
-- once on Today after the exam date they set has gone by.
--
-- The app had no record of whether anyone passed, so nothing it says about
-- readiness could be checked against results. A row is written only when the
-- reader answers; the question offers "Rather not say", and asks for no score.
-- Rows are private to the account and read only in aggregate, by the service
-- role (docs/learning-review.md §3.8). The rules for when to ask are
-- quiz/src/lib/examOutcome.ts.

CREATE TABLE IF NOT EXISTS exam_outcomes (
  user_id     uuid        NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  -- The exam_progress key ('P', 'FM', 'CAS-5' …).
  exam_id     text        NOT NULL,
  -- The exam date the reader had set: one row per sitting, so a resit is asked again.
  exam_date   date        NOT NULL,
  outcome     text        NOT NULL,
  -- For 'waiting' (results not out yet): the first day to ask again.
  ask_after   date,
  answered_at timestamptz NOT NULL DEFAULT now(),

  PRIMARY KEY (user_id, exam_id, exam_date),
  CONSTRAINT exam_outcomes_outcome CHECK (outcome IN ('passed', 'not-passed', 'did-not-sit', 'rather-not-say', 'waiting')),
  CONSTRAINT exam_outcomes_exam_length CHECK (char_length(exam_id) BETWEEN 1 AND 40)
);

ALTER TABLE exam_outcomes ENABLE ROW LEVEL SECURITY;

-- A reader writes, reads, changes ("waiting" becomes an answer) and deletes
-- their own rows; deleting the account removes them (ON DELETE CASCADE).
DROP POLICY IF EXISTS "users insert own exam outcomes" ON exam_outcomes;
CREATE POLICY "users insert own exam outcomes"
  ON exam_outcomes FOR INSERT
  WITH CHECK (auth.uid() = user_id);

DROP POLICY IF EXISTS "users read own exam outcomes" ON exam_outcomes;
CREATE POLICY "users read own exam outcomes"
  ON exam_outcomes FOR SELECT
  USING (auth.uid() = user_id);

DROP POLICY IF EXISTS "users update own exam outcomes" ON exam_outcomes;
CREATE POLICY "users update own exam outcomes"
  ON exam_outcomes FOR UPDATE
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

DROP POLICY IF EXISTS "users delete own exam outcomes" ON exam_outcomes;
CREATE POLICY "users delete own exam outcomes"
  ON exam_outcomes FOR DELETE
  USING (auth.uid() = user_id);
