-- The gem economy, enforced by the database (docs/gem-economy.md).
--
-- Until now the browser said how many gems to pay (award_gems(p_amount)) and
-- what a purchase cost (purchase_cosmetic(id, p_price)), so neither the
-- earnings nor the prices were enforced anywhere. This migration:
--
--   1. multiplies every balance by 10: a right answer on a 1-point question is
--      now 10 gems, which leaves room to pay partial credit and points;
--   2. keeps the prices here (gem_prices), with what each purchase requires;
--   3. pays gems only through purpose-built functions that work out the amount
--      themselves and write one row per payment to gem_awards, whose unique key
--      makes every payment once-only:
--        award_session_gems   a finished quiz, from its own question_responses
--        claim_quest_gems     the day's quests, from quest_gem_rewards
--        claim_plan_bonus     Today's Study Plan bonus, from the day's quiz gems
--   4. sells streak freezes (buy_streak_freeze), the one thing bought again;
--   5. takes award_gems away from the browser.
--
-- What is still trusted: question_responses is written by the browser, so a
-- quiz's gems are as honest as its recorded answers. The caps below bound what
-- a forged session can pay. The prices quiz/src reads are held to the seed
-- rows below by quiz/src/lib/gemEconomy.test.ts.

-- ── 1. The rescale ──────────────────────────────────────────────────────────

UPDATE user_gems
   SET balance      = balance * 10,
       total_earned = total_earned * 10,
       total_spent  = total_spent * 10,
       updated_at   = now();

-- ── 2. Prices ───────────────────────────────────────────────────────────────

CREATE TABLE IF NOT EXISTS gem_prices (
  item_id   text    PRIMARY KEY,
  price     integer NOT NULL CHECK (price > 0),
  -- An item that must be owned first: a skin's character. Null for a skin of a
  -- free character (Fox, Koala, Frog), which everyone owns.
  requires  text,
  -- Dragon, Unicorn, Phoenix: sold once every paid real animal is owned.
  mythical  boolean NOT NULL DEFAULT false
);

ALTER TABLE gem_prices ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS "anyone can read gem prices" ON gem_prices;
CREATE POLICY "anyone can read gem prices" ON gem_prices FOR SELECT USING (true);

-- @gem-prices-start (read by gemEconomy.test.ts: one row per line)
INSERT INTO gem_prices (item_id, price, requires, mythical) VALUES
  ('character:bear',     400, NULL, false),
  ('character:penguin',  400, NULL, false),
  ('character:rabbit',   400, NULL, false),
  ('character:cat',      400, NULL, false),
  ('character:owl',      800, NULL, false),
  ('character:wolf',     800, NULL, false),
  ('character:octopus',  800, NULL, false),
  ('character:raccoon',  800, NULL, false),
  ('character:panda',    800, NULL, false),
  ('character:dragon',  3000, NULL, true),
  ('character:unicorn', 3000, NULL, true),
  ('character:phoenix', 3000, NULL, true),
  ('fox:crimson',        150, NULL, false),
  ('fox:arctic',         400, NULL, false),
  ('koala:rose',         150, NULL, false),
  ('koala:slate',        400, NULL, false),
  ('frog:azure',         150, NULL, false),
  ('frog:tropical',      400, NULL, false),
  ('owl:emerald',        150, 'character:owl', false),
  ('owl:snowy',          400, 'character:owl', false),
  ('wolf:shadow',        150, 'character:wolf', false),
  ('wolf:ivory',         400, 'character:wolf', false),
  ('octopus:coral',      150, 'character:octopus', false),
  ('octopus:abyss',      400, 'character:octopus', false),
  ('bear:black',         150, 'character:bear', false),
  ('bear:polar',         400, 'character:bear', false),
  ('penguin:gentoo',     150, 'character:penguin', false),
  ('penguin:emperor',    400, 'character:penguin', false),
  ('rabbit:dutch',       150, 'character:rabbit', false),
  ('rabbit:snowshoe',    400, 'character:rabbit', false),
  ('cat:tuxedo',         150, 'character:cat', false),
  ('cat:snowleopard',    400, 'character:cat', false),
  ('raccoon:blonde',     150, 'character:raccoon', false),
  ('raccoon:cozumel',    400, 'character:raccoon', false),
  ('panda:albino',       150, 'character:panda', false),
  ('panda:qinling',      400, 'character:panda', false),
  ('hat:beanie',         150, NULL, false),
  ('hat:party',          150, NULL, false),
  ('hat:eyeshade',       400, NULL, false),
  ('hat:mortarboard',    400, NULL, false),
  ('hat:tophat',         400, NULL, false),
  ('hat:crown',         1200, NULL, false),
  ('glasses:round',      150, NULL, false),
  ('glasses:halfmoon',   150, NULL, false),
  ('glasses:sunglasses', 400, NULL, false),
  ('glasses:monocle',    400, NULL, false),
  ('necklace:bowtie',    150, NULL, false),
  ('necklace:lanyard',   150, NULL, false),
  ('necklace:pearls',    400, NULL, false),
  ('necklace:chain',     400, NULL, false),
  ('necklace:medal',    1200, NULL, false),
  ('banner:custom',     1000, NULL, false)
