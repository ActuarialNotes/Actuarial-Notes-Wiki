-- 20261218_community_profiles.sql, run by supabase/tests/run.sh: a profile is
-- off until it goes live, going live needs 18+ and the current guidelines, the
-- handle rules hold, other readers see only live profiles and only the fields
-- switched on, blocks hide both ways, face piles start at three, reports and the
-- moderator's actions work, and the action log can't be changed. Names made up.

\set QUIET on
\pset tuples_only on
\pset format unaligned

\set ada '00000000-0000-0000-0000-00000000000a'
\set bob '00000000-0000-0000-0000-00000000000b'
\set cat '00000000-0000-0000-0000-00000000000c'
\set dan '00000000-0000-0000-0000-00000000000d'
\set mod '00000000-0000-0000-0000-00000000000e'
INSERT INTO auth.users (id, email) VALUES
  (:'ada', 'ada@example.com'), (:'bob', 'bob@example.com'), (:'cat', 'cat@example.com'),
  (:'dan', 'dan@example.com'), (:'mod', 'jordan@actuarialnotes.com');

SET ROLE authenticated;

-- Ada saves a profile without going live.
SELECT set_config('request.jwt.claim.sub', :'ada', false) \gset
SELECT test.ok(save_community_profile('ada_reads', '{"type":"animal","value":"owl"}', '{"exams":true,"city":true}',
  'CAS-5', '2027-05', 'Toronto', '[]', 4, false, false, NULL) = 'saved', 'a profile can be saved off');
SELECT test.ok((SELECT NOT live FROM community_profiles) , 'and it is off');
SELECT test.ok(save_community_profile('ada_reads', '{"type":"animal","value":"owl"}', '{}', 'CAS-5', NULL, NULL, '[]', NULL, true, false, 1) = 'not-adult', 'going live needs 18+');
SELECT test.ok(save_community_profile('ada_reads', '{"type":"animal","value":"owl"}', '{}', 'CAS-5', NULL, NULL, '[]', NULL, true, true, NULL) = 'guidelines', 'going live needs the guidelines');
SELECT test.ok(save_community_profile('ada_reads', '{"type":"image","value":"https://x/y.png"}', '{}', 'CAS-5', NULL, NULL, '[]', NULL, false, false, NULL) = 'avatar', 'a photo is refused');
SELECT test.ok(save_community_profile('ad', '{"type":"animal","value":"owl"}', '{}', NULL, NULL, NULL, '[]', NULL, false, false, NULL) = 'handle-format', 'a short handle is refused');
SELECT test.ok(save_community_profile('Moderator', '{"type":"animal","value":"owl"}', '{}', NULL, NULL, NULL, '[]', NULL, false, false, NULL) = 'handle-blocked', 'a reserved handle is refused');
SELECT test.ok(save_community_profile('the_moderator_x', '{"type":"animal","value":"owl"}', '{}', NULL, NULL, NULL, '[]', NULL, false, false, NULL) = 'handle-blocked', 'a blocked term is refused');
SELECT test.ok(save_community_profile('ada_reads', '{"type":"animal","value":"owl","variant":"snow","evil":"x"}', '{"exams":true,"city":true,"replies":true,"groups":true}',
  'CAS-5', '2027-05', 'Toronto', '[{"key":"P","state":"done"}]', 4, true, true, 1) = 'saved', 'live with 18+ and the guidelines');
SELECT test.ok((SELECT avatar = '{"type":"animal","value":"owl","variant":"snow"}' FROM community_profiles), 'the avatar keeps only its own keys');
UPDATE community_profiles SET handle = 'sneaky_one';
SELECT test.ok((SELECT handle FROM community_profiles) = 'ada_reads', 'no direct write');
SELECT test.ok((SELECT count(*) FROM community_profiles WHERE hidden_at IS NULL) = 1, 'ada reads her own row');

