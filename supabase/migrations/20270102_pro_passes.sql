-- One-time passes to Pro (docs/pro-plans.md): paid once, for 1, 3, 6 or 12
-- months, with no Stripe subscription behind them. Apply this before the edge
-- functions that sell them deploy; until then checkout for a pass won't open.
--
-- A pass's time is added once per checkout session, however many times Stripe
-- or the app reports it. A pass bought with time left starts when that ends.

CREATE TABLE IF NOT EXISTS pro_passes (
  session_id text        PRIMARY KEY,
  user_id    uuid        NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  plan       text        NOT NULL,
  starts_at  timestamptz NOT NULL,
  ends_at    timestamptz NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX IF NOT EXISTS pro_passes_user_idx ON pro_passes (user_id);

-- Written and read by the edge functions alone: no policies, on purpose.
ALTER TABLE pro_passes ENABLE ROW LEVEL SECURITY;

-- When the account's last pass ends. Pro is from a pass while this equals
-- current_period_end; whatever writes that next (a subscription, a code, an
-- extension) moves it, and the two stop matching.
ALTER TABLE user_subscriptions ADD COLUMN IF NOT EXISTS pass_ends_at timestamptz;

-- Add a paid pass to an account. Returns when the pass ends, or NULL when it
-- could not be added because the account has a live subscription or Pro with no
-- end: the payment bought nothing, so the caller logs it to be refunded.
CREATE OR REPLACE FUNCTION grant_pro_pass(
  p_session text, p_user uuid, p_plan text, p_months integer, p_customer text
) RETURNS timestamptz
LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
DECLARE
  v_row    user_subscriptions%ROWTYPE;
  v_ends   timestamptz;
  v_starts timestamptz;
  v_active boolean;
BEGIN
  IF p_months IS NULL OR p_months NOT BETWEEN 1 AND 12 THEN
    RAISE EXCEPTION 'A pass is 1 to 12 months, not %', p_months;
  END IF;

  INSERT INTO user_subscriptions (user_id) VALUES (p_user) ON CONFLICT (user_id) DO NOTHING;
  -- Held to the end, so two reports of one payment are taken in turn.
  SELECT * INTO v_row FROM user_subscriptions WHERE user_id = p_user FOR UPDATE;

  SELECT ends_at INTO v_ends FROM pro_passes WHERE session_id = p_session;
  IF FOUND THEN RETURN v_ends; END IF;

  IF v_row.tier = 'premium' AND v_row.status <> 'canceled' AND v_row.stripe_subscription_id IS NOT NULL THEN
    RETURN NULL;
  END IF;
  v_active := v_row.tier = 'premium' AND v_row.status IN ('active', 'past_due')
    AND (v_row.current_period_end IS NULL OR v_row.current_period_end > now());
  IF v_active AND v_row.current_period_end IS NULL THEN RETURN NULL; END IF;

  v_starts := CASE WHEN v_active THEN v_row.current_period_end ELSE now() END;
  v_ends := v_starts + make_interval(months => p_months);

  INSERT INTO pro_passes (session_id, user_id, plan, starts_at, ends_at)
  VALUES (p_session, p_user, p_plan, v_starts, v_ends);

  UPDATE user_subscriptions SET
    tier = 'premium',
    status = 'active',
    current_period_end = v_ends,
    pass_ends_at = v_ends,
    stripe_subscription_id = NULL,
    stripe_customer_id = coalesce(p_customer, stripe_customer_id),
    cancel_at_period_end = false,
    pro_since = CASE WHEN v_active THEN coalesce(pro_since, now()) ELSE now() END,
    updated_at = now()
  WHERE user_id = p_user;
  RETURN v_ends;
END
$$;

REVOKE ALL ON FUNCTION grant_pro_pass(text, uuid, text, integer, text) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION grant_pro_pass(text, uuid, text, integer, text) TO service_role;