ON CONFLICT (item_id) DO UPDATE
  SET price = EXCLUDED.price, requires = EXCLUDED.requires, mythical = EXCLUDED.mythical;
-- @gem-prices-end

-- ── 3. The ledger ───────────────────────────────────────────────────────────

CREATE TABLE IF NOT EXISTS gem_awards (
  id         bigserial   PRIMARY KEY,
  user_id    uuid        NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  reason     text        NOT NULL CHECK (reason IN ('session', 'quest', 'plan_bonus')),
  -- What was paid for: a session id, '<day>:<quest id>', '<day>:<exam>'.
  ref        text        NOT NULL,
  -- The exam a session's or a plan bonus's gems were for (the bank's label).
  exam       text,
  amount     integer     NOT NULL CHECK (amount > 0),
  created_at timestamptz NOT NULL DEFAULT now(),
  UNIQUE (user_id, reason, ref)
);

CREATE INDEX IF NOT EXISTS gem_awards_user_time_idx ON gem_awards (user_id, created_at);

ALTER TABLE gem_awards ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS "users can read their own gem awards" ON gem_awards;
CREATE POLICY "users can read their own gem awards"
  ON gem_awards FOR SELECT USING (auth.uid() = user_id);

-- What a quiz's answers are worth: the credit each one earned (0 to 1) and
-- the points its question carries. Written by the browser with the responses;
-- a row from before this migration has neither and counts as is_correct x 1.
ALTER TABLE question_responses ADD COLUMN IF NOT EXISTS credit real;
ALTER TABLE question_responses ADD COLUMN IF NOT EXISTS points real;

-- Quest rewards, by quest id. A study-plan focus quest's id is generated
-- ('concept-<slug>') and pays FOCUS_QUEST_GEMS, below.
CREATE TABLE IF NOT EXISTS quest_gem_rewards (
  quest_id text    PRIMARY KEY,
  gems     integer NOT NULL CHECK (gems > 0)
);

ALTER TABLE quest_gem_rewards ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS "anyone can read quest rewards" ON quest_gem_rewards;
CREATE POLICY "anyone can read quest rewards" ON quest_gem_rewards FOR SELECT USING (true);

-- @quest-rewards-start (read by gemEconomy.test.ts: one row per line)
INSERT INTO quest_gem_rewards (quest_id, gems) VALUES
  ('core-correct-2',  80),
  ('core-correct-3', 100),
  ('core-correct-4', 120),
  ('core-correct-5', 150),
  ('revive-1',       120),
  ('revive-2',       180),
  ('revive-3',       240),
  ('hard-2',         150),
  ('levelup-2',      140),
  ('perfect-1',      180),
  ('hard-3',         200),
  ('levelup-3',      180)
ON CONFLICT (quest_id) DO UPDATE SET gems = EXCLUDED.gems;
-- @quest-rewards-end

-- Adds gems to a balance. Internal: not callable from the browser.
CREATE OR REPLACE FUNCTION gem_credit(p_user uuid, p_amount integer)
RETURNS void
LANGUAGE sql
SECURITY DEFINER
SET search_path = public
AS $$
  INSERT INTO user_gems (user_id, balance, total_earned)
  VALUES (p_user, p_amount, p_amount)
  ON CONFLICT (user_id) DO UPDATE
    SET balance      = user_gems.balance + EXCLUDED.balance,
        total_earned = user_gems.total_earned + EXCLUDED.total_earned,
        updated_at   = now();
$$;

REVOKE ALL ON FUNCTION gem_credit(uuid, integer) FROM public, anon, authenticated;

-- A finished quiz's gems: 10 for every point of credit its answers earned,
-- a question's points capped at 10 and a session's gems at 1000. Paid once per
-- session; returns what was paid (0 when it already was, or nothing earned).
CREATE OR REPLACE FUNCTION award_session_gems(p_session_id uuid)
RETURNS integer
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  v_user   uuid := auth.uid();
  v_exam   text;
  v_amount integer;
  v_id     bigint;
BEGIN
  IF v_user IS NULL THEN RAISE EXCEPTION 'not authenticated'; END IF;

  SELECT exam INTO v_exam
  FROM quiz_sessions
  WHERE id = p_session_id AND user_id = v_user AND completed_at > now() - interval '1 day';
  IF NOT FOUND THEN RAISE EXCEPTION 'no recent session'; END IF;

  -- numeric, so a half rounds up as Math.round does in lib/gemEconomy.ts
  -- (a float would round 32.5 to 32).
  SELECT least(1000, round(10 * coalesce(sum(
           least(greatest(coalesce(credit, CASE WHEN is_correct THEN 1 ELSE 0 END), 0), 1)::numeric
           * least(greatest(coalesce(points, 1), 0), 10)::numeric
         ), 0)))::integer
    INTO v_amount
  FROM question_responses
  WHERE session_id = p_session_id AND user_id = v_user;

  IF v_amount <= 0 THEN RETURN 0; END IF;

  INSERT INTO gem_awards (user_id, reason, ref, exam, amount)
  VALUES (v_user, 'session', p_session_id::text, v_exam, v_amount)
  ON CONFLICT (user_id, reason, ref) DO NOTHING
  RETURNING id INTO v_id;
  IF v_id IS NULL THEN RETURN 0; END IF;

  PERFORM gem_credit(v_user, v_amount);
  RETURN v_amount;
END;
$$;

REVOKE ALL ON FUNCTION award_session_gems(uuid) FROM public, anon;
GRANT EXECUTE ON FUNCTION award_session_gems(uuid) TO authenticated;

-- The day's cleared quests. p_day is the reader's local day (within a day of
-- the server's), each quest is paid once per day, and no more than six quest
-- payments land in any 24 hours (two local days' boards). Returns the total.
CREATE OR REPLACE FUNCTION claim_quest_gems(p_day date, p_quest_ids text[])
RETURNS integer
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  focus_quest_gems constant integer := 140;
  v_user  uuid := auth.uid();
  v_quest text;
  v_gems  integer;
  v_id    bigint;
  v_total integer := 0;
BEGIN
  IF v_user IS NULL THEN RAISE EXCEPTION 'not authenticated'; END IF;
  IF p_day IS NULL OR p_day < current_date - 1 OR p_day > current_date + 1 THEN
    RAISE EXCEPTION 'day out of range';
  END IF;

  FOREACH v_quest IN ARRAY coalesce(p_quest_ids, '{}') LOOP
    IF (SELECT count(*) FROM gem_awards
        WHERE user_id = v_user AND reason = 'quest' AND created_at > now() - interval '24 hours') >= 6 THEN
      EXIT;
    END IF;

    SELECT gems INTO v_gems FROM quest_gem_rewards WHERE quest_id = v_quest;
    IF v_gems IS NULL AND v_quest LIKE 'concept-%' THEN v_gems := focus_quest_gems; END IF;
    CONTINUE WHEN v_gems IS NULL;

    v_id := NULL;
    INSERT INTO gem_awards (user_id, reason, ref, amount)
    VALUES (v_user, 'quest', p_day::text || ':' || v_quest, v_gems)
    ON CONFLICT (user_id, reason, ref) DO NOTHING
    RETURNING id INTO v_id;
    IF v_id IS NOT NULL THEN v_total := v_total + v_gems; END IF;
  END LOOP;

  IF v_total > 0 THEN PERFORM gem_credit(v_user, v_total); END IF;
  RETURN v_total;
END;
$$;

REVOKE ALL ON FUNCTION claim_quest_gems(date, text[]) FROM public, anon;
GRANT EXECUTE ON FUNCTION claim_quest_gems(date, text[]) TO authenticated;

-- Today's Study Plan bonus: the gems this exam's quizzes paid in the last 24
-- hours, paid again, less any plan bonus on it already paid in that time.
-- Once per exam per local day. Returns what was paid.
CREATE OR REPLACE FUNCTION claim_plan_bonus(p_day date, p_exam text)
RETURNS integer
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  v_user   uuid := auth.uid();
  v_amount integer;
  v_id     bigint;
BEGIN
  IF v_user IS NULL THEN RAISE EXCEPTION 'not authenticated'; END IF;
  IF p_day IS NULL OR p_day < current_date - 1 OR p_day > current_date + 1 THEN
    RAISE EXCEPTION 'day out of range';
  END IF;

  SELECT coalesce(sum(CASE WHEN reason = 'session' THEN amount ELSE -amount END), 0)::integer
    INTO v_amount
  FROM gem_awards
  WHERE user_id = v_user AND exam = p_exam
    AND reason IN ('session', 'plan_bonus')
    AND created_at > now() - interval '24 hours';

  IF v_amount <= 0 THEN RETURN 0; END IF;

  INSERT INTO gem_awards (user_id, reason, ref, exam, amount)
  VALUES (v_user, 'plan_bonus', p_day::text || ':' || p_exam, p_exam, v_amount)
  ON CONFLICT (user_id, reason, ref) DO NOTHING
  RETURNING id INTO v_id;
  IF v_id IS NULL THEN RETURN 0; END IF;

  PERFORM gem_credit(v_user, v_amount);
  RETURN v_amount;
END;
$$;

REVOKE ALL ON FUNCTION claim_plan_bonus(date, text) FROM public, anon;
GRANT EXECUTE ON FUNCTION claim_plan_bonus(date, text) TO authenticated;

-- ── Spending ────────────────────────────────────────────────────────────────

-- Buys one item at the price above. A skin needs its character; a mythical
-- character needs every paid real animal. Errors are the words the shop shows.
CREATE OR REPLACE FUNCTION purchase_item(p_item_id text)
RETURNS user_cosmetics
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  v_user    uuid := auth.uid();
  v_item    gem_prices;
  v_balance integer;
  v_row     user_cosmetics;
BEGIN
  IF v_user IS NULL THEN RAISE EXCEPTION 'not authenticated'; END IF;

  SELECT * INTO v_item FROM gem_prices WHERE item_id = p_item_id;
  IF NOT FOUND THEN RAISE EXCEPTION 'not for sale'; END IF;

  IF EXISTS (SELECT 1 FROM user_cosmetics WHERE user_id = v_user AND cosmetic_id = p_item_id) THEN
    RAISE EXCEPTION 'cosmetic already owned';
  END IF;

  IF v_item.requires IS NOT NULL AND NOT EXISTS (
    SELECT 1 FROM user_cosmetics WHERE user_id = v_user AND cosmetic_id = v_item.requires
  ) THEN
    RAISE EXCEPTION 'character not owned';
  END IF;

  IF v_item.mythical AND EXISTS (
    SELECT 1 FROM gem_prices p
    WHERE p.item_id LIKE 'character:%' AND NOT p.mythical
      AND NOT EXISTS (SELECT 1 FROM user_cosmetics c WHERE c.user_id = v_user AND c.cosmetic_id = p.item_id)
  ) THEN
    RAISE EXCEPTION 'collection not complete';
  END IF;

  SELECT balance INTO v_balance FROM user_gems WHERE user_id = v_user FOR UPDATE;
  IF v_balance IS NULL OR v_balance < v_item.price THEN
    RAISE EXCEPTION 'insufficient gems';
  END IF;

  UPDATE user_gems
     SET balance = balance - v_item.price,
         total_spent = total_spent + v_item.price,
         updated_at = now()
   WHERE user_id = v_user;

  INSERT INTO user_cosmetics (user_id, cosmetic_id)
  VALUES (v_user, p_item_id)
  RETURNING * INTO v_row;
  RETURN v_row;
END;
$$;

REVOKE ALL ON FUNCTION purchase_item(text) FROM public, anon;
GRANT EXECUTE ON FUNCTION purchase_item(text) TO authenticated;

-- The old purchase, kept for a browser still on the old build: the price it
-- sends is ignored and the table's is charged.
CREATE OR REPLACE FUNCTION purchase_cosmetic(p_cosmetic_id text, p_price integer)
RETURNS user_cosmetics
LANGUAGE sql
SECURITY DEFINER
SET search_path = public
AS $$
  SELECT * FROM purchase_item(p_cosmetic_id);
$$;

-- A streak freeze: 500 gems, at most 2 held.
CREATE OR REPLACE FUNCTION buy_streak_freeze()
RETURNS integer
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  freeze_price constant integer := 500;
  max_freezes  constant integer := 2;
  v_user    uuid := auth.uid();
  v_freezes integer;
  v_balance integer;
BEGIN
  IF v_user IS NULL THEN RAISE EXCEPTION 'not authenticated'; END IF;

  INSERT INTO user_streaks (user_id) VALUES (v_user) ON CONFLICT (user_id) DO NOTHING;
  SELECT freezes INTO v_freezes FROM user_streaks WHERE user_id = v_user FOR UPDATE;
  IF v_freezes >= max_freezes THEN RAISE EXCEPTION 'freezes full'; END IF;

  SELECT balance INTO v_balance FROM user_gems WHERE user_id = v_user FOR UPDATE;
  IF v_balance IS NULL OR v_balance < freeze_price THEN RAISE EXCEPTION 'insufficient gems'; END IF;

  UPDATE user_gems
     SET balance = balance - freeze_price,
         total_spent = total_spent + freeze_price,
         updated_at = now()
   WHERE user_id = v_user;
  UPDATE user_streaks SET freezes = freezes + 1, updated_at = now()
   WHERE user_id = v_user
  RETURNING freezes INTO v_freezes;
  RETURN v_freezes;
END;
$$;

REVOKE ALL ON FUNCTION buy_streak_freeze() FROM public, anon;
GRANT EXECUTE ON FUNCTION buy_streak_freeze() TO authenticated;

-- ── 5. award_gems leaves the browser ────────────────────────────────────────

REVOKE ALL ON FUNCTION award_gems(integer) FROM public, anon, authenticated;
GRANT EXECUTE ON FUNCTION award_gems(integer) TO service_role;
