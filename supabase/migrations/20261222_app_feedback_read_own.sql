-- You › Your reports lists the feedback a reader sent with Send feedback
-- (quiz/src/hooks/useMyFeedback.ts), beside their content reports. A reader
-- may read their own rows and nobody else's; a visitor's (user_id null) are
-- read by no one but the maintainer, with the service role. Still no UPDATE
-- or DELETE from the client.

DROP POLICY IF EXISTS "readers read their own feedback" ON app_feedback;
CREATE POLICY "readers read their own feedback"
  ON app_feedback FOR SELECT
  TO authenticated
  USING (user_id IS NOT NULL AND user_id = auth.uid());

CREATE INDEX IF NOT EXISTS app_feedback_user_idx
  ON app_feedback (user_id, created_at DESC) WHERE user_id IS NOT NULL;
