-- A subscription cancelled on Stripe's billing page stays paid to the end of
-- its period: Stripe keeps it `active` with `cancel_at_period_end` set, and only
-- ends it on that date. Stored so the app can say "Ends <date>" rather than
-- "Renews <date>". Written by the stripe-webhook and stripe-sync-session
-- functions (supabase/functions/_shared/subscription.ts), which still write the
-- rest of the row on a database without this column.

ALTER TABLE user_subscriptions
  ADD COLUMN IF NOT EXISTS cancel_at_period_end boolean NOT NULL DEFAULT false;
