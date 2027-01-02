---
paths:
  - "quiz/src/pages/Upgrade.tsx"
  - "quiz/src/components/{PlanPicker,TierTable,InvoiceFields}.tsx"
  - "quiz/src/components/you/InvoicesSheet.tsx"
  - "quiz/src/lib/{proPlans,proInvoices,upgradeBenefits,billing,subscription}*"
  - "supabase/functions/stripe-*/**"
  - "supabase/migrations/*pro_passes.sql"
  - "supabase/functions/_shared/{proPlans,proPass,invoiceDetails,subscription}.ts"
---

# Pro's plans and invoices

`docs/pro-plans.md` is the full account.

- **Prices are mirrored**: `quiz/src/lib/proPlans.ts` prints them and
  `supabase/functions/_shared/proPlans.ts` charges them. Change both. Never type a price into a screen.
- **A pass has no subscription behind it.** Only `grant_pro_pass` adds its time, once per checkout
  session (`supabase/tests/pro_passes.sql`). Auto-renew is off until the reader turns it on.
- **Nothing in `FREE_FEATURES` may go behind Pro** (`lib/upgradeBenefits.ts`): the Upgrade page
  promises it stays free.
- A new edge function has to be added to `.github/workflows/deploy-functions.yml`, or it never deploys.
- Invoice details go on the Stripe customer **before** checkout: a paid invoice can't be changed.