-- Bob: the handle is taken; then live on the same exam.
SELECT set_config('request.jwt.claim.sub', :'bob', false) \gset
SELECT test.ok(save_community_profile('ADA_reads', '{"type":"animal","value":"fox"}', '{}', NULL, NULL, NULL, '[]', NULL, false, false, NULL) = 'handle-taken', 'handles are unique, case aside');
SELECT test.ok((SELECT count(*) FROM community_profiles) = 0, 'bob cannot read ada''s row');
SELECT test.ok(save_community_profile('bob_builds', '{"type":"animal","value":"fox"}', '{"exams":true,"replies":true,"groups":true}', 'CAS-5', '2027-05', 'Ottawa', '[]', 9, true, true, 1) = 'saved', 'bob goes live');
SELECT test.ok((SELECT count(*) FROM community_people('CAS-5')) = 1, 'bob sees ada on Exam 5');
SELECT test.ok((SELECT city FROM community_people('CAS-5')) = 'Toronto', 'with the city she shows');
SELECT test.ok((SELECT streak FROM community_people('CAS-5')) IS NULL, 'and not the streak she doesn''t');
SELECT test.ok((SELECT count(*) FROM community_people('P')) = 0, 'nobody on Exam P');
SELECT test.ok(follow_community_reader('ada_reads', true), 'bob follows ada');
SELECT test.ok((SELECT followed FROM community_people('CAS-5')), 'and it shows');

-- Cat is live but not on Exam 5 shown; Dan stays off.
SELECT set_config('request.jwt.claim.sub', :'cat', false) \gset
SELECT test.ok(save_community_profile('cat_counts', '{"type":"animal","value":"cat"}', '{"exams":false,"replies":true}', 'CAS-5', NULL, NULL, '[]', NULL, true, true, 1) = 'saved', 'cat goes live');
SELECT test.ok((SELECT count(*) FROM community_people('CAS-5')) = 2, 'cat sees ada and bob');
SELECT set_config('request.jwt.claim.sub', :'dan', false) \gset
SELECT test.ok(save_community_profile('dan_drafts', '{"type":"animal","value":"bear"}', '{"replies":true}', 'CAS-5', NULL, NULL, '[]', NULL, false, false, NULL) = 'saved', 'dan saves off');
SELECT test.ok((SELECT count(*) FROM community_people('CAS-5')) = 2, 'cat, who hides her exam, is not listed');
SELECT test.ok((SELECT count(*) FROM community_profile('dan_drafts')) = 1, 'a reader reads their own profile');

-- Face piles: three readers going, each showing replies.
SELECT set_config('request.jwt.claim.sub', :'ada', false) \gset
INSERT INTO community_rsvps (event_id, reply) VALUES ('cas-spring-2027', 'going');
SELECT set_config('request.jwt.claim.sub', :'bob', false) \gset
INSERT INTO community_rsvps (event_id, reply) VALUES ('cas-spring-2027', 'going');
SELECT test.ok((SELECT count(*) FROM community_event_readers(ARRAY['cas-spring-2027'])) = 0, 'two readers make no pile');
SELECT set_config('request.jwt.claim.sub', :'dan', false) \gset
INSERT INTO community_rsvps (event_id, reply) VALUES ('cas-spring-2027', 'going');
SELECT test.ok((SELECT count(*) FROM community_event_readers(ARRAY['cas-spring-2027'])) = 0, 'a reader who is off isn''t counted');
SELECT set_config('request.jwt.claim.sub', :'cat', false) \gset
INSERT INTO community_rsvps (event_id, reply) VALUES ('cas-spring-2027', 'going');
SELECT test.ok((SELECT readers FROM community_event_readers(ARRAY['cas-spring-2027'])) = 3, 'three make a pile');
SELECT test.fails(format($$INSERT INTO community_rsvps (user_id, event_id, reply) VALUES (%L, 'x', 'going')$$, :'ada'), 'no reply for another reader');
SELECT test.ok((SELECT count(*) FROM community_rsvps) = 1, 'a reader reads only their own replies');
SELECT test.ok((SELECT going FROM community_profile('ada_reads')) = ARRAY['cas-spring-2027'], 'ada''s profile lists where she is going');

