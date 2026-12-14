-- 20261214_podcast_gems.sql, run by supabase/tests/run.sh: today's episode
-- pays once a day per exam the reader has added, and never for another.

\set QUIET on
\pset tuples_only on
\pset format unaligned

\set ada '00000000-0000-0000-0000-00000000000a'
INSERT INTO auth.users (id, email) VALUES (:'ada', 'ada@example.com');
INSERT INTO exam_progress (user_id, exam_id, status) VALUES (:'ada', 'CAS-5', 'in_progress');

SET ROLE authenticated;
SELECT set_config('request.jwt.claim.sub', :'ada', false) \gset

SELECT test.ok(claim_podcast_gems(current_date, 'CAS-5') = 20, 'today''s episode pays 20 gems');
SELECT test.ok(claim_podcast_gems(current_date, 'CAS-5') = 0, 'once a day');
SELECT test.ok(claim_podcast_gems(current_date, 'CAS-7') = 0, 'and nothing for an exam the reader hasn''t added');
SELECT test.fails($$SELECT claim_podcast_gems(current_date - 5, 'CAS-5')$$, 'an old day cannot be claimed');
SELECT test.ok((SELECT balance FROM user_gems) = 20, 'the balance moved by what was paid');
SELECT test.ok(claim_plan_bonus(current_date, 'CAS-5') = 0, 'the plan bonus does not double a podcast payment');
SELECT test.fails($$INSERT INTO gem_awards (user_id, reason, ref, amount) VALUES (auth.uid(), 'podcast', 'x', 500)$$, 'the browser cannot write the ledger');
RESET ROLE;
