# Pro's plans, the free guarantee and invoices

Built 2027-01-02, the maintainer's request (roadmap P1, D-P3).

## The plans

| Plan | Price (USD) | A month |
|---|---|---|
| 1 month | $10 | $10 |
| 3 months | $25 | $8.33 |
| 6 months | $45 | $7.50 |
| 1 year | $85 | $7.08 |

Each renews at its own length until it is cancelled on the billing page. The line under Get Pro says
so. The page opens on the shortest plan that runs past the reader's exam date, marked "Covers Exam P
on Jan 14", and on 6 months when there is no date.

**To change a price**, edit both `quiz/src/lib/proPlans.ts` (what the page prints) and
`supabase/functions/_shared/proPlans.ts` (what checkout charges). `proPlans.test.ts` fails if they
differ. The month is the exception: its price is the Stripe price `STRIPE_PREMIUM_PRICE_ID` names, so
change that as well.

**Nothing is set up in Stripe by hand.** `stripe-create-checkout` finds a longer plan's price by its
lookup key (`pro_three_months`, `pro_six_months`, `pro_year`) on the month's product, and makes it the
first time it is bought. When a plan's amount changes, a new price takes the key and subscribers on the
old one keep what they pay.

The function sends back the plan it sold, and the page opens checkout only if it is the one picked: a
function deployed before the plans would sell the month.

**Not built:** moving from one plan to another. A subscriber cancels on the billing page and picks a new
plan when theirs ends. Stripe's billing page can offer the switch if the prices are added to its
settings once they exist.

## Every exam

**Every Exam, One Price** is the Upgrade page's first card (`EveryExamCard.tsx`): a major feature, at the
maintainer's request. It shows the ladder's logos and counts
the other exams out of development: all of them at once pushed the prices off the first screen. Free covers every exam too, so it is
also the first row of the table, ticked in both columns.

## The free guarantee

The Upgrade page's table lists Free beside Pro and says under it: **Everything in the Free column stays
free.** The list is `FREE_FEATURES` in `quiz/src/lib/upgradeBenefits.ts`. Nothing on it may be put
behind Pro, and a line goes on it only when no surface checks `isPro` for it.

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
