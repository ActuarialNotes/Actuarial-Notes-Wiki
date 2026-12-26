---
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-25
  last_checked_by: agent:validate-chk-f1ret
  content_hash: sha256:10b4f8495fbe2bfb60a7d40837d5c90c4f723038ce84a5f97c5942441638beb0
  sources:
    - "Ontario, Pension Benefits Act, R.S.O. 1990, c. P.8, ss. 37, 42 and 50, sha256:3b3548ced9b61ec75d64cc5ceb06fb549189c36bcc3e4725152ca19b43ca8939 — https://www.ontario.ca/laws/statute/90p08"
    - "CIA, Standards of Practice (revised April 1, 2026), 3500, sha256:cc9fedc79c4d758a081d75d157071edef0b26dbcdc7968fe12b7700179344a6c — https://www.cia-ica.ca/publications/226011e/"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Termination Benefit.md
---

A **Termination Benefit** is what a pension plan owes a member who leaves the plan before retirement. In a Canadian [[Defined Benefit Plan|defined benefit plan]], it is a deferred pension that starts at the normal retirement date, which the member can usually exchange for its [[Commuted Value|commuted value]].

A member who leaves a [[Defined Contribution Plan|defined contribution plan]] is entitled to the balance of the account.

> [!example]- What is this member's deferred pension, and what can she transfer? {Example}
> A plan pays 1.4% of final average pay for each year of service from 65. A member leaves at 45 with 12 years of service and final average pay of $\$70{,}000$. The deferred annuity factor at 45 is 5.10 for each $\$1$ a year.
>
> > [!answer]-
> > - The deferred pension is $0.014 \times 12 \times 70{,}000 = \$11{,}760$ a year from 65.
> > - Its commuted value is $11{,}760 \times 5.10 = \$59{,}976$.
> > - She can leave the pension in the plan or transfer the commuted value under the [[Portability|portability]] rules.

## What sets the amount

1. The benefit must be vested. In Ontario and under the federal act, [[Vesting|vesting]] is immediate.
2. The pension is calculated on pay and service to the date of leaving. It doesn't grow with later raises, which is a large loss in a final average plan.
3. The [[Fifty Percent Rule]] may add an excess.
4. A member whose employment is ended by the employer in Ontario may also have [[Plan Member Rights#Grow-in|grow-in rights]].
5. Small pensions can be paid out in cash. In Ontario the plan may do this if the annual pension is at most 4% of the YMPE, or the commuted value is less than 20% of the YMPE.

> [!example]- How much pension does a mid-career move cost? {Example}
> The member above would have reached 65 with 32 years of service and final average pay of $\$115{,}000$. Compare the part of that pension earned by age 45 with her deferred pension.
>
> > [!answer]-
> > - The first 12 years would have earned $0.014 \times 12 \times 115{,}000 = \$19{,}320$ a year.
> > - Her deferred pension is $\$11{,}760$, or 61% of that.
> > - The rest is lost because her final average pay is frozen at 45, unless the plan indexes deferred pensions.

## Effect on the plan

A termination can produce a gain or a loss. The plan had set aside a liability that allows for future raises and early retirement. If the member takes less than that, the plan has an [[Actuarial Gain and Loss|actuarial gain]]. If interest rates are low, the commuted value can be more than the going-concern liability, and each departure is a loss.

If the plan's assets are too small to cover its solvency liabilities, the administrator can't pay the full commuted value at once. In Ontario the first payment is limited to the commuted value times the plan's transfer ratio, and the balance is paid within five years.

> [!trap] Projecting pay for a member who has left
> The going-concern liability for an active member uses projected pay. The termination benefit uses actual pay to date.
