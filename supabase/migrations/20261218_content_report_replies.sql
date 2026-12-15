-- Content reports: a reply, then the reader's choice to publish (docs/verification.md,
-- "The reader's write path").
--
-- Until now a reader agreed to publish a report before anyone had read it, and
-- nobody ever answered. Now a report is private when it is sent. An admin reads
-- it, says what was done and replies; the reply reaches the reader in the app
-- (You › Your reports) and by email (the `report-reply` edge function). If the
-- admin asks, the reader then chooses: publish with their name, publish
-- anonymously, or keep it private. Only a report the reader chose to publish is
-- copied into the page's public fact-check log by `scripts/sync_reports.py`.
--
-- `reporter_name` now always holds the name the reader would be credited by (it
-- was null for an anonymous report); whether it is used is `publish_choice`.
--
-- Who may reply: the accounts listed in `report_admins`, by email, written by the
-- service role only. Every admin action goes through a SECURITY DEFINER function
-- that checks the list; there is still no UPDATE policy on the table, so a reader
-- can change their own report only through `choose_report_publication` and
-- `mark_report_reply_seen`.

ALTER TABLE content_reports
  ADD COLUMN IF NOT EXISTS outcome           text,
  ADD COLUMN IF NOT EXISTS reply             text,
  ADD COLUMN IF NOT EXISTS replied_at        timestamptz,
  ADD COLUMN IF NOT EXISTS ask_publish       boolean NOT NULL DEFAULT false,
  ADD COLUMN IF NOT EXISTS publish_choice    text,
  ADD COLUMN IF NOT EXISTS publish_chosen_at timestamptz,
  ADD COLUMN IF NOT EXISTS reply_seen_at     timestamptz,
  ADD COLUMN IF NOT EXISTS reply_emailed_at  timestamptz;

ALTER TABLE content_reports DROP CONSTRAINT IF EXISTS content_reports_outcome;
ALTER TABLE content_reports ADD CONSTRAINT content_reports_outcome CHECK (
  outcome IS NULL OR outcome IN ('fixed', 'not a mistake', 'need detail', 'looking into it')
);
ALTER TABLE content_reports DROP CONSTRAINT IF EXISTS content_reports_reply_length;
ALTER TABLE content_reports ADD CONSTRAINT content_reports_reply_length CHECK (
  reply IS NULL OR char_length(reply) BETWEEN 1 AND 4000
);
ALTER TABLE content_reports DROP CONSTRAINT IF EXISTS content_reports_publish_choice;
ALTER TABLE content_reports ADD CONSTRAINT content_reports_publish_choice CHECK (
  publish_choice IS NULL OR publish_choice IN ('named', 'anon', 'private')
);

-- A report sent before this change was sent with the reader's consent to
-- publish it as shown: named if it carried a name, anonymous if not. (Run once,
-- when the migration is applied, so it reaches only the reports already there.)
UPDATE content_reports
   SET publish_choice = CASE WHEN reporter_name IS NULL THEN 'anon' ELSE 'named' END,
       publish_chosen_at = created_at
 WHERE publish_choice IS NULL AND replied_at IS NULL;

-- The sync's query, now: chosen for publishing and not yet copied.
DROP INDEX IF EXISTS content_reports_unsynced_idx;
CREATE INDEX IF NOT EXISTS content_reports_unsynced_idx
  ON content_reports (content_path, created_at)
  WHERE synced_to_log = false AND publish_choice IN ('named', 'anon');

CREATE TABLE IF NOT EXISTS report_admins (
  email      text PRIMARY KEY CHECK (email = lower(email)),
  created_at timestamptz NOT NULL DEFAULT now()
);
ALTER TABLE report_admins ENABLE ROW LEVEL SECURITY;
-- No policy: only the service role and the functions below read it.

INSERT INTO report_admins (email) VALUES ('jordan@actuarialnotes.com')
ON CONFLICT (email) DO NOTHING;

-- Whether the signed-in account may read and reply to every report.
CREATE OR REPLACE FUNCTION is_report_admin() RETURNS boolean
LANGUAGE sql STABLE SECURITY DEFINER SET search_path = public AS $$
  SELECT auth.uid() IS NOT NULL AND EXISTS (
    SELECT 1 FROM report_admins a
    JOIN auth.users u ON lower(u.email) = a.email
    WHERE u.id = auth.uid()
  )