-- Blocks hide both ways.
SELECT test.ok(block_community_reader('ada_reads', true), 'cat blocks ada');
SELECT test.ok((SELECT count(*) FROM community_profile('ada_reads')) = 0, 'cat no longer sees ada');
SELECT test.ok((SELECT readers FROM community_event_readers(ARRAY['cas-spring-2027'])) IS NULL, 'nor counts her');
SELECT set_config('request.jwt.claim.sub', :'ada', false) \gset
SELECT test.ok((SELECT count(*) FROM community_profile('cat_counts')) = 0, 'and ada no longer sees cat');
SELECT set_config('request.jwt.claim.sub', :'cat', false) \gset
SELECT test.ok(block_community_reader('ada_reads', false), 'cat unblocks');

-- Reports and moderation.
SELECT test.ok(report_community_reader('ada_reads', 1, 'rude') = 'sent', 'cat reports ada');
SELECT test.fails($$INSERT INTO community_reports (reporter, target_handle) VALUES (auth.uid(), 'x')$$, 'no direct report');
SELECT test.fails($$SELECT * FROM community_mod_queue()$$, 'a reader has no queue');
SELECT test.fails($$SELECT moderate_community('ada_reads', 'hide', 1, NULL, '')$$, 'a reader can''t moderate');
SELECT set_config('request.jwt.claim.sub', :'mod', false) \gset
SELECT test.ok((SELECT count(*) FROM community_mod_queue()) = 1, 'the moderator sees the report');
SELECT test.ok(moderate_community('ada_reads', 'hide', 1, (SELECT report_id FROM community_mod_queue() LIMIT 1), 'warned') = 'done', 'the moderator hides ada');
SELECT test.ok((SELECT count(*) FROM community_mod_queue()) = 0, 'which closes the report');
SELECT set_config('request.jwt.claim.sub', :'bob', false) \gset
SELECT test.ok((SELECT count(*) FROM community_people('CAS-5')) = 0, 'a hidden profile is gone');
SELECT set_config('request.jwt.claim.sub', :'ada', false) \gset
SELECT test.ok((SELECT hidden_rule FROM community_profiles) = 1, 'ada sees which rule');
SELECT test.ok(save_community_profile('ada_reads', '{"type":"animal","value":"owl"}', '{}', 'CAS-5', NULL, NULL, '[]', NULL, true, true, 1) = 'hidden', 'and can''t go live again');
SELECT test.ok(request_community_review('sorry') = 'sent', 'she asks for another look');
SELECT test.ok(request_community_review('again') = 'already', 'once');
SELECT set_config('request.jwt.claim.sub', :'mod', false) \gset
SELECT test.ok((SELECT kind FROM community_mod_queue()) = 'review', 'the request is in the queue');
SELECT test.ok(moderate_community('ada_reads', 'restore', NULL, (SELECT report_id FROM community_mod_queue()), '') = 'done', 'restored');
SELECT test.ok(moderate_community('bob_builds', 'clear-handle', 4, NULL, '') = 'done', 'a handle cleared');
RESET ROLE;
SELECT test.ok((SELECT count(*) FROM community_mod_actions) = 3, 'three actions logged');
SELECT test.ok((SELECT handle FROM community_profiles WHERE user_id = :'bob') LIKE 'reader\_%', 'bob has a plain handle');
SELECT test.fails($$UPDATE community_mod_actions SET note = 'x'$$, 'the log can''t be edited');
SELECT test.fails($$DELETE FROM community_mod_actions$$, 'or cut');

-- Visitors get nothing.
SET ROLE anon;
SELECT set_config('request.jwt.claim.sub', '', false) \gset
SELECT test.fails($$SELECT * FROM community_people('CAS-5')$$, 'a visitor can''t list readers');
SELECT test.ok((SELECT count(*) FROM community_profiles) = 0, 'or read a profile');
RESET ROLE;
\echo community_profiles: all passed
