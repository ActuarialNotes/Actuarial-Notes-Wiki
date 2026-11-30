-- 20261130_gem_economy.sql, run by supabase/tests/run.sh: the rescale, prices
-- charged from the table, payments worked out by the database and paid once,
-- and award_gems out of the browser's reach.

\set QUIET on
\pset tuples_only on
\pset format unaligned

\set ada '00000000-0000-0000-0000-00000000000a'
\set bob '00000000-0000-0000-0000-00000000000b'
INSERT INTO auth.users (id, email) VALUES (:'ada', 'ada@example.com'), (:'bob', 'bob@example.com');

-- The rescale ran on an empty table here; check it on a row, by hand.
INSERT INTO user_gems (user_id, balance, total_earned) VALUES (:'bob', 7, 7);
UPDATE user_gems SET balance = balance * 10, total_earned = total_earned * 10 WHERE user_id = :'bob';
SELECT test.ok((SELECT balance FROM user_gems WHERE user_id = :'bob') = 70, 'a balance is ten times what it was');

SELECT test.ok(NOT has_function_privilege('authenticated', 'award_gems(integer)', 'EXECUTE'), 'the browser cannot award gems');
SELECT test.ok(NOT has_function_privilege('anon', 'award_gems(integer)', 'EXECUTE'), 'nor can a visitor');
SELECT test.ok(NOT has_function_privilege('authenticated', 'gem_credit(uuid, integer)', 'EXECUTE'), 'nor credit a balance directly');

-- A quiz: two right 1-point answers, a 2.5-point question at half credit, a wrong one.
INSERT INTO quiz_sessions (id, user_id, mode, total_questions, correct_count, exam)
VALUES ('10000000-0000-0000-0000-000000000001', :'ada', 'quiz', 4, 2, 'Exam 5');
INSERT INTO question_responses (session_id, user_id, question_id, correct_answer, is_correct, credit, points) VALUES
  ('10000000-0000-0000-0000-000000000001', :'ada', 'q1', 'A', true, 1, 1),
  ('10000000-0000-0000-0000-000000000001', :'ada', 'q2', 'B', true, 1, 1),
  ('10000000-0000-0000-0000-000000000001', :'ada', 'q3', '', false, 0.5, 2.5),
  ('10000000-0000-0000-0000-000000000001', :'ada', 'q4', 'C', false, 0, 1);
-- One from before the migration, with no credit or points: is_correct x 1.
INSERT INTO quiz_sessions (id, user_id, mode, total_questions, correct_count, exam)
VALUES ('10000000-0000-0000-0000-000000000002', :'ada', 'quiz', 1, 1, 'Exam P');
INSERT INTO question_responses (session_id, user_id, question_id, correct_answer, is_correct)
VALUES ('10000000-0000-0000-0000-000000000002', :'ada', 'q5', 'A', true);
-- Bob's session, which Ada cannot be paid for.
INSERT INTO quiz_sessions (id, user_id, mode, total_questions, correct_count)
VALUES ('20000000-0000-0000-0000-000000000001', :'bob', 'quiz', 1, 1);

SET ROLE authenticated;
SELECT set_config('request.jwt.claim.sub', :'ada', false) \gset

SELECT test.ok(award_session_gems('10000000-0000-0000-0000-000000000001') = 33, 'a quiz pays 10 a point of credit (2 + 1.25 points)');
SELECT test.ok(award_session_gems('10000000-0000-0000-0000-000000000001') = 0, 'and only once');
SELECT test.ok(award_session_gems('10000000-0000-0000-0000-000000000002') = 10, 'an old response counts as is_correct x 1 point');
SELECT test.fails($$SELECT award_session_gems('20000000-0000-0000-0000-000000000001')$$, 'nobody is paid for another reader''s quiz');
SELECT test.ok((SELECT balance FROM user_gems) = 43, 'the balance moved by what was paid');

SELECT test.ok(claim_quest_gems(current_date, ARRAY['core-correct-3', 'concept-sample-space', 'made-up']) = 240,
  'quests pay from the table, a focus quest its fixed amount, an unknown id nothing');
