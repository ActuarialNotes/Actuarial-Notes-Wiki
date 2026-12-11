# Pro passes

Pro can be bought two ways: the **monthly subscription** ($10 a month, renews until
cancelled) or a **pass**: **3 months for $25** or **6 months for $50**, paid once, that
gives every exam's Pro for that time and doesn't renew. A pass exists so a candidate can
expense it to their employer: one payment, one invoice, a fixed end date.

Built 2026-12-11 (roadmap G11).

## What the reader sees

- **Upgrade** (`pages/Upgrade.tsx`): the price card names the chosen plan's price ("$25 for
  3 months") over three rows, Monthly, 3-month pass and 6-month pass (`PlanChoice`). A pass's
  row says what it comes to a month, paid once. The foot's one button buys the chosen plan
  (**Get Pro**, **Buy the 3-month pass**, **Buy the 6-month pass**) and its terms are under
  it. `?plan=3m` / `?plan=6m` opens on a pass.
- With Pro that has an end and no bill (a pass, an access key), Upgrade offers the passes
  only, and says the months are added after the date the reader's Pro runs to. A subscriber,
  an account whose payment failed, and a beta tester are offered nothing (`offeredPlans`).
- **Settings → Pro** reads **Pass**. Its sheet gives the end date, says it doesn't renew,
  lists the passes bought (`purchaseLine`), opens the billing page with **See invoices**
  (Stripe's portal lists the pass's invoice), and **Add months with a pass**.

## How it works

```
Upgrade ──plan──► stripe-create-checkout ──► Stripe Checkout (mode: payment, invoice on)
                                                   │
             checkout.session.completed / async_payment_succeeded
                                                   ▼
           stripe-webhook ─┐                grant_pro_pass(session) ──► pro_pass_purchases
 /dashboard?upgraded=1 ──► stripe-sync-session ─┘                    └► user_subscriptions
```

- `lib/proPlans.ts` is the plans as the app draws them (prices, months, words), what is
  offered to whom, and the end date a pass gives (`passEnd`). Pure and tested.
- `supabase/functions/_shared/pass.ts` is the passes as the server sells them (months, the
  secret naming each Stripe Price, the invoice's description) and `grantPass`, which the
  webhook and the redirect back both call. `proPlans.test.ts` reads it and the migration to
  keep the months in step.
- `grant_pro_pass` (`supabase/migrations/20261211_pro_passes.sql`) does the work in one
  transaction: it records the checkout session in `pro_pass_purchases` (the primary key, so a
  session is counted once, whichever of the webhook and the redirect arrives first) and sets
  `user_subscriptions` to Pro until the end of the Pro the account had left plus the pass's
  months, with no subscription id. Only the service role may call it.
  `supabase/tests/pro_passes.sql` tests it.
- `readSubscription` reads such a row as Pro with no bill; `fromPass` is set when the account
  has a pass on record (`useSubscription` reads the reader's own `pro_pass_purchases` rows).

## Rules kept

1. **A pass never touches a subscription.** A subscription's period is Stripe's to set, and
   its next renewal would overwrite the months. Checkout refuses a pass to an account with a
   live subscription (`has_subscription`, 409). If one gets through anyway (a race),
   `grant_pro_pass` records the purchase with no dates and the function logs it: refund it.
2. **A subscription doesn't waste a pass.** Starting the monthly subscription with pass time
   left sets the subscription's `trial_end` to the pass's end, so the first charge waits until
   the pass runs out (when that date is between two days and about two years away, Stripe's
   limits).
3. **An old subscription's events can't undo a pass.** The webhook ignores an event about an
   ended subscription unless the row still holds that subscription's id (a pass's row holds
   none).
4. **A pass is applied once its payment clears.** Card payments clear at checkout; a bank
   debit clears later, on `checkout.session.async_payment_succeeded`.

## Setting it up (the maintainer)

1. Apply `supabase/migrations/20261211_pro_passes.sql`.
2. In Stripe, make two **one-time** Prices on the Pro product: $25 and $50.
3. `supabase secrets set STRIPE_PASS_3M_PRICE_ID=price_… STRIPE_PASS_6M_PRICE_ID=price_…`
4. Add `checkout.session.async_payment_succeeded` to the webhook endpoint's events
   (`checkout.session.completed` is already on it).
5. In the customer portal's settings, keep **Invoice history** on: it is where a pass's
   invoice is found again.
6. In Stripe's email settings, keep emails for successful payments and finalized invoices
   on, so the invoice is sent at checkout.

The edge functions deploy on merge (`deploy-functions.yml`). Until step 3 is done, choosing
a pass shows "Checkout didn't open" and the secret's name is in the function's log.

## Not done

- **Refunds** don't take Pro away: a refunded pass keeps its months until changed by hand
  (set `current_period_end` back, or delete the `user_subscriptions` row's Pro).
- The invoice carries the reader's email and name as Stripe has them. A company name or tax
  ID on the invoice would need Checkout's `tax_id_collection` (and `customer_update`), not
  turned on.
- The Store's Pro row still reads "$10 / month".
