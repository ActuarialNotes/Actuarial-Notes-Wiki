-- Pro extended by hand: the maintainer gives an account more Pro time, most
-- often "through your next exam sitting" (docs/pro-extensions.md). The
-- extension itself is a write to user_subscriptions.current_period_end; this
-- table is its record, and what tells the reader it happened:
--
--   - Today shows a notice for the newest row the reader hasn't dismissed
--     (`seen_at` null), and Settings' Pro sheet says what the time was for;
--   - `emailed_at` is set once the edge function's email went out.
--
-- Written only by the `extend-pro` edge function (service role). A reader can
-- read their own rows and mark one seen, through mark_pro_extension_seen; there
-- is no INSERT, UPDATE or DELETE policy.

CREATE TABLE IF NOT EXISTS pro_extensions (
  id            uuid        PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id       uuid        NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  previous_end  timestamptz,
  new_end       timestamptz NOT NULL,
  -- The last day of Pro as a calendar date, what every screen and the email
  -- print. `new_end` is the end of that day anywhere on earth (UTC-12), so no
  -- reader loses the day, which is why it can't be printed as a date itself.
  through_date  date        NOT NULL,
  -- The exam (an exam_progress key) and the sitting the time covers, when it
  -- was given for one. Null for an extension given for another reason.
  exam_id       text,
  sitting_start date,
  sitting_end   date,
  -- A line from the maintainer, shown to the reader as written. Optional.
  note          text        CHECK (note IS NULL OR char_length(note) <= 280),
  created_at    timestamptz NOT NULL DEFAULT now(),
  emailed_at    timestamptz,
  seen_at       timestamptz
);

CREATE INDEX IF NOT EXISTS pro_extensions_user_idx ON pro_extensions (user_id, created_at DESC);

ALTER TABLE pro_extensions ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "users can read their own pro extensions" ON pro_extensions;
CREATE POLICY "users can read their own pro extensions"
  ON pro_extensions FOR SELECT
  USING (auth.uid() = user_id);

-- Dismissing the notice: the one column a reader may set, on their own row.
CREATE OR REPLACE FUNCTION mark_pro_extension_seen(p_id uuid)
RETURNS void
LANGUAGE sql
SECURITY DEFINER
SET search_path = public
AS $$
  UPDATE pro_extensions
     SET seen_at = now()
   WHERE id = p_id
     AND user_id = auth.uid()
     AND seen_at IS NULL;
$$;

REVOKE ALL ON FUNCTION mark_pro_extension_seen(uuid) FROM PUBLIC;
GRANT EXECUTE ON FUNCTION mark_pro_extension_seen(uuid) TO authenticated;
