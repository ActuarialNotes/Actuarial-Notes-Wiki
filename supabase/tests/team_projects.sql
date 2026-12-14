-- 20261215_team_projects.sql, run by supabase/tests/run.sh: a cohort is
-- invisible to non-members, joining is an invite code, a team edits only its
-- own project, the workspace's files are its own team's, and only the lead
-- mentor records partner review. All names here are made up.

\set QUIET on
\pset tuples_only on
\pset format unaligned

\set ada '00000000-0000-0000-0000-00000000000a'
\set bob '00000000-0000-0000-0000-00000000000b'
\set cat '00000000-0000-0000-0000-00000000000c'
\set lea '00000000-0000-0000-0000-00000000000d'
INSERT INTO auth.users (id, email) VALUES
  (:'ada', 'ada@example.com'), (:'bob', 'bob@example.com'), (:'cat', 'cat@example.com'), (:'lea', 'lea@example.com');

INSERT INTO team_programs (id, name) VALUES ('demo', 'Demo program');
INSERT INTO team_cohorts (id, program_id, term, starts_on, ends_on) VALUES ('demo-w', 'demo', 'Winter', '2027-01-04', '2027-04-30');
INSERT INTO team_projects (id, cohort_id, title, brief) VALUES
  ('one', 'demo-w', 'Project one', '{}'),
  ('two', 'demo-w', 'Project two', '{}');
INSERT INTO team_projects (id, cohort_id, title, brief, release_level) VALUES ('three', 'demo-w', 'Project three', '{}', 'restricted');
INSERT INTO team_invites (code, cohort_id, expires_at, uses_left) VALUES ('JOINME', 'demo-w', now() + interval '7 days', 2);
INSERT INTO team_memberships (user_id, cohort_id, role, display_name) VALUES (:'lea', 'demo-w', 'lead-mentor', 'Lea');

SET ROLE authenticated;

SELECT set_config('request.jwt.claim.sub', :'ada', false) \gset
SELECT test.ok((SELECT count(*) FROM team_projects) = 0, 'a non-member sees no project');
SELECT test.ok(redeem_team_invite('nope-code') IS NULL, 'an unknown code joins nothing');
SELECT test.ok(redeem_team_invite(' joinme ') = 'demo-w', 'a code joins its cohort, case and spaces aside');
SELECT test.ok((SELECT count(*) FROM team_projects) = 3, 'a member sees the cohort''s projects');
UPDATE team_memberships SET project_id = 'one' WHERE user_id = auth.uid();
SELECT test.ok((SELECT project_id FROM team_memberships WHERE user_id = auth.uid()) IS NULL, 'a student cannot assign themselves');

SELECT set_config('request.jwt.claim.sub', :'bob', false) \gset
SELECT test.ok(redeem_team_invite('JOINME') = 'demo-w', 'a second student joins');
SELECT set_config('request.jwt.claim.sub', :'cat', false) \gset
SELECT test.ok(redeem_team_invite('JOINME') IS NULL, 'a used-up code joins nobody');

SELECT set_config('request.jwt.claim.sub', :'lea', false) \gset
UPDATE team_memberships SET project_id = 'one' WHERE user_id = :'ada';
UPDATE team_memberships SET project_id = 'two' WHERE user_id = :'bob';
SELECT test.ok((SELECT count(*) FROM team_memberships WHERE project_id IS NOT NULL) = 2, 'the lead mentor assigns projects');

SELECT set_config('request.jwt.claim.sub', :'ada', false) \gset
INSERT INTO team_task_state (project_id, task_id, status) VALUES ('one', 't1', 'in-progress');
SELECT test.ok((SELECT count(*) FROM team_task_state) = 1, 'a student updates their own project');
SELECT test.fails($$INSERT INTO team_task_state (project_id, task_id, status) VALUES ('two', 't1', 'done')$$, 'but not another team''s');

INSERT INTO team_files (project_id, path, content, size, updated_by) VALUES ('one', 'code/fit.R', 'x <- 1', 6, auth.uid());
SELECT test.fails($$INSERT INTO team_files (project_id, path, content, size, updated_by) VALUES ('two', 'code/a.R', '', 0, auth.uid())$$, 'a student cannot write another team''s workspace');
SELECT test.fails($$INSERT INTO team_files (project_id, path, content, size, updated_by) VALUES ('one', 'data/claims.csv', 'a', 1, auth.uid())$$, 'nothing is kept under data/');
SELECT test.fails($$INSERT INTO team_files (project_id, path, content, size, updated_by) VALUES ('one', 'code/../x', 'a', 1, auth.uid())$$, 'nor a path that climbs out');

INSERT INTO team_deliverables (project_id, deliverable_id, url, status) VALUES ('one', 'memo', 'https://example.org/memo', 'draft');
SELECT test.fails($$UPDATE team_deliverables SET status = 'partner-reviewed' WHERE project_id = 'one'$$, 'a student cannot record partner review');

SELECT set_config('request.jwt.claim.sub', :'bob', false) \gset
SELECT test.ok((SELECT count(*) FROM team_files) = 0, 'another team cannot read the workspace');
SELECT test.ok((SELECT count(*) FROM team_task_state) = 1, 'but sees the team''s task state');

SELECT set_config('request.jwt.claim.sub', :'lea', false) \gset
SELECT test.ok((SELECT count(*) FROM team_files) = 1, 'the lead mentor reads every workspace');
UPDATE team_deliverables SET status = 'partner-reviewed' WHERE project_id = 'one';
SELECT test.ok((SELECT partner_review_by FROM team_deliverables WHERE project_id = 'one') = :'lea', 'the lead mentor records partner review, and who did');
