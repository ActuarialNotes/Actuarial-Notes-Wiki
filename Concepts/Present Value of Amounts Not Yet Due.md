---
verification:
  status: unverified
  confidence: null
  last_checked: null
  last_checked_by: null
  content_hash: sha256:582029098dfc68f9d2a114e3a4d3bb269e33f5b82b21ed8c388d99772c76deb5
  sources: []
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Present Value of Amounts Not Yet Due.md
---

A **Present Value of Amounts Not Yet Due** (PVANYD) is the part of a [[Claim Reserve|claim reserve]] held for benefits that will fall due after the valuation date on claims incurred on or before it. On an approved [[Disability Income Insurance|disability]] or [[Long-Term Care Insurance|long-term care]] claim it is called the tabular reserve or disabled life reserve.

For a claimant who has been disabled for $n$ months and is paid at the middle of each month, the reserve is

> $$V_n = \sum_{t=n}^{m-1} B_t \times \frac{l_t + l_{t+1}}{2\,l_n} \times v^{(t - n + 0.5)/12}$$

- $B_t$ is the net benefit for the month from $t$ to $t+1$, after offsets.
- $l_t$ is the number of claims still open $t$ months after disability, from a continuance table.
- $m$ is the duration at which benefits end.
- $v = 1/(1+i)$ is the annual discount factor.

> [!idea] The idea
> The reserve weights each future payment by the chance that the claim is still open, so the termination rates matter as much as the interest rate.

> [!example]- What is the PVANYD on this LTD claim? {Example}
> A long-term disability claimant has been disabled for 12 months and has three months of benefits left at $\$2{,}000$ a month, paid at the middle of each month. The interest rate is 4%. The continuance table gives $l_{12} = 1{,}000$, $l_{13} = 950$, $l_{14} = 910$ and $l_{15} = 880$.
>
> > [!answer]-
> > - The chances that each payment is made are $0.975$, $0.930$ and $0.895$.
> > - The discount factors for 0.5, 1.5 and 2.5 months are $0.9984$, $0.9951$ and $0.9919$.
> > - The three present values are $\$1{,}946.82$, $\$1{,}850.90$ and $\$1{,}775.43$.
> > - The reserve is $\$5{,}573$, against $\$6{,}000$ of remaining payments.

## Size of the reserve over the claim

A claimant is most likely to recover early, so the chance that a claim stays open rises with its duration. The number of payments left falls as the claim runs. For a claim with a long benefit period, the reserve is highest at the end of the [[Disability Income Insurance#Elimination period, benefit period and definition of disability|elimination period]], when no benefit has been paid.

Policy provisions change $B_t$ or the length of the sum:

- A cost-of-living adjustment raises $B_t$ over time.
- Integration with [[Social Security Disability Insurance|Social Security]] or another plan lowers $B_t$ once the other benefit starts.
- A partial or residual benefit pays part of $B_t$ to a claimant who is back at work with reduced earnings.
- A survivor benefit adds payments when the claimant dies.
- A limitation on certain conditions shortens the sum.
- A waiver of premium adds the premiums waived to the benefit.

## Setting the assumptions

State valuation rules set minimum standards for the interest rate and the termination rates. Under Virginia's regulation, an insurer may use its own credible experience for disability claims less than two years from the date of disablement. For group claims between two and five years, it needs the regulator's approval. The duration is measured from the date benefits would have begun to accrue had there been no elimination period.

## Testing the reserve

Two studies test whether the reserve has been adequate:

- A runoff study compares the reserve held at an earlier date with the payments made since and the reserve still held, both discounted to the earlier date.
- A claim termination study compares actual with expected terminations. A ratio above 1 means claims ended faster than the reserve assumed, so the reserve was more than adequate.

Claims that ended because the benefit period ran out or because of a settlement are left out of the termination study. They say nothing about recovery or death rates.

> [!example]- Was this reserve adequate? {Example}
> An insurer held $\$5{,}573$ on a claim at the start of a year. During the first month it paid $\$2{,}000$, and it holds $\$3{,}750$ at the end of the month. Interest is 4%, and the payment was made at mid-month.
>
> > [!answer]-
> > - The payment discounted for half a month is $2{,}000 \times 0.9984 = 1{,}996.73$.
> > - The reserve still held discounted for one month is $3{,}750 \times 0.9967 = 3{,}737.76$.
> > - The total is $\$5{,}734$, which is $\$161$ more than the $\$5{,}573$ held.
> > - On this one claim the reserve was short. The claimant stayed on claim, and a block of claims is needed to judge the assumptions.

> [!trap] Leaving out the benefits already due
> The PVANYD covers only payments after the valuation date. Benefits due before it and still unpaid belong to the accrued part of the claim reserve, or to the [[In Course of Settlement Reserve|in course of settlement reserve]] while the claim is pending.
