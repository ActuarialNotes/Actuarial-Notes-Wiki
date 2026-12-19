-- 20261220_community_presence.sql, run by supabase/tests/run.sh: a reader writes only
-- their own presence row, a city is counted from five readers up and the total from
-- three, going counts start at three and never name anyone, and the followed list
-- holds only live, unblocked readers. Names made up.

\set QUIET on
\pset tuples_only on
\pset format unaligned

INSERT INTO auth.users (id, email)
SELECT ('00000000-0000-0000-0000-0000000000' || lpad(n::text, 2, '0'))::uuid, 'r' || n || '@example.com'
FROM generate_series(1, 9) n;

SET ROLE authenticated;

-- Readers 1–6 are counted on CAS-5 May 2027: five in Toronto, one in Calgary.
DO $$
DECLARE i integer;
BEGIN
  FOR i IN 1..6 LOOP
    PERFORM set_config('request.jwt.claim.sub', '00000000-0000-0000-0000-0000000000' || lpad(i::text, 2, '0'), false);
    INSERT INTO community_presence (exam_key, sitting, city_key)
      VALUES ('CAS-5', '2027-05', CASE WHEN i = 6 THEN 'calgary' ELSE 'toronto' END);
  END LOOP;
END $$;

SELECT set_config('request.jwt.claim.sub', '00000000-0000-0000-0000-000000000001', false) \gset
SELECT test.ok((SELECT count(*) FROM community_presence) = 1, 'a reader reads only their own row');
SELECT test.fails($$INSERT INTO community_presence (user_id, exam_key, city_key) VALUES ('00000000-0000-0000-0000-000000000009', 'CAS-5', 'x')$$, 'and can''t write another''s');
SELECT test.ok((SELECT readers FROM community_sitting_counts('CAS-5', '2027-05') WHERE city_key = 'toronto') = 5, 'a city of five is counted');
SELECT test.ok(NOT EXISTS (SELECT 1 FROM community_sitting_counts('CAS-5', '2027-05') WHERE city_key = 'calgary'), 'a city of one is not');
SELECT test.ok((SELECT readers FROM community_sitting_counts('CAS-5', '2027-05') WHERE city_key IS NULL) = 6, 'the total counts every city');
SELECT test.ok((SELECT readers FROM community_sitting_counts('CAS-5') WHERE city_key IS NULL) = 6, 'no sitting counts the exam');
SELECT test.ok((SELECT count(*) FROM community_sitting_counts('P')) = 0, 'an exam with no one gives nothing');
DELETE FROM community_presence;
SELECT test.ok((SELECT readers FROM community_sitting_counts('CAS-5', '2027-05') WHERE city_key = 'toronto') IS NULL, 'four in a city is under the floor');

-- Going: three readers reply Going to one event, two to another.
DO $$
DECLARE i integer;
BEGIN
  FOR i IN 1..5 LOOP
    PERFORM set_config('request.jwt.claim.sub', '00000000-0000-0000-0000-0000000000' || lpad(i::text, 2, '0'), false);
    INSERT INTO community_rsvps (event_id, reply) VALUES (CASE WHEN i <= 3 THEN 'cas-spring' ELSE 'club-night' END, 'going');
  END LOOP;
END $$;
SELECT test.ok((SELECT going FROM community_event_going(ARRAY['cas-spring', 'club-night']) WHERE event_id = 'cas-spring') = 3, 'three going is counted');
SELECT test.ok(NOT EXISTS (SELECT 1 FROM community_event_going(ARRAY['club-night'])), 'two is not');

-- Followed readers: 7 and 8 go live, 1 follows both, 8 then blocks 1.
SELECT set_config('request.jwt.claim.sub', '00000000-0000-0000-0000-000000000007', false) \gset
SELECT test.ok(save_community_profile('seven_reads', '{"type":"animal","value":"owl"}', '{"exams":true}', 'CAS-5', '2027-05', 'Toronto', '[]', NULL, true, true, 1) = 'saved', 'seven is live');
SELECT set_config('request.jwt.claim.sub', '00000000-0000-0000-0000-000000000008', false) \gset
SELECT test.ok(save_community_profile('eight_reads', '{"type":"animal","value":"fox"}', '{}', 'CAS-5', NULL, 'Ottawa', '[]', NULL, true, true, 1) = 'saved', 'eight is live');
SELECT set_config('request.jwt.claim.sub', '00000000-0000-0000-0000-000000000001', false) \gset
SELECT test.ok(follow_community_reader('seven_reads', true) AND follow_community_reader('eight_reads', true), 'one follows both');
SELECT test.ok((SELECT count(*) FROM community_followed_readers()) = 2, 'and lists both');
SELECT test.ok((SELECT exam_key FROM community_followed_readers() WHERE handle = 'seven_reads') = 'CAS-5', 'with the exam a reader shows');
SELECT test.ok((SELECT city FROM community_followed_readers() WHERE handle = 'eight_reads') IS NULL, 'and no city one doesn''t');
SELECT set_config('request.jwt.claim.sub', '00000000-0000-0000-0000-000000000008', false) \gset
RESET ROLE;
INSERT INTO community_blocks (blocker, blocked) VALUES ('00000000-0000-0000-0000-000000000008', '00000000-0000-0000-0000-000000000001');
SET ROLE authenticated;
SELECT set_config('request.jwt.claim.sub', '00000000-0000-0000-0000-000000000001', false) \gset
SELECT test.ok((SELECT count(*) FROM community_followed_readers()) = 1, 'a reader who blocked you drops out');

SET ROLE anon;
SELECT set_config('request.jwt.claim.sub', '', false) \gset
SELECT test.fails($$SELECT * FROM community_sitting_counts('CAS-5')$$, 'a visitor can''t count');
SELECT test.fails($$SELECT * FROM community_event_going(ARRAY['cas-spring'])$$, 'or read going counts');
RESET ROLE;
\echo community_presence: all passed