SELECT test.ok(claim_quest_gems(current_date, ARRAY['core-correct-3']) = 0, 'a quest pays once a day');
SELECT test.fails($$SELECT claim_quest_gems(current_date - 5, ARRAY['hard-2'])$$, 'an old day cannot be claimed');
SELECT test.ok(claim_quest_gems(current_date + 1, ARRAY['hard-2', 'hard-3', 'levelup-2', 'levelup-3', 'perfect-1']) = 150 + 200 + 140 + 180,
  'no more than six quest payments in a day');

SELECT test.ok(claim_plan_bonus(current_date, 'Exam 5') = 33, 'the plan bonus pays the exam''s quiz gems again');
SELECT test.ok(claim_plan_bonus(current_date, 'Exam 5') = 0, 'once a day');
SELECT test.ok(claim_plan_bonus(current_date + 1, 'Exam 5') = 0, 'and a second day key finds nothing left to double');
SELECT test.ok(claim_plan_bonus(current_date, 'Exam FM') = 0, 'an exam with no quizzes pays nothing');

-- Balance now 43 + 240 + 670 + 33 = 986.
SELECT test.ok((SELECT balance FROM user_gems) = 986, 'every payment reached the balance');
SELECT test.ok((SELECT count(*) FROM gem_awards) = 9, 'and the ledger has a row for each (2 quizzes, 6 quests, 1 bonus)');
SELECT test.fails($$INSERT INTO gem_awards (user_id, reason, ref, amount) VALUES (auth.uid(), 'quest', 'x', 5000)$$, 'the browser cannot write the ledger');
UPDATE gem_prices SET price = 1;
SELECT test.ok((SELECT price FROM gem_prices WHERE item_id = 'character:owl') = 800, 'the browser cannot change a price');

SELECT test.fails($$SELECT purchase_item('owl:snowy')$$, 'a skin needs its character');
SELECT test.ok((purchase_cosmetic('character:owl', 1)).cosmetic_id = 'character:owl', 'the old call charges the table''s price, not the one it sends');
SELECT test.ok((SELECT balance FROM user_gems) = 186, '800 was charged');
SELECT test.ok((purchase_item('fox:crimson')).cosmetic_id = 'fox:crimson', 'a free character''s skin needs nothing');
SELECT test.fails($$SELECT purchase_item('fox:crimson')$$, 'an item is bought once');
SELECT test.fails($$SELECT purchase_item('character:dragon')$$, 'a mythical character needs every animal');
SELECT test.fails($$SELECT purchase_item('badge:custom')$$, 'what is not in the table is not for sale');
SELECT test.fails($$SELECT purchase_item('character:wolf')$$, 'nor what the balance cannot pay for');

SELECT test.fails($$SELECT buy_streak_freeze()$$, 'a new streak already holds its two freezes');
RESET ROLE;
INSERT INTO user_streaks (user_id, freezes) VALUES (:'ada', 1) ON CONFLICT (user_id) DO UPDATE SET freezes = 1;
UPDATE user_gems SET balance = 1000 WHERE user_id = :'ada';
SET ROLE authenticated;
SELECT test.ok(buy_streak_freeze() = 2, 'a freeze is bought');
SELECT test.ok((SELECT balance FROM user_gems) = 500, 'for 500 gems');
SELECT test.fails($$SELECT buy_streak_freeze()$$, 'and no more than two are held');
RESET ROLE;

-- The mythical gate, with every paid real animal owned.
INSERT INTO user_cosmetics (user_id, cosmetic_id)
SELECT :'ada', item_id FROM gem_prices WHERE item_id LIKE 'character:%' AND NOT mythical
ON CONFLICT DO NOTHING;
UPDATE user_gems SET balance = 3000 WHERE user_id = :'ada';
SET ROLE authenticated;
SELECT test.ok((purchase_item('character:dragon')).cosmetic_id = 'character:dragon', 'every animal collected opens the mythical ones');
SELECT test.ok((SELECT balance FROM user_gems) = 0, 'at 3,000 gems');
RESET ROLE;