$$;
REVOKE ALL ON FUNCTION is_report_admin() FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION is_report_admin() TO authenticated;

-- Every report, newest first, for an admin. Never the reporter's account or email.
CREATE OR REPLACE FUNCTION admin_list_reports()
RETURNS TABLE (
  id uuid, content_path text, severity text, body text, reporter_name text,
  created_at timestamptz, synced_to_log boolean, outcome text, reply text,
  replied_at timestamptz, ask_publish boolean, publish_choice text,
  publish_chosen_at timestamptz, reply_emailed_at timestamptz, has_account boolean
)
LANGUAGE plpgsql STABLE SECURITY DEFINER SET search_path = public AS $$
BEGIN
  IF NOT is_report_admin() THEN
    RAISE EXCEPTION 'not allowed' USING ERRCODE = '42501';
  END IF;
  RETURN QUERY
    SELECT r.id, r.content_path, r.severity, r.body, r.reporter_name, r.created_at,
           r.synced_to_log, r.outcome, r.reply, r.replied_at, r.ask_publish,
           r.publish_choice, r.publish_chosen_at, r.reply_emailed_at, r.user_id IS NOT NULL
      FROM content_reports r
     ORDER BY r.created_at DESC
     LIMIT 500;
END
$$;
REVOKE ALL ON FUNCTION admin_list_reports() FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION admin_list_reports() TO authenticated;

-- An admin's reply. Replying again replaces it and asks the reader afresh to
-- read it; a choice the reader has already made stands.
CREATE OR REPLACE FUNCTION admin_reply_report(
  p_id uuid, p_outcome text, p_reply text, p_ask_publish boolean
) RETURNS void
LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
BEGIN
  IF NOT is_report_admin() THEN
    RAISE EXCEPTION 'not allowed' USING ERRCODE = '42501';
  END IF;
  UPDATE content_reports
     SET outcome = p_outcome,
         reply = nullif(btrim(p_reply), ''),
         replied_at = now(),
         ask_publish = coalesce(p_ask_publish, false),
         reply_seen_at = NULL,
         reply_emailed_at = NULL
   WHERE id = p_id;
  IF NOT FOUND THEN
    RAISE EXCEPTION 'no such report' USING ERRCODE = 'P0002';
  END IF;
END
$$;
REVOKE ALL ON FUNCTION admin_reply_report(uuid, text, text, boolean) FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION admin_reply_report(uuid, text, text, boolean) TO authenticated;

-- The reader's choice, on their own report, once it has a reply that asks.
-- A report already copied into the log can't be taken back out of git, so its
-- choice is final.
CREATE OR REPLACE FUNCTION choose_report_publication(p_id uuid, p_choice text) RETURNS void
LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
BEGIN
  IF p_choice NOT IN ('named', 'anon', 'private') THEN
    RAISE EXCEPTION 'unknown choice' USING ERRCODE = '22023';
  END IF;
  UPDATE content_reports
     SET publish_choice = CASE
           WHEN p_choice = 'named' AND reporter_name IS NULL THEN 'anon'
           ELSE p_choice END,
         publish_chosen_at = now(),
         reply_seen_at = coalesce(reply_seen_at, now())
   WHERE id = p_id
     AND user_id = auth.uid()
     AND replied_at IS NOT NULL
     AND ask_publish
     AND NOT synced_to_log;
  IF NOT FOUND THEN
    RAISE EXCEPTION 'this report can''t be changed' USING ERRCODE = '42501';
  END IF;
END
$$;
REVOKE ALL ON FUNCTION choose_report_publication(uuid, text) FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION choose_report_publication(uuid, text) TO authenticated;

-- The reader has read the reply: it stops counting as new on You.
CREATE OR REPLACE FUNCTION mark_report_reply_seen(p_id uuid) RETURNS void
LANGUAGE sql SECURITY DEFINER SET search_path = public AS $$
  UPDATE content_reports SET reply_seen_at = now()
   WHERE id = p_id AND user_id = auth.uid() AND replied_at IS NOT NULL AND reply_seen_at IS NULL
$$;
REVOKE ALL ON FUNCTION mark_report_reply_seen(uuid) FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION mark_report_reply_seen(uuid) TO authenticated;
