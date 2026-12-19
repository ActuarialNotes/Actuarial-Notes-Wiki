-- When the account's current run of Pro began, so the app's Pro tag can thank
-- the reader for having Pro for so many months or years.
--
-- The Stripe webhook and stripe-sync-session write it from the subscription's
-- own start date (supabase/functions/_shared/subscription.ts). A row that
-- becomes Pro without it — a code's Pro (redeem-beta-code), a hand extension —
-- gets the moment it became Pro from the trigger below, and keeps it while it
-- stays Pro. When Pro ends the date is cleared, so a later return starts over.

ALTER TABLE user_subscriptions
  ADD COLUMN IF NOT EXISTS pro_since timestamptz;

CREATE OR REPLACE FUNCTION user_subscriptions_pro_since()
RETURNS trigger
LANGUAGE plpgsql
AS $$
BEGIN
  IF NEW.tier <> 'premium' THEN
    NEW.pro_since := NULL;
  ELSIF NEW.pro_since IS NULL THEN
    NEW.pro_since := CASE
      WHEN TG_OP = 'UPDATE' AND OLD.tier = 'premium' THEN COALESCE(OLD.pro_since, now())
      ELSE now()
    END;
  END IF;
  RETURN NEW;
END;
$$;

DROP TRIGGER IF EXISTS user_subscriptions_pro_since ON user_subscriptions;
CREATE TRIGGER user_subscriptions_pro_since
  BEFORE INSERT OR UPDATE ON user_subscriptions
  FOR EACH ROW EXECUTE FUNCTION user_subscriptions_pro_since();

-- Rows already Pro: a code's Pro from the day the code was redeemed. A Stripe
-- row is filled with its real start date on its next webhook or Restore
-- purchase; until then it is left blank and the tag thanks without a length.
UPDATE user_subscriptions s
   SET pro_since = r.redeemed_at
  FROM beta_code_redemptions r
 WHERE r.user_id = s.user_id
   AND s.tier = 'premium'
   AND s.stripe_subscription_id IS NULL
   AND s.pro_since IS NULL;
