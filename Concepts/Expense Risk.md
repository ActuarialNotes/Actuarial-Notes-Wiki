---
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-24
  last_checked_by: agent:validate-chk-f3ila
  content_hash: sha256:821ac84b1d84cf231a727db6c63c289cc0e6ccfbc9fb7afe18575fb029481669
  sources:
    - "CIA, Financial Condition Testing (August 27, 2025), Appendix A, section 8, sha256:a7000684b226d0bc23a50fb6fa1e4193da8ebfa05ea0aea619df186acb3aa3f8 — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=623006&fid=623007"
    - "OSFI, Life Insurance Capital Adequacy Test (2025), section 6.6, sha256:55fb9c560cdc2013e3b61733db0203d2853bd97f8126362b175bfc7edcf9d837 — https://www.osfi-bsif.gc.ca/en/guidance/guidance-library/life-insurance-capital-adequacy-test-guideline-2025"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Expense Risk.md
---

An **Expense Risk** is the risk that running an insurer's business costs more than its prices and liabilities assumed. In OSFI's capital test for life insurers, the [[LICAT]], it is one of the insurance risks, and it covers the cost of servicing policies already sold.

A life insurer is exposed for a long time, because a premium set today may have to pay a policy's administration for forty years.

## Sources

The CIA's guidance on [[FCT|financial condition testing]] describes these sources for a life insurer:

| Source | How it raises the cost |
| --- | --- |
| Inflation | Total expenses and the cost of each policy both rise |
| Old technology | Competitors with newer systems serve a policy for less |
| Court awards and data breaches | A single event brings damages, legal and recovery costs |
| Guarantee fund assessments | Another insurer fails, and the rest of the industry pays |
| Company structure | A parent changes how it shares overhead among its companies |
| Mergers and new blocks | The planned savings arrive late or are smaller than forecast |

The number of policies matters too. Overhead doesn't fall when policies [[Lapse|lapse]] or sales are low, so each policy left has to carry more of it.

> [!example]- What does a wave of lapses do to this insurer's cost per policy? {Example}
> Administration costs $\$6$ million a year in overhead plus $\$40$ for each policy. The insurer has 100,000 policies, and its premiums allow $\$100$ a year for each. Lapses then reduce the block to 80,000.
>
> > [!answer]-
> > - Before: $6{,}000{,}000/100{,}000 + 40 = \$100$, equal to the allowance.
> > - After: $6{,}000{,}000/80{,}000 + 40 = \$115$.
> > - The shortfall is $80{,}000(115 - 100) = \$1.2$ million a year.
> > - Raising the charge could cause more lapses, so the insurer first looks at its overhead.

## Required capital in Canada

The LICAT guideline (2025) applies one permanent shock to best estimate expenses, inflation included. It is an increase of 20% in the first year and 10% in every later year. The required capital is

> $$RC = PV(\text{shocked expenses}) - PV(\text{best estimate expenses})$$

The shock applies to maintenance expenses. Premium taxes, investment income tax and any expense that a third party has guaranteed by contract are left out.

> [!example]- What capital does this block need for expense risk? {Example}
> Best estimate maintenance expenses are $\$10$, $\$9$ and $\$8$ million at the end of the next three years, and none after that. The discount rate is LICAT's 5.3% for Canada.
>
> > [!answer]-
> > - The extra expenses are $0.20(10) = 2.0$, $0.10(9) = 0.9$ and $0.10(8) = 0.8$.
> > - Their present value is $2.0/1.053 + 0.9/1.053^2 + 0.8/1.053^3 = 3.396$.
> > - The required capital is about $\$3.4$ million.

## Managing it

The CIA's guidance notes that management has more influence over expenses than over other assumptions. An insurer can set budgets in line with the expenses in its prices, compare actual unit costs with those assumed, replace fixed costs with ones that vary with volume, or pay an outside administrator a guaranteed fee. A guaranteed fee moves the risk to the administrator, and it brings [[Counterparty Risk|counterparty risk]] in return.

> [!trap] Counting expense risk as operational risk
> A data breach is an [[Operational Risk|operational]] event, and its cost shows up in expenses. A rise in the ordinary cost of servicing a policy involves no failure. Record each scenario in one category so that its cost is counted once.
