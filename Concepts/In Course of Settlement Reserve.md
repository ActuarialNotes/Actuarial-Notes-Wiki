---
verification:
  status: unverified
  confidence: null
  last_checked: null
  last_checked_by: null
  content_hash: sha256:348500b0d6b168eb1d67205473a3d27159301a386838dd9cdabedcee3ecd2821
  sources: []
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/In Course of Settlement Reserve.md
---

An **In Course of Settlement Reserve** (ICOS), also called a pending claim reserve, is the part of a [[Claim Reserve|claim reserve]] held for claims the insurer has received but has not yet approved, denied or paid at the valuation date. Claims incurred but not received are covered by [[IBNR]] instead.

A pending claim may be denied, so its reserve is a share of what an approved claim would need. For a pending [[Disability Income Insurance|disability]] claim past the end of its [[Disability Income Insurance#Elimination period, benefit period and definition of disability|elimination period]], the reserve is

> $$\text{ICOS} = f \times \left(V + A\right)$$

- $f$ is the pending factor, the share of pending claims expected to be approved.
- $V$ is the tabular reserve at the valuation date, the [[Present Value of Amounts Not Yet Due|present value of amounts not yet due]].
- $A$ is the accumulated value, with interest, of the benefits that fell due before the valuation date and have not been paid.

> [!example]- What is the pending reserve on this disability claim? {Example}
> A disability claim is pending at the valuation date, three months after the end of its elimination period. The benefit is $\$2{,}000$ a month, due at the middle of each month, and none has been paid. The tabular reserve at the valuation date is $\$60{,}000$, the pending factor is 75% and interest is 4%.
>
> > [!answer]-
> > - Three payments fell due 2.5, 1.5 and 0.5 months ago.
> > - Their accumulated value is $2{,}000\left(1.04^{2.5/12} + 1.04^{1.5/12} + 1.04^{0.5/12}\right) = 6{,}029.51$.
> > - An approved claim would need $60{,}000 + 6{,}029.51 = 66{,}029.51$.
> > - The pending reserve is $0.75 \times 66{,}029.51 = \$49{,}522$.

## Claims still in the elimination period

No benefit has fallen due during the elimination period, so there is nothing to accumulate. The reserve is

> $$\text{ICOS} = f \times V_e$$

- $V_e$ is the tabular reserve at the end of the elimination period.

A claim reported before the end of its elimination period therefore has a smaller pending reserve than the same claim reported after it, when the pending factor and the tabular reserve are similar.

## Pending factors

The pending factor comes from the insurer's own record of how many pending claims were later approved. It can vary with the claim's duration. When it does, each unpaid benefit is multiplied by the factor for its own duration.

## The other claim reserves

A claim moves through the three reserves for claims incurred by the valuation date:

| Reserve | Status of the claim |
|---|---|
| IBNR | Incurred but not reported to the insurer |
| ICOS | Reported, with the decision or payment still to come |
| PVANYD | Approved, with benefits not yet due |

Medical claims are settled quickly, so a health insurer often estimates its reported and unreported unpaid claims together with the [[Completion Factor Method|completion factor method]].

> [!trap] Applying the pending factor to the tabular reserve alone
> Past the elimination period, the unpaid benefits belong inside the bracket too. In the example, $0.75 \times 60{,}000 = 45{,}000$ leaves out $\$4{,}522$.
