-- 20261215_team_projects.sql, run by supabase/tests/run.sh: a cohort is
-- invisible to non-members, joining is an invite code, a team edits only its
-- own project, the workspace's files are its own team's, and only the lead
-- mentor records partner review. Phase 2 (20261216): each record the team
-- edits in the app, who can write it and who can't. All names here are made up.

\set QUIET on
\pset tuples_only on
\pset format unaligned

\set ada '00000000-0000-0000-0000-00000000000a'
\set bob '00000000-0000-0000-0000-00000000000b'
\set cat '00000000-0000-0000-0000-00000000000c'
\set lea '00000000-0000-0000-0000-00000000000d'
\set tim '00000000-0000-0000-0000-00000000000e'
INSERT INTO auth.users (id, email) VALUES
  (:'ada', 'ada@example.com'), (:'bob', 'bob@example.com'), (:'cat', 'cat@example.com'), (:'lea', 'lea@example.com'), (:'tim', 'tim@example.com');

INSERT INTO team_programs (id, name) VALUES ('demo', 'Demo program');
INSERT INTO team_cohorts (id, program_id, term, starts_on, ends_on) VALUES ('demo-w', 'demo', 'Winter', '2027-01-04', '2027-04-30');
INSERT INTO team_projects (id, cohort_id, title, brief) VALUES
  ('one', 'demo-w', 'Project one', '{}'),
  ('two', 'demo-w', 'Project two', '{}');
INSERT INTO team_projects (id, cohort_id, title, brief, release_level) VALUES ('three', 'demo-w', 'Project three', '{}', 'restricted');
INSERT INTO team_invites (code, cohort_id, expires_at, uses_left) VALUES ('JOINME', 'demo-w', now() + interval '7 days', 2);
INSERT INTO team_memberships (user_id, cohort_id, role, display_name) VALUES (:'lea', 'demo-w', 'lead-mentor', 'Lea');
INSERT INTO team_memberships (user_id, cohort_id, project_id, role, display_name) VALUES (:'tim', 'demo-w', 'one', 'team-mentor', 'Tim');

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
SELECT test.ok((SELECT count(*) FROM team_memberships WHERE project_id IS NOT NULL) = 3, 'the lead mentor assigns projects');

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

-- ---------------------------------------------------------------------------
-- Phase 2: the team's edits

-- Tasks: the team moves its own, names who is on one, and the database
-- records who changed it.
SELECT set_config('request.jwt.claim.sub', :'ada', false) \gset
INSERT INTO team_task_state (project_id, task_id, status, assignees) VALUES ('one', 't2', 'in-progress', ARRAY[:'ada'])
  ON CONFLICT (project_id, task_id) DO UPDATE SET status = excluded.status, assignees = excluded.assignees;
SELECT test.ok((SELECT updated_by FROM team_task_state WHERE project_id = 'one' AND task_id = 't2') = :'ada', 'a student moves a task, and the change is theirs');
UPDATE team_task_state SET status = 'done' WHERE project_id = 'one' AND task_id = 't1';
SELECT test.ok((SELECT status FROM team_task_state WHERE project_id = 'one' AND task_id = 't1') = 'done', 'and moves it again');
SELECT test.fails(format($$UPDATE team_task_state SET assignees = ARRAY[%L] WHERE project_id = 'one' AND task_id = 't2'$$, :'bob'), 'an assignee must be on the team');
SELECT set_config('request.jwt.claim.sub', :'bob', false) \gset
UPDATE team_task_state SET status = 'dropped' WHERE project_id = 'one';
SELECT test.ok((SELECT count(*) FROM team_task_state WHERE project_id = 'one' AND status = 'dropped') = 0, 'another team cannot move the tasks');

-- Weekly updates: one a week, named by the author's membership; the cohort reads it.
SELECT set_config('request.jwt.claim.sub', :'ada', false) \gset
INSERT INTO team_updates (project_id, author_id, author, week_of, done, next, blockers)
  VALUES ('one', auth.uid(), 'Someone else', '2027-01-18', 'Counted', 'Cost', 'Waiting on data');
