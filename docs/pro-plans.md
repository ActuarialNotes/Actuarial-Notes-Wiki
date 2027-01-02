# Pro's plans, the free guarantee and invoices

Built 2027-01-02, the maintainer's request (roadmap P1, D-P3).

## The plans

One-time passes, at the prices recommended to the maintainer and chosen on 2027-01-02. A renewing
month is $10, and the longer the plan, the more dollars renewing saves and the less it costs a month (the
maintainer, 2027-01-02). The switch **Auto-renew, save 33–35%** under the plans is off until
the reader turns it on, and each plan says what renewing saves on it.

| Plan | Paid once | With auto-renew | Saves | A month, renewing |
|---|---|---|---|---|
| 1 month | $15 | $10 | $5 (33%) | $10 |
| 3 months | $39 | $25 | $14 (35%) | $8.33 |
| 6 months | $69 | $45 | $24 (34%) | $7.50 |
| 1 year | $129 | $85 | $44 (34%) | $7.08 |

Each plan prints its saving in dollars, which grows with the plan; the percents don't quite.
The savings are worked out from the prices (`planSaving`, `savingRange`), with percents rounded down so
none is overstated. `proPlans.test.ts` fails if a longer plan saves less or costs more a month.

The line under Get Pro says which it is: "$69, paid once. It won’t renew." or "$45 today, then every
6 months until you cancel." The page opens on the shortest plan that runs past the reader's exam date,
marked "Covers Exam P on Jan 14", and on 6 months when there is no date.

**To change a price**, edit both `quiz/src/lib/proPlans.ts` (what the page prints) and
`supabase/functions/_shared/proPlans.ts` (what checkout charges). `proPlans.test.ts` fails if they
differ.

**Nothing is set up in Stripe by hand.** A pass is a one-time payment priced as it is sold. A renewing
plan's price is found by its lookup key (`pro_month`, `pro_three_months`, …) on Pro's product and made
the first time it is bought; when its amount changes, a new price takes the key and subscribers on the
old one keep what they pay. `STRIPE_PREMIUM_PRICE_ID` only says the product and currency. Nobody is sold
that price now, and those who were keep it.

The function sends back the plan it sold and whether it renews, and the page opens checkout only if both
are what was picked.

## How a pass becomes Pro

- **Apply `20270102_pro_passes.sql` before the functions deploy.** Until then checkout refuses to sell a
  pass, because nothing could record it.
- `stripe-webhook` and `stripe-sync-session` both report a paid pass to `grant_pro_pass`, which adds a
  checkout session's time once. Restore purchase reports every pass the customer has paid for.
- A pass bought with Pro time left (a pass, a code, an extension) starts when that ends. Upgrade offers
  only passes while one is running: a subscription would charge for time already paid.
- A pass paid for on an account with a live subscription adds nothing and is logged with `REFUND`.
- `pass_ends_at` marks Pro as a pass's while it equals `current_period_end`.
- **Refunds are by hand.** Refunding a pass in Stripe does not end Pro: set `current_period_end` on the
  account's row as well.

**Not built:** an email before a pass ends; moving a subscriber from one plan to another (they cancel, and
pick a new plan when theirs ends).

## Every exam

**Every Exam, One Price** is the Upgrade page's card under the prices (`EveryExamCard.tsx`): a major feature, at the
maintainer's request. It shows the ladder's logos and counts
the other exams out of development: all of them at once pushed the prices off the first screen. Free covers every exam too, so it is
also the first row of the table, ticked in both columns.

## The free guarantee

The Upgrade page's table lists Free beside Pro and says under it: **Everything in Free stays free.** Every
feature has a name and a short line, and Pro's rows sit on a shaded block. The list is `FREE_FEATURES` in `quiz/src/lib/upgradeBenefits.ts`. Nothing on it may be put
behind Pro, and a line goes on it only when no surface checks `isPro` for it.

## What the page explains

- **The headline follows where the reader came from** (`?for=`, `upgradeHeadline` in `lib/upgradeExam.ts`).
  The maintainer asked for that to stay (2027-01-02).
- The prices come straight after it, then Every Exam, then the table.
- **Every Pro feature is explained**: its row in the table opens on two or three sentences, and most on a
  picture to try. The one the reader came for is first and starts open. Free's features get a line each.
- A feature that is Pro's belongs in `BENEFITS` (`pages/Upgrade.tsx`), or the table isn't the whole list.

## Invoices

- **Before paying:** the switch **I'm getting reimbursed** on Upgrade asks for the exam, a name, an employer and
  a reference. The exam starts on the one in focus and prints as **Study materials for: Exam P (SOA)**,
  because employers pay back an exam's materials, not a subscription to a platform (the maintainer,
  2027-01-02). The line item still says what was bought, Pro: the exam is what it was bought for. They are saved on the Stripe customer before checkout opens, so the first invoice has them.
- **After paying:** the welcome to Pro has **Get your invoice**, and Settings has an **Invoices** row
  (`/settings#invoices`) for any account with a Stripe customer, a lapsed one included. Each paid invoice
  is a link to Stripe's PDF, and the details can be changed for the next one.
- A paid invoice can't be changed: that is Stripe's rule.
- `stripe-invoices` reads and saves only the signed-in account's own customer. The details are kept in
  Stripe, never in the database.
