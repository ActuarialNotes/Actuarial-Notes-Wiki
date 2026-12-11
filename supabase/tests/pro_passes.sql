-- 20261211_pro_passes.sql, run by supabase/tests/run.sh: a pass adds its months
-- once per checkout, after any Pro time left, never to a live subscription, and
-- only the service role can grant one.

\set QUIET on
\pset tuples_only on
\pset format unaligned

\set ada '00000000-0000-0000-0000-00000000000a'
\set bob '00000000-0000-0000-0000-00000000000b'
\set cy  '00000000-0000-0000-0000-00000000000c'
INSERT INTO auth.users (id, email) VALUES
  (:'ada', 'ada@example.com'), (:'bob', 'bob@example.com'), (:'cy', 'cy@example.com');

SELECT test.ok(NOT has_function_privilege('authenticated', 'grant_pro_pass(text, uuid, text, integer, text)', 'EXECUTE'), 'the browser cannot grant a pass');
SELECT test.ok(NOT has_function_privilege('anon', 'grant_pro_pass(text, uuid, text, integer, text)', 'EXECUTE'), 'nor can a visitor');
SELECT test.ok(has_function_privilege('service_role', 'grant_pro_pass(text, uuid, text, integer, text)', 'EXECUTE'), 'the edge functions can');

-- Ada, with no row: three months from now.
SELECT (grant_pro_pass('cs_ada_1', :'ada', '3m', 2500, 'usd')).checkout_session_id IS NOT NULL;
SELECT test.ok((SELECT tier = 'premium' AND status = 'active' AND stripe_subscription_id IS NULL
                  AND current_period_end BETWEEN now() + interval '3 months' - interval '1 minute' AND now() + interval '3 months'
                FROM user_subscriptions WHERE user_id = :'ada'), 'a first pass is Pro for three months from now');

-- The same checkout again (the webhook after the redirect): nothing added.
SELECT (grant_pro_pass('cs_ada_1', :'ada', '3m', 2500, 'usd')).checkout_session_id IS NOT NULL;
SELECT test.ok((SELECT current_period_end < now() + interval '3 months' + interval '1 minute'
                FROM user_subscriptions WHERE user_id = :'ada'), 'one checkout is counted once');
SELECT test.ok((SELECT count(*) = 1 FROM pro_pass_purchases WHERE user_id = :'ada'), 'and recorded once');

-- A second pass starts where the first ends.
SELECT (grant_pro_pass('cs_ada_2', :'ada', '6m', 5000, 'usd')).checkout_session_id IS NOT NULL;
SELECT test.ok((SELECT current_period_end BETWEEN now() + interval '9 months' - interval '1 minute' AND now() + interval '9 months'
                FROM user_subscriptions WHERE user_id = :'ada'), 'a second pass is added after the first');
SELECT test.ok((SELECT pro_from = (SELECT pro_until FROM pro_pass_purchases WHERE checkout_session_id = 'cs_ada_1')
                FROM pro_pass_purchases WHERE checkout_session_id = 'cs_ada_2'), 'and starts where it ends');

-- Bob pays monthly: the pass is kept for a refund and his row is the webhook's.
INSERT INTO user_subscriptions (user_id, tier, status, stripe_customer_id, stripe_subscription_id, current_period_end)
VALUES (:'bob', 'premium', 'active', 'cus_b', 'sub_b', now() + interval '10 days');
SELECT (grant_pro_pass('cs_bob', :'bob', '3m', 2500, 'usd')).checkout_session_id IS NOT NULL;
SELECT test.ok((SELECT stripe_subscription_id = 'sub_b' AND current_period_end < now() + interval '11 days'
                FROM user_subscriptions WHERE user_id = :'bob'), 'a live subscription is left alone');
SELECT test.ok((SELECT pro_until IS NULL FROM pro_pass_purchases WHERE checkout_session_id = 'cs_bob'), 'and the pass has no dates');

-- Cy's subscription ended: the pass starts now, and the ended id is cleared.
INSERT INTO user_subscriptions (user_id, tier, status, stripe_customer_id, stripe_subscription_id, current_period_end)
VALUES (:'cy', 'free', 'canceled', 'cus_c', 'sub_c', now() - interval '1 day');
SELECT (grant_pro_pass('cs_cy', :'cy', '6m', 5000, 'usd')).checkout_session_id IS NOT NULL;
SELECT test.ok((SELECT tier = 'premium' AND status = 'active' AND stripe_subscription_id IS NULL AND stripe_customer_id = 'cus_c'
                  AND current_period_end > now() + interval '6 months' - interval '1 minute'
                FROM user_subscriptions WHERE user_id = :'cy'), 'after an ended subscription a pass starts now and keeps the customer');

SELECT test.fails($$SELECT grant_pro_pass('cs_x', '00000000-0000-0000-0000-00000000000a', '12m', 1, 'usd')$$, 'an unknown pass is refused');

-- Each reader reads only their own passes.
SET ROLE authenticated;
SELECT set_config('request.jwt.claim.sub', :'ada', false) IS NOT NULL;
SELECT test.ok((SELECT count(*) = 2 FROM pro_pass_purchases), 'Ada reads her two passes and no one else''s');
SELECT test.fails($$INSERT INTO pro_pass_purchases (checkout_session_id, user_id, pass, months) VALUES ('cs_fake', '00000000-0000-0000-0000-00000000000a', '6m', 6)$$, 'and cannot write one');
RESET ROLE;