SELECT test.ok((SELECT author FROM team_updates WHERE project_id = 'one') = 'ada', 'a student posts the week''s update, under their own name');
SELECT test.fails($$INSERT INTO team_updates (project_id, author_id, week_of) VALUES ('one', auth.uid(), '2027-01-18')$$, 'one update a week');
SELECT test.fails($$INSERT INTO team_updates (project_id, author_id, week_of) VALUES ('one', auth.uid(), '2027-01-20')$$, 'dated by the Monday its week starts');
UPDATE team_updates SET blockers = '', week_of = '2027-01-25' WHERE project_id = 'one';
SELECT test.ok((SELECT blockers = '' AND week_of = '2027-01-18' FROM team_updates WHERE project_id = 'one'), 'its author edits it, but not its week');
SELECT set_config('request.jwt.claim.sub', :'bob', false) \gset
SELECT test.fails($$INSERT INTO team_updates (project_id, author_id, week_of) VALUES ('one', auth.uid(), '2027-01-25')$$, 'another team cannot post one');
UPDATE team_updates SET done = 'Nothing' WHERE project_id = 'one';
SELECT test.ok((SELECT done FROM team_updates WHERE project_id = 'one') = 'Counted', 'nor edit one');
SELECT test.ok((SELECT count(*) FROM team_updates) = 1, 'but reads it');
SELECT set_config('request.jwt.claim.sub', :'tim', false) \gset
UPDATE team_updates SET done = 'Nothing' WHERE project_id = 'one';
SELECT test.ok((SELECT done FROM team_updates WHERE project_id = 'one') = 'Counted', 'a mentor reads it and leaves it as posted');

-- Deliverables: a mentor marks one mentor reviewed, and a new link after a
-- review sends it back to draft.
SELECT set_config('request.jwt.claim.sub', :'ada', false) \gset
UPDATE team_deliverables SET url = 'https://example.org/memo-v2' WHERE project_id = 'one';
SELECT test.ok((SELECT status = 'draft' AND partner_review_by IS NULL FROM team_deliverables WHERE project_id = 'one'), 'a new link after the partner''s review goes back to draft');
SELECT test.fails($$UPDATE team_deliverables SET status = 'mentor-reviewed' WHERE project_id = 'one'$$, 'a student cannot mark it mentor reviewed');
SELECT test.fails($$INSERT INTO team_deliverables (project_id, deliverable_id, url) VALUES ('one', 'deck', 'http://example.org/deck')$$, 'a link is https');
INSERT INTO team_deliverables (project_id, deliverable_id, url) VALUES ('one', 'deck', 'https://example.org/deck');
SELECT set_config('request.jwt.claim.sub', :'tim', false) \gset
UPDATE team_deliverables SET status = 'mentor-reviewed' WHERE project_id = 'one' AND deliverable_id = 'memo';
SELECT test.ok((SELECT status FROM team_deliverables WHERE project_id = 'one' AND deliverable_id = 'memo') = 'mentor-reviewed', 'the team mentor marks it mentor reviewed');
SELECT test.fails($$UPDATE team_deliverables SET status = 'releasable' WHERE project_id = 'one' AND deliverable_id = 'memo'$$, 'but cannot release it');
SELECT set_config('request.jwt.claim.sub', :'bob', false) \gset
SELECT test.fails($$INSERT INTO team_deliverables (project_id, deliverable_id, url) VALUES ('one', 'map', 'https://example.org/map')$$, 'another team cannot add a link');
SELECT set_config('request.jwt.claim.sub', :'lea', false) \gset
INSERT INTO team_deliverables (project_id, deliverable_id, url) VALUES ('three', 'memo', 'https://example.org/secret');
SELECT set_config('request.jwt.claim.sub', :'bob', false) \gset
SELECT test.ok((SELECT count(*) FROM team_deliverables WHERE project_id = 'three') = 0, 'a restricted project''s links stay hidden from another team');
SELECT test.ok((SELECT count(*) FROM team_deliverables WHERE project_id = 'one') = 2, 'an open project''s links are the cohort''s');

-- Data requests: the dates, in order, and the status read off them.
SELECT set_config('request.jwt.claim.sub', :'ada', false) \gset
INSERT INTO team_data_requests (project_id, source_id, requested_on) VALUES ('one', 'calls', '2027-01-11');
SELECT test.ok((SELECT status FROM team_data_requests WHERE project_id = 'one') = 'requested', 'a student records a request');
UPDATE team_data_requests SET received_on = '2027-01-20', status = 'requested' WHERE project_id = 'one';
SELECT test.ok((SELECT status FROM team_data_requests WHERE project_id = 'one') = 'received', 'and its arrival, the status following the date');
SELECT test.fails($$UPDATE team_data_requests SET received_on = '2027-01-01' WHERE project_id = 'one'$$, 'received before requested is refused');
SELECT test.fails($$UPDATE team_data_requests SET received_on = NULL, deleted_on = '2027-04-30' WHERE project_id = 'one'$$, 'deleted before received is refused');
SELECT set_config('request.jwt.claim.sub', :'bob', false) \gset
SELECT test.fails($$INSERT INTO team_data_requests (project_id, source_id, requested_on) VALUES ('one', 'parcels', '2027-01-11')$$, 'another team cannot record a request');
UPDATE team_data_requests SET received_on = NULL WHERE project_id = 'one';
SELECT test.ok((SELECT received_on FROM team_data_requests WHERE project_id = 'one') = '2027-01-20', 'nor change one');

