-- Pro passes: Pro for a fixed number of months (3 or 6), paid once through
-- Stripe Checkout (mode `payment`) rather than as a subscription, so a
-- candidate can expense it to their employer. Sold beside the monthly
-- subscription on the Upgrade page; see docs/pro-passes.md.
--
-- One row per paid checkout session. The row is the receipt the app keeps and
-- the guard that a payment is counted once: the webhook and the redirect back
-- to the app (stripe-sync-session) both call grant_pro_pass for the same
-- session, and only the first adds months.
--
-- Requires 20260523_user_subscriptions.sql.

CREATE TABLE IF NOT EXISTS pro_pass_purchases (
  checkout_session_id text        PRIMARY KEY,
  user_id             uuid        NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  pass                text        NOT NULL CHECK (pass IN ('3m', '6m')),
  months              integer     NOT NULL CHECK (months IN (3, 6)),
  amount_total        integer,
  currency            text,
  -- The Pro the pass bought: from the end of any Pro time left, for `months`.
  -- Null when the pass couldn't be applied (the account had a live
  -- subscription, whose period is Stripe's to set): a payment to refund.
  pro_from            timestamptz,
  pro_until           timestamptz,
  created_at          timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS pro_pass_purchases_user_idx ON pro_pass_purchases (user_id, created_at DESC);

ALTER TABLE pro_pass_purchases ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "users can read their own passes" ON pro_pass_purchases;
CREATE POLICY "users can read their own passes"
  ON pro_pass_purchases FOR SELECT
  USING (auth.uid() = user_id);

-- Record a paid pass and add its months to the account's Pro, once.
--
-- Returns the pass's row. Called again for the same session it changes nothing
-- and returns the row as first written. The months start at the end of the Pro
-- the account already has (a pass, an access key), or now. An account paying
-- by subscription isn't extended: its row belongs to the Stripe webhook, which
-- would overwrite the date. Checkout refuses that case, so reaching it means a
-- race; the purchase is kept with no dates, for a refund.
CREATE OR REPLACE FUNCTION grant_pro_pass(
  p_session_id   text,
  p_user_id      uuid,
  p_pass         text,
  p_amount_total integer,
  p_currency     text
) RETURNS pro_pass_purchases
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  v_months integer;
  v_row    pro_pass_purchases;
  v_sub    user_subscriptions;
  v_now    timestamptz := now();
  v_from   timestamptz;
  v_until  timestamptz;
BEGIN
  v_months := CASE p_pass WHEN '3m' THEN 3 WHEN '6m' THEN 6 END;
  IF v_months IS NULL THEN
    RAISE EXCEPTION 'unknown pass %', p_pass;
  END IF;

  INSERT INTO pro_pass_purchases (checkout_session_id, user_id, pass, months, amount_total, currency)
  VALUES (p_session_id, p_user_id, p_pass, v_months, p_amount_total, p_currency)
  ON CONFLICT (checkout_session_id) DO NOTHING
  RETURNING * INTO v_row;

  IF NOT FOUND THEN
    SELECT * INTO v_row FROM pro_pass_purchases WHERE checkout_session_id = p_session_id;
    RETURN v_row;
  END IF;

  SELECT * INTO v_sub FROM user_subscriptions WHERE user_id = p_user_id FOR UPDATE;

  IF FOUND AND v_sub.tier = 'premium' AND v_sub.status <> 'canceled'
     AND v_sub.stripe_subscription_id IS NOT NULL THEN
    RETURN v_row;
  END IF;

  v_from := v_now;
  IF FOUND AND v_sub.tier = 'premium' AND v_sub.status IN ('active', 'past_due')
     AND v_sub.current_period_end IS NOT NULL AND v_sub.current_period_end > v_now THEN
    v_from := v_sub.current_period_end;
  END IF;
  v_until := v_from + make_interval(months => v_months);

  INSERT INTO user_subscriptions (user_id, tier, status, current_period_end, stripe_subscription_id, updated_at)
  VALUES (p_user_id, 'premium', 'active', v_until, NULL, v_now)
  ON CONFLICT (user_id) DO UPDATE SET
    tier = 'premium',
    status = 'active',
    current_period_end = EXCLUDED.current_period_end,
    stripe_subscription_id = NULL,
    updated_at = EXCLUDED.updated_at;

  UPDATE pro_pass_purchases SET pro_from = v_from, pro_until = v_until
  WHERE checkout_session_id = p_session_id
  RETURNING * INTO v_row;

  RETURN v_row;
END;
$$;

REVOKE ALL ON FUNCTION grant_pro_pass(text, uuid, text, integer, text) FROM PUBLIC;
REVOKE ALL ON FUNCTION grant_pro_pass(text, uuid, text, integer, text) FROM anon, authenticated;
GRANT EXECUTE ON FUNCTION grant_pro_pass(text, uuid, text, integer, text) TO service_role;
