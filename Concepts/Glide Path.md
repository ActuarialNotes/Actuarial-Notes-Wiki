---
verification:
  status: verified
  confidence: medium
  last_checked: 2026-12-24
  last_checked_by: agent:validate-chk-f3ret
  content_hash: sha256:5647195771c4f8d5ff2a432fdd5b170de72cd3ebf3bd2a11f858dc6f11821a04
  sources:
    - "Bank of America, Demystifying De-risking Glidepaths for pension plans, sha256:864f3004374c64d931c84d46dde61917ff7b8fac271ab5c22681592a4e49e5fe — https://business.bofa.com/content/dam/flagship/workplace-benefits/demystifying-glide-paths/glidepaths-for-pension-plans.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Glide Path.md
---

A **Glide Path** is a schedule, set in advance, for moving a pension plan's assets from growth investments to liability-matching ones as its funded status improves. Each step has a **trigger**, usually a funded ratio, and the asset mix that applies once it is reached. A plan needs less return as it becomes better funded, which its hurdle rate shows:

> $$\text{Hurdle Rate} = \frac{\text{Interest on Liabilities} + \text{Service Cost} + \text{Expenses} - \text{Contributions}}{A}$$

- $A$ is the value of the plan's assets.
- The numerator is the amount the assets must earn so that the deficit in dollars doesn't grow.

> [!example]- What return does this plan need at two funded ratios? {Example}
> A frozen plan has liabilities of $\$200$ million, valued at 5%. It has no service cost, pays expenses of $\$1$ million a year and receives no contributions.
>
> > [!answer]-
> > - The assets must earn $0.05 \times 200 + 1 = \$11$ million.
> > - With assets of $\$150$ million, 75% funded, the hurdle rate is $11/150 = 7.3\%$.
> > - With assets of $\$200$ million, fully funded, it is $11/200 = 5.5\%$.
> > - The second plan can hold mostly bonds. The first can't earn 7.3% on bonds, so it takes more risk or needs contributions.

## Why risk falls as funding improves

- **Time horizon.** A frozen plan that is nearly fully funded may soon be settled, so it has less time to recover from a loss.
- **Hurdle rate.** The return it needs is lower.
- **Lopsided results.** Near full funding, a loss means new contributions. A gain means a surplus, which the sponsor may not be able to use in full.

An open plan with a long horizon has weaker reasons to de-risk, and its glide path may stop well short of full matching.

## Building one

1. **End state.** Choose the target, such as a fully matched portfolio, an [[Annuity Purchase|annuity purchase]] or wind-up, and the funded ratio it needs.
2. **Measure.** Choose the liability behind the trigger. A plan aiming to buy annuities should measure funding on annuity purchase rates.
3. **Steps.** Set the triggers and the mix at each one. Many small steps reduce the risk of moving everything at a bad time, but they cost more to run.
4. **Matching assets.** Set both the share in bonds and the [[Duration|duration]], so that the hedge of interest rate risk grows at each step.
5. **Direction.** In a one-way path the plan never adds risk back after a loss. In a two-way path it does, which raises the expected return and the chance of a deeper deficit.
6. **Monitoring and authority.** State how often the ratio is measured, who acts when a trigger is reached, and how soon. A trigger that waits for the next committee meeting can be missed.

A stochastic [[Asset-Liability Management|asset-liability]] study tests the path before it is adopted, and the [[Investment Policy Statement|investment policy]] records it.

> [!example]- How much of a rate fall does the plan absorb before and after a step? {Example}
> A plan has liabilities of $\$100$ million with duration 14 and assets of $\$90$ million. Before the trigger, 40% of assets are in bonds of duration 12. After it, 65% are in bonds of duration 16. Rates fall 1% and the growth assets don't move. Use duration only.
>
> > [!answer]-
> > - The liabilities rise by $100 \times 0.14 = \$14$ million.
> > - Before the step, the bonds rise by $90 \times 0.40 \times 0.12 = \$4.3$ million, a hedge of 31%. The deficit grows by $\$9.7$ million.
> > - After it, they rise by $90 \times 0.65 \times 0.16 = \$9.4$ million, a hedge of 67%. The deficit grows by $\$4.6$ million.
> > - The larger share alone would have added $\$2.7$ million. The rest needs the longer bonds, so a step should set both.

## Time-based paths

A glide path can also follow a calendar, moving a fixed share of assets each year whatever the funding. It is simple and certain to finish, but it can sell growth assets after a fall and lock in a deficit. Some plans combine the two and add a trigger on interest rates. A target date fund in a [[Defined Contribution Plan|defined contribution plan]] uses the calendar form, with the member's age in place of the funded ratio.

> [!trap] Measuring success by the bond allocation
> Two plans can both hold 60% in bonds and have very different risk. What matters is how closely the bonds move with the liability, so the path should state the interest rate hedge as well as the mix.