-- Milestones: the team marks one ready; only the lead mentor records the
-- partner's review, or takes it back.
SELECT set_config('request.jwt.claim.sub', :'ada', false) \gset
INSERT INTO team_milestone_state (project_id, milestone_id, status) VALUES ('one', 'sc2', 'ready');
SELECT test.ok((SELECT status FROM team_milestone_state WHERE project_id = 'one') = 'ready', 'a student marks a milestone ready for review');
SELECT test.fails($$UPDATE team_milestone_state SET status = 'reviewed' WHERE project_id = 'one'$$, 'a student cannot record the partner''s review');
SELECT test.fails($$INSERT INTO team_milestone_state (project_id, milestone_id, status) VALUES ('one', 'sc3', 'reviewed')$$, 'not even on a new row');
SELECT set_config('request.jwt.claim.sub', :'tim', false) \gset
SELECT test.fails($$UPDATE team_milestone_state SET status = 'reviewed' WHERE project_id = 'one'$$, 'nor the team mentor');
SELECT set_config('request.jwt.claim.sub', :'lea', false) \gset
UPDATE team_milestone_state SET status = 'reviewed', notes_url = 'https://example.org/minutes' WHERE project_id = 'one';
SELECT test.ok((SELECT reviewed_by = :'lea' AND reviewed_at IS NOT NULL FROM team_milestone_state WHERE project_id = 'one'), 'the lead mentor records the review, and who did');
SELECT set_config('request.jwt.claim.sub', :'ada', false) \gset
SELECT test.fails($$UPDATE team_milestone_state SET status = 'ready' WHERE project_id = 'one'$$, 'a student cannot take the review back');
SELECT test.fails($$UPDATE team_milestone_state SET notes_url = 'https://example.org/other' WHERE project_id = 'one'$$, 'nor change its notes');
SELECT set_config('request.jwt.claim.sub', :'bob', false) \gset
SELECT test.ok((SELECT status FROM team_milestone_state WHERE project_id = 'one') = 'reviewed', 'the cohort sees it reviewed');
SELECT set_config('request.jwt.claim.sub', :'lea', false) \gset
UPDATE team_milestone_state SET status = 'ready' WHERE project_id = 'one';
SELECT test.ok((SELECT reviewed_by IS NULL FROM team_milestone_state WHERE project_id = 'one'), 'the lead mentor takes it back, and the record goes with it');

-- Community Projects admins (20261217): an account on team_admins claims a
-- program-admin membership in every cohort, and gets every new cohort's.
RESET ROLE;
\set adm '00000000-0000-0000-0000-0000000000ad'
INSERT INTO auth.users (id, email) VALUES (:'adm', 'Admin@Example.com');
INSERT INTO team_admins (email) VALUES ('admin@example.com');
SET ROLE authenticated;

SELECT set_config('request.jwt.claim.sub', :'cat', false) \gset
SELECT test.ok(claim_team_admin() = false, 'an account not on the list claims nothing');
SELECT test.ok((SELECT count(*) FROM team_projects) = 0, 'and still sees no project');

SELECT set_config('request.jwt.claim.sub', :'adm', false) \gset
SELECT test.ok((SELECT count(*) FROM team_projects) = 0, 'an admin sees nothing before claiming');
SELECT test.ok(claim_team_admin() = true, 'an admin on the list claims, the email''s case aside');
SELECT test.ok((SELECT role FROM team_memberships WHERE user_id = auth.uid()) = 'program-admin', 'as a program admin of the cohort');
SELECT test.ok((SELECT count(*) FROM team_projects) = 3, 'and sees every project');
SELECT test.ok(claim_team_admin() = true AND (SELECT count(*) FROM team_memberships WHERE user_id = auth.uid()) = 1, 'claiming again adds nothing');
UPDATE team_milestone_state SET status = 'reviewed' WHERE project_id = 'one';
SELECT test.ok((SELECT reviewed_by = :'adm' FROM team_milestone_state WHERE project_id = 'one'), 'an admin records a partner''s review');

RESET ROLE;
INSERT INTO team_cohorts (id, program_id, term, starts_on, ends_on) VALUES ('demo-f', 'demo', 'Fall', '2027-09-06', '2027-12-17');
SET ROLE authenticated;
SELECT set_config('request.jwt.claim.sub', :'adm', false) \gset
SELECT test.ok((SELECT count(*) FROM team_memberships WHERE user_id = auth.uid() AND cohort_id = 'demo-f' AND role = 'program-admin') = 1, 'a new cohort makes the admin its program admin');

