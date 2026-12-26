-- 20261223_saved_jobs.sql, run by supabase/tests/run.sh: a reader reads and
-- writes only their own saved jobs, and a row must be one the client can read
-- back (a known status, a web link). Names made up.

\set QUIET on
\pset tuples_only on
\pset format unaligned

INSERT INTO auth.users (id, email) VALUES
  ('00000000-0000-0000-0000-000000000001', 'r1@example.com'),
  ('00000000-0000-0000-0000-000000000002', 'r2@example.com');

SET ROLE authenticated;

SELECT set_config('request.jwt.claim.sub', '00000000-0000-0000-0000-000000000001', false) \gset
INSERT INTO user_saved_jobs (job_id, status, title, employer, location, url, updated_at)
  VALUES ('a', 'saved', 'Actuarial Analyst', 'Acme', 'Chicago, IL', 'https://example.com/a', now());
SELECT test.ok((SELECT count(*) FROM user_saved_jobs) = 1, 'a reader saves a posting');
UPDATE user_saved_jobs SET status = 'applied', updated_at = now() WHERE job_id = 'a';
SELECT test.ok((SELECT status FROM user_saved_jobs WHERE job_id = 'a') = 'applied', 'and marks it applied');
SELECT test.fails($$INSERT INTO user_saved_jobs (job_id, status, title, url, updated_at) VALUES ('b', 'maybe', 'X', 'https://example.com', now())$$, 'an unknown status is refused');
SELECT test.fails($$INSERT INTO user_saved_jobs (job_id, status, title, url, updated_at) VALUES ('b', 'saved', 'X', 'javascript:alert(1)', now())$$, 'a link that isn''t a web address is refused');
SELECT test.fails($$INSERT INTO user_saved_jobs (user_id, job_id, status, title, url, updated_at) VALUES ('00000000-0000-0000-0000-000000000002', 'c', 'saved', 'X', 'https://example.com', now())$$, 'a row for another reader is refused');

SELECT set_config('request.jwt.claim.sub', '00000000-0000-0000-0000-000000000002', false) \gset
SELECT test.ok((SELECT count(*) FROM user_saved_jobs) = 0, 'another reader sees none of them');
UPDATE user_saved_jobs SET status = 'removed' WHERE job_id = 'a';
DELETE FROM user_saved_jobs WHERE job_id = 'a';
SELECT set_config('request.jwt.claim.sub', '00000000-0000-0000-0000-000000000001', false) \gset
SELECT test.ok((SELECT status FROM user_saved_jobs WHERE job_id = 'a') = 'applied', 'and can''t change or delete them');
