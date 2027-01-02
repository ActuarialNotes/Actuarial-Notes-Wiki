-- 20270102_pro_passes.sql, run by supabase/tests/run.sh: a paid pass adds its
-- time once, after any time left, and never over a subscription.

\set QUIET on
\pset tuples_only on
\pset format unaligned

\set ada '00000000-0000-0000-0000-00000000000a'
\set bob '00000000-0000-0000-0000-00000000000b'
\set cyd '00000000-0000-0000-0000-00000000000c'
\set dee '00000000-0000-0000-0000-00000000000d'
INSERT INTO auth.users (id, email) VALUES (:'ada', 'a@example.com'), (:'bob', 'b@example.com'), (:'cyd', 'c@example.com'), (:'dee', 'd@example.com');

SELECT test.ok(grant_pro_pass('cs_1', :'ada', 'six_months', 6, 'cus_a') = now() + interval '6 months' OR
  (SELECT ends_at FROM pro_passes WHERE session_id = 'cs_1') > now() + interval '5 months', 'a first pass starts today');
SELECT test.ok((SELECT tier = 'premium' AND status = 'active' AND pass_ends_at = current_period_end AND stripe_customer_id = 'cus_a' AND pro_since IS NOT NULL FROM user_subscriptions WHERE user_id = :'ada'), 'and turns Pro on, as a pass');

SELECT current_period_end AS ends FROM user_subscriptions WHERE user_id = :'ada' \gset
SELECT test.ok(grant_pro_pass('cs_1', :'ada', 'six_months', 6, 'cus_a') = :'ends', 'the same payment reported again answers the same');
SELECT test.ok((SELECT current_period_end = :'ends' FROM user_subscriptions WHERE user_id = :'ada') AND (SELECT count(*) = 1 FROM pro_passes), 'and adds nothing');
SELECT test.ok(grant_pro_pass('cs_2', :'ada', 'month', 1, 'cus_a') = :'ends'::timestamptz + interval '1 month', 'a second pass starts when the first ends');

INSERT INTO user_subscriptions (user_id, tier, status, stripe_subscription_id, current_period_end) VALUES (:'bob', 'premium', 'active', 'sub_b', now() + interval '1 month');
SELECT test.ok(grant_pro_pass('cs_3', :'bob', 'year', 12, 'cus_b') IS NULL, 'a pass is not added over a subscription');
SELECT test.ok((SELECT stripe_subscription_id = 'sub_b' FROM user_subscriptions WHERE user_id = :'bob'), 'which is left as it was');

INSERT INTO user_subscriptions (user_id, tier, status) VALUES (:'cyd', 'premium', 'active');
SELECT test.ok(grant_pro_pass('cs_4', :'cyd', 'year', 12, NULL) IS NULL AND (SELECT current_period_end IS NULL FROM user_subscriptions WHERE user_id = :'cyd'), 'Pro with no end is not given one');

INSERT INTO user_subscriptions (user_id, tier, status, current_period_end, pro_since) VALUES (:'dee', 'premium', 'active', now() - interval '1 year', now() - interval '2 years');
SELECT test.ok(grant_pro_pass('cs_5', :'dee', 'three_months', 3, NULL) > now() + interval '2 months', 'a pass after a lapse starts today, not when Pro ended');
SELECT test.ok((SELECT pro_since > now() - interval '1 day' FROM user_subscriptions WHERE user_id = :'dee'), 'and the run of Pro starts over');

SET ROLE authenticated;
SELECT set_config('request.jwt.claim.sub', :'ada', false) \gset
SELECT test.fails($$SELECT grant_pro_pass('cs_9', '00000000-0000-0000-0000-00000000000a', 'year', 12, NULL)$$, 'the browser cannot give itself a pass');
SELECT test.fails($$INSERT INTO pro_passes VALUES ('x', '00000000-0000-0000-0000-00000000000a', 'year', now(), now())$$, 'nor write one');
RESET ROLE;
