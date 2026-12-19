-- 20261218_content_report_replies.sql, run by supabase/tests/run.sh: only an
-- admin reads every report and replies; a reader chooses on their own report,
-- and only once its reply asks; nobody else can. All names here are made up.

\set QUIET on
\pset tuples_only on
\pset format unaligned

\set ada '00000000-0000-0000-0000-00000000000a'
\set bob '00000000-0000-0000-0000-00000000000b'
\set boss '00000000-0000-0000-0000-00000000000f'
INSERT INTO auth.users (id, email) VALUES
  (:'ada', 'ada@example.com'), (:'bob', 'bob@example.com'), (:'boss', 'Boss@Example.com');
INSERT INTO report_admins (email) VALUES ('boss@example.com');

INSERT INTO content_reports (id, content_path, user_id, reporter_name, body, severity) VALUES
  ('10000000-0000-0000-0000-000000000001', 'questions/exam-pa/pa-an-001.md', :'ada', 'Ada', 'Doesn''t make sense', 'wrong answer'),
  ('10000000-0000-0000-0000-000000000002', 'Concepts/Ratemaking.md', :'bob', NULL, 'Out of date', 'outdated');

SET ROLE authenticated;

-- A reader.
SELECT set_config('request.jwt.claim.sub', :'ada', false) \gset
SELECT test.ok(NOT is_report_admin(), 'a reader is not an admin');
SELECT test.fails('SELECT * FROM admin_list_reports()', 'a reader cannot list every report');
SELECT test.fails($$SELECT admin_reply_report('10000000-0000-0000-0000-000000000001', 'fixed', 'x', true)$$, 'a reader cannot reply');
SELECT test.fails($$SELECT choose_report_publication('10000000-0000-0000-0000-000000000001', 'anon')$$, 'no choice before a reply asks');
SELECT test.ok((SELECT count(*) FROM content_reports) = 1, 'a reader sees only their own report');

-- The admin, matched by email whatever its case.
SELECT set_config('request.jwt.claim.sub', :'boss', false) \gset
SELECT test.ok(is_report_admin(), 'a listed email is an admin');
SELECT test.ok((SELECT count(*) FROM admin_list_reports()) = 2, 'an admin lists every report');
SELECT test.fails($$SELECT admin_reply_report('10000000-0000-0000-0000-000000000001', 'made up', 'x', true)$$, 'an unknown outcome is refused');
SELECT admin_reply_report('10000000-0000-0000-0000-000000000001', 'fixed', '  Added the step.  ', true);
SELECT admin_reply_report('10000000-0000-0000-0000-000000000002', 'not a mistake', 'Still current.', false);
SELECT test.ok((SELECT reply FROM admin_list_reports() WHERE id = '10000000-0000-0000-0000-000000000001') = 'Added the step.', 'the reply is saved, trimmed');

-- Another reader can't touch Ada's report.
SELECT set_config('request.jwt.claim.sub', :'bob', false) \gset
SELECT test.fails($$SELECT choose_report_publication('10000000-0000-0000-0000-000000000001', 'named')$$, 'nobody chooses on another reader''s report');
SELECT test.fails($$SELECT choose_report_publication('10000000-0000-0000-0000-000000000002', 'anon')$$, 'no choice when the reply did not ask');

-- Ada reads the reply and chooses.
SELECT set_config('request.jwt.claim.sub', :'ada', false) \gset
SELECT test.ok((SELECT reply_seen_at IS NULL FROM content_reports), 'the reply is new');
SELECT mark_report_reply_seen('10000000-0000-0000-0000-000000000001');
SELECT test.ok((SELECT reply_seen_at IS NOT NULL FROM content_reports), 'opening it reads it');
SELECT test.fails($$SELECT choose_report_publication('10000000-0000-0000-0000-000000000001', 'everyone')$$, 'an unknown choice is refused');
SELECT choose_report_publication('10000000-0000-0000-0000-000000000001', 'named');
SELECT test.ok((SELECT publish_choice FROM content_reports) = 'named', 'the choice is saved');
SELECT choose_report_publication('10000000-0000-0000-0000-000000000001', 'private');
SELECT test.ok((SELECT publish_choice FROM content_reports) = 'private', 'the answer can change');
UPDATE content_reports SET synced_to_log = true, publish_choice = 'anon';
SELECT test.ok((SELECT publish_choice FROM content_reports) = 'private', 'a reader cannot update the row directly');

-- Once in git, the choice is final.
RESET ROLE;
UPDATE content_reports SET synced_to_log = true, publish_choice = 'anon' WHERE id = '10000000-0000-0000-0000-000000000001';
SET ROLE authenticated;
SELECT set_config('request.jwt.claim.sub', :'ada', false) \gset
SELECT test.fails($$SELECT choose_report_publication('10000000-0000-0000-0000-000000000001', 'private')$$, 'a report in the log can''t be taken back');

-- A name is published only if there is one.
RESET ROLE;
UPDATE content_reports SET ask_publish = true WHERE id = '10000000-0000-0000-0000-000000000002';
SET ROLE authenticated;
SELECT set_config('request.jwt.claim.sub', :'bob', false) \gset
SELECT choose_report_publication('10000000-0000-0000-0000-000000000002', 'named');
SELECT test.ok((SELECT publish_choice FROM content_reports) = 'anon', 'with no name to credit, named reads as anonymous');

-- Nobody signed in.
RESET ROLE;
SET ROLE anon;
SELECT set_config('request.jwt.claim.sub', '', false) \gset
SELECT test.fails('SELECT * FROM admin_list_reports()', 'a visitor cannot list reports');
