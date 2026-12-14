-- Send feedback (quiz/src/components/feedback/FeedbackSheet.tsx): a reader's
-- message about the app, from any page, saved without a mail app.
--
-- Anyone may write one, a visitor too (user_id null): asking a reader to sign
-- in first is the friction this replaces. Nobody may read, edit or delete a
-- row from the client; the maintainer reads them with the service role.

CREATE TABLE IF NOT EXISTS app_feedback (
  id         uuid        PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id    uuid        REFERENCES auth.users(id) ON DELETE SET NULL,
  kind       text        NOT NULL,
  body       text        NOT NULL,
  -- The path the message was sent from, never its query (lib/feedback.ts).
  page       text,
  -- A visitor's address for a reply; an account is answered at its own.
  reply_to   text,
  created_at timestamptz NOT NULL DEFAULT now(),
  handled    boolean     NOT NULL DEFAULT false,

  CONSTRAINT app_feedback_kind CHECK (kind IN ('problem', 'idea', 'praise')),
  CONSTRAINT app_feedback_body_length CHECK (char_length(body) BETWEEN 1 AND 4000),
  CONSTRAINT app_feedback_page_length CHECK (page IS NULL OR char_length(page) <= 300),
  CONSTRAINT app_feedback_reply_length CHECK (reply_to IS NULL OR char_length(reply_to) <= 254)
);

CREATE INDEX IF NOT EXISTS app_feedback_unhandled_idx
  ON app_feedback (created_at DESC) WHERE handled = false;

ALTER TABLE app_feedback ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "anyone can send feedback" ON app_feedback;
CREATE POLICY "anyone can send feedback"
  ON app_feedback FOR INSERT
  TO anon, authenticated
  WITH CHECK (
    (user_id IS NULL OR user_id = auth.uid())
    AND handled = false
    AND (auth.uid() IS NULL OR reply_to IS NULL)
  );