-- Who someone joins as, and their contact details (20261219). A student's code
-- admits a student only; a volunteer's admits a mentor or the steering
-- committee, as the reader chooses. Contact details are the member's own.
RESET ROLE;
\set vic '00000000-0000-0000-0000-0000000000f1'
\set sue '00000000-0000-0000-0000-0000000000f2'
\set stu '00000000-0000-0000-0000-0000000000f3'
INSERT INTO auth.users (id, email) VALUES (:'vic', 'vic@example.com'), (:'sue', 'sue@example.com'), (:'stu', 'stu@example.com');
INSERT INTO team_invites (code, cohort_id, role, expires_at, uses_left) VALUES
  ('HELPUS', 'demo-w', 'volunteer', now() + interval '7 days', 5),
  ('STUDENT', 'demo-w', 'student', now() + interval '7 days', 5);
SET ROLE authenticated;

SELECT set_config('request.jwt.claim.sub', :'stu', false) \gset
SELECT test.fails($$SELECT redeem_team_invite('STUDENT', 'team-mentor')$$, 'a student''s code refuses a mentor');
SELECT test.fails($$SELECT redeem_team_invite('STUDENT', 'lead-mentor')$$, 'and any role but a student');
SELECT test.ok(redeem_team_invite('student', 'student') = 'demo-w', 'and admits a student');
SELECT test.fails($$SELECT redeem_team_invite('HELPUS', 'student')$$, 'a volunteer''s code refuses a student');
SELECT test.ok(redeem_team_invite('HELPUS') IS NULL, 'and joins nobody without a choice');

SELECT set_config('request.jwt.claim.sub', :'vic', false) \gset
SELECT test.fails($$SELECT redeem_team_invite('HELPUS', 'program-admin')$$, 'a volunteer can''t choose to be an admin');
SELECT test.ok(redeem_team_invite('HELPUS', 'team-mentor') = 'demo-w', 'a volunteer joins as a mentor');
SELECT test.ok((SELECT role FROM team_memberships WHERE user_id = auth.uid()) = 'team-mentor' AND (SELECT project_id FROM team_memberships WHERE user_id = auth.uid()) IS NULL, 'with no team until the lead mentor gives one');

SELECT set_config('request.jwt.claim.sub', :'sue', false) \gset
SELECT test.ok(redeem_team_invite('HELPUS', 'steering-committee') = 'demo-w', 'or on the steering committee');
SELECT test.ok(team_can_see_deliverables('three'), 'the steering committee reads a restricted project''s deliverables');
SELECT test.fails($$INSERT INTO team_task_state (project_id, task_id, status) VALUES ('one', 't9', 'done')$$, 'and changes nothing');

SELECT test.ok(set_team_contact('demo-w', ' Sue@Example.com ', '+1 905 555 0100', 'https://www.linkedin.com/in/sue'), 'a member gives the cohort their details');
SELECT test.ok((SELECT contact_email FROM team_memberships WHERE user_id = auth.uid()) = 'sue@example.com', 'kept trimmed and lower-case');
SELECT test.fails($$SELECT set_team_contact('demo-w', 'not-an-email', '', '')$$, 'a bad email is refused');
SELECT test.fails($$SELECT set_team_contact('demo-w', '', '', 'http://example.com')$$, 'a link that isn''t https is refused');
SELECT test.ok(set_team_contact('demo-w', '', '', ''), 'a member clears their details');
SELECT test.ok((SELECT contact_link IS NULL FROM team_memberships WHERE user_id = auth.uid()), 'a blank clears a field');
SELECT test.ok(set_team_contact('demo-w', 'sue@example.com', '', ''), 'set again');
SELECT test.ok((SELECT contact_email FROM team_memberships WHERE user_id = :'vic') IS NULL, 'and nobody else''s details change');
UPDATE team_memberships SET contact_email = 'x@example.com' WHERE user_id = :'vic';
SELECT test.ok((SELECT contact_email FROM team_memberships WHERE user_id = :'vic') IS NULL, 'nor can a member write another''s directly');

SELECT set_config('request.jwt.claim.sub', :'ada', false) \gset
SELECT test.ok((SELECT contact_email FROM team_memberships WHERE user_id = :'sue') = 'sue@example.com', 'the cohort reads a member''s details');
SELECT set_config('request.jwt.claim.sub', :'cat', false) \gset
SELECT test.ok((SELECT count(*) FROM team_memberships WHERE contact_email IS NOT NULL) = 0, 'someone outside it reads none');
