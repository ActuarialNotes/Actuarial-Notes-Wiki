---
paths:
  - "quiz/src/pages/Upgrade.tsx"
  - "quiz/src/components/{PlanPicker,TierTable,InvoiceFields}.tsx"
  - "quiz/src/components/you/InvoicesSheet.tsx"
  - "quiz/src/lib/{proPlans,proInvoices,upgradeBenefits,billing,subscription}*"
  - "supabase/functions/stripe-*/**"
  - "supabase/functions/_shared/{proPlans,invoiceDetails,subscription}.ts"
---

# Pro's plans and invoices

`docs/pro-plans.md` is the full account.

- **Prices are mirrored**: `quiz/src/lib/proPlans.ts` prints them and
  `supabase/functions/_shared/proPlans.ts` charges them. Change both. Never type a price into a screen.
- **Nothing in `FREE_FEATURES` may go behind Pro** (`lib/upgradeBenefits.ts`): the Upgrade page
  promises it stays free.
- A new edge function has to be added to `.github/workflows/deploy-functions.yml`, or it never deploys.
- Invoice details go on the Stripe customer **before** checkout: a paid invoice can't be changed.
