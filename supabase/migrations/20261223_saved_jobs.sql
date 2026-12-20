-- Saved and Applied on Jobs (docs/jobs.md, "Saved and Applied"): the postings a
-- reader keeps and the ones they say they applied to, so the list follows them
-- to another device. lib/jobsSaved.ts is the client half; hooks/useSavedJobs.ts
-- pulls, merges and writes.
--
-- One row a posting. `status` 'removed' is a tombstone: taking a posting off
-- the list on one device has to reach the others, or a device that still had
-- it would put it back. Two copies are joined row by row, the later
-- `updated_at` winning, so the client sets `updated_at` itself rather than the
-- server stamping it.
--
-- The title, employer, place and link are the facts the feed already sends
-- (docs/jobs.md, "What is kept of a posting"), kept here so a posting that has
-- left the feed still shows under Saved. Never a description.
--
-- Nothing here is spendable or shared, so the reader owns their rows under RLS.

CREATE TABLE IF NOT EXISTS user_saved_jobs (
  user_id    uuid        NOT NULL DEFAULT auth.uid() REFERENCES auth.users (id) ON DELETE CASCADE,
  job_id     text        NOT NULL CHECK (length(job_id) BETWEEN 1 AND 200),
  status     text        NOT NULL CHECK (status IN ('saved', 'applied', 'removed')),
  title      text        NOT NULL CHECK (length(title) <= 300),
  employer   text                 CHECK (length(employer) <= 300),
  location   text                 CHECK (length(location) <= 300),
  url        text        NOT NULL CHECK (url ~ '^https?://' AND length(url) <= 2000),
  updated_at timestamptz NOT NULL,
  PRIMARY KEY (user_id, job_id)
);

ALTER TABLE user_saved_jobs ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "own saved jobs" ON user_saved_jobs;
CREATE POLICY "own saved jobs" ON user_saved_jobs FOR ALL TO authenticated
  USING (user_id = auth.uid()) WITH CHECK (user_id = auth.uid());

GRANT SELECT, INSERT, UPDATE, DELETE ON user_saved_jobs TO authenticated;
