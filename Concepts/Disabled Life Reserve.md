---
verification:
  status: unverified
  confidence: null
  last_checked: null
  last_checked_by: null
  content_hash: sha256:ae986c4e20eed181b8a289d7cd4a7d9f8e88aad2aba918ea7e1b9e18696f7ffa
  sources: []
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Disabled Life Reserve.md
---

A **Disabled Life Reserve** (DLR) is the liability an insurer holds for the future benefits and expenses on a disability claim that has been reported and accepted. It is a form of [[Claim Reserve|claim reserve]], and most often covers long-term disability income or [[Waiver of Premium|waiver of premium]].

For a claimant disabled today, with benefits paid at the start of each period, it is

> $$\text{DLR} = \sum_{t=0}^{n-1} v^{t}\; {}_{t}p^{(d)}\,(B_t - O_t + E_t)$$

- ${}_{t}p^{(d)}$ is the probability that the claim is still open at time $t$. It falls with each recovery and death.
- $B_t$ is the benefit before offsets, with any cost-of-living increase.
- $O_t$ is the expected offset, such as Canada Pension Plan disability benefits.
- $E_t$ is the expense of managing the claim.
- $n$ is the number of payments left in the benefit period, which often ends at age 65.

> [!example]- What reserve does this open long-term disability claim need? {Example}
> A claimant is due $\$30{,}000$ a year at the start of each of the next three years. The claimant has applied for a Canada Pension Plan benefit of $\$12{,}000$ a year, which the plan would deduct. The insurer thinks approval 60% likely, starting now. Claims end with probability 25% in the first year and 15% in the second. Interest is 4%, and expenses are ignored.
>
> > [!answer]-
> > - The expected net payment is $30{,}000 - 0.60 \times 12{,}000 = \$22{,}800$.
> > - The claim is open at times 1 and 2 with probability $0.75$ and $0.75 \times 0.85 = 0.6375$.
> > - The reserve is $22{,}800\,(1 + 0.75v + 0.6375v^2) = 22{,}800 \times 2.3106 = \$52{,}681$.
> > - With no allowance for the offset it would be $\$69{,}317$.

People approved for Canada Pension Plan benefits meet a strict test of disability, so they recover less often than other claimants. A valuation can use lower termination rates for them, or carry the effect in the offset.

## Termination rates

The reserve is driven by how fast claims end. The rates come from the insurer's own claims or a published [[Group Long-Term Disability Termination Study|termination study]], and vary with age, gender, the time since disability began and the definition of disability. A definition that tightens after two years brings a jump in terminations at that point.

The effect of a margin depends on the benefit:

| | Recovery | Death |
| :--- | :--- | :--- |
| Disability income | Ends the payments, so a prudent rate is lower | Ends the payments, so a prudent rate is lower |
| Waiver of premium | Ends the claim, so a prudent rate is lower | Pays the death benefit, so a prudent rate is higher |

This is why a waiver reserve needs separate rates of recovery and death. For disability income one combined rate is enough.

> [!example]- How much does a 10% margin on termination rates add to the claim above? {Example}
> - The termination rates become $0.90 \times 25\% = 22.5\%$ and $0.90 \times 15\% = 13.5\%$.
> - The claim is open at times 1 and 2 with probability $0.775$ and $0.775 \times 0.865 = 0.6704$.
> - The reserve is $22{,}800 \times 2.3650 = \$53{,}922$.
> - The margin adds $\$1{,}241$, or 2.4%.

## Reserves based on medical prognosis

A table gives the average experience of a large group. For one large claim, or a small block, the insurer can use the claimant's own medical prognosis instead. With $K$ possible outcomes, the reserve is

> $$\text{DLR} = \sum_{k=1}^{K} \pi_k\, V_k$$

- $\pi_k$ is the probability of outcome $k$, judged from the medical file.
- $V_k$ is the present value of the payments if outcome $k$ happens.

> [!example]- How does a prognosis change this reserve? {Example}
> A claimant receives $\$24{,}000$ at the start of each year, for up to 10 years. After surgery, the medical adviser gives an 80% chance of return to work before the second payment. Otherwise the disability is expected to be permanent. The insurer's table ends 15% of such claims each year. Interest is 4%, and deaths are ignored.
>
> > [!answer]-
> > - If the claimant returns, only the first payment is made: $V_1 = \$24{,}000$.
> > - If not, all ten are: $V_2 = 24{,}000 \times 8.4353 = \$202{,}448$.
> > - The prognosis reserve is $0.80 \times 24{,}000 + 0.20 \times 202{,}448 = \$59{,}690$.
> > - The table gives $24{,}000 \sum_{t=0}^{9} (0.85v)^t = \$113{,}896$, which is right only on average.

Used on a whole block, the method needs a check against actual results. A prognosis can be too hopeful, and changing only the claims that look good leaves the total too low.

## Under IFRS 17

The reserve on a claim that has happened is part of the [[Liability for Incurred Claims|liability for incurred claims]]. It is the present value of the unbiased expected cash flows at current [[IFRS 17 Discount Rates|discount rates]], plus a [[Risk Adjustment for Non-Financial Risk|risk adjustment]] for uncertainty in items such as recovery rates. There is no contractual service margin on it, because the insurance service has been given.

Claims still in the elimination period are usually left in [[IBNR]] until benefits start, so each claim is counted in only one place.

> [!trap] Raising every rate to be prudent
> A higher death rate lowers a disability income reserve and raises a waiver reserve. Check which way each rate moves the liability before adding a margin.
