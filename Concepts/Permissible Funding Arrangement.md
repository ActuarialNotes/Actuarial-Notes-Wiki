---
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-24
  last_checked_by: agent:validate-chk-f1ret
  content_hash: sha256:3aceac06f7dc4eb52c251a2f7cc5a98c4f4c2c2b1e894990445f02bf26af29f1
  sources:
    - "Justice Canada, Income Tax Regulations, 8502(g), (h), (i), (i.2), 8514, sha256:ff82c110d48b1111c80d1db75b53c192892bcab9ccea4c22af90104f2342645f — https://raw.githubusercontent.com/justicecanada/laws-lois-xml/main/eng/regulations/C.R.C.,_c._945.xml"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Permissible Funding Arrangement.md
---

A **Permissible Funding Arrangement** is a way of holding a [[Registered Pension Plan|registered pension plan's]] money that the Canada Revenue Agency accepts. All property held for the plan must be in one, apart from amounts still owed or on their way in.

| Arrangement | Who holds the assets | Typical use |
| :--- | :--- | :--- |
| Trust | A trust company, or individual trustees | Most large plans |
| Insurance contract | A life insurer | Small plans and annuity purchases |
| Pension corporation | A corporation set up to run the plan | Some very large plans |
| Government arrangement | A government body | Public sector plans |

A plan can combine these. The administrator files certified copies of the trust agreement or contract when it applies for registration, and again when the arrangement changes.

> [!example]- Are these assets held in a permissible way? {Example}
> An employer's plan holds $\$40$ million with a trust company and $\$6$ million of annuities from an insurer. The employer keeps another $\$1$ million of plan contributions from past years in its own bank account.
>
> > [!answer]-
> > - The trust and the insurance contract are both acceptable, and a plan may use the two together.
> > - The $\$1$ million is not. It belongs in the plan's trust or contract, separate from the employer's own money.
> > - Leaving it there breaks a condition of registration, so the plan could have its registration revoked.

## What the plan may invest in

The tax rules set only a few limits on investments. Pension standards law adds many more.

- **Prohibited investments.** The plan can't hold shares or debt of a participating employer or of someone connected with it, with exceptions such as listed shares.
- **Property for one provision.** Assets held for a [[Defined Contribution Plan|defined contribution]] provision can't pay benefits under a [[Defined Benefit Plan|defined benefit]] provision, or the reverse, unless the move would be a permitted transfer between two plans.

## Borrowing

A plan can borrow only in these cases:

- for 90 days or less, not as part of a series of loans, with no plan property pledged as security in most cases
- to buy real property that will produce income, secured only on that property
- in a defined benefit plan that is not an [[Individual Pension Plan|individual pension plan]], up to a limit tied to its assets and liabilities

The last case has two tests, applied at the values on the first day of the plan's fiscal period:

> $$A - B \le 1.25\,L \qquad\text{and}\qquad \text{total borrowed} \le 0.20\,(A - B)$$

- $A$ is the value of the provision's assets.
- $B$ is what it already owes on such loans.
- $L$ is its actuarial liabilities at the last actuarial report.

> [!example]- How much can this plan borrow? {Example}
> A defined benefit plan with 2,000 members has assets of $\$600$ million, no loans, and actuarial liabilities of $\$540$ million.
>
> > [!answer]-
> > - $1.25(540) = \$675$ million, which is more than $\$600$ million, so the plan can use this rule.
> > - It can borrow up to $0.20(600) = \$120$ million.
> > - With liabilities of $\$470$ million the first test would fail, since $1.25(470) = \$587.5$ million. A plan with that much surplus can't borrow under this rule at all.

> [!trap] Confusing acceptable with secure
> The CRA accepts an arrangement because it keeps plan money apart from the employer's. That says nothing about whether the plan has enough of it.
