---
verification:
  status: unverified
  confidence: null
  last_checked: null
  last_checked_by: null
  content_hash: sha256:88a233e50b5b69296177153176af7ea6d614201e09bafdca7db02535b707bc73
  sources: []
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Dental Benefit.md
---

A **Dental Benefit** is coverage that pays part of the cost of dental care, usually sold to an employer's group separately from its medical plan. Its services are grouped into **classes**. The plan pays the largest share of preventive care and a smaller share of expensive work, up to an annual maximum:

| Class | Typical services | Plan's usual share |
| --- | --- | --- |
| Preventive and diagnostic (I or A) | Exams, cleanings, X-rays | Highest, often 100% |
| Basic (II or B) | Fillings, simple extractions | Middle, often about 80% |
| Major (III or C) | Crowns, bridges, dentures | Lower, often about 50% |
| Orthodontic (IV or D) | Braces | Often 50%, with its own lifetime maximum |

For one member in one year, the plan pays

> $$\text{Paid} = \min\!\left(\sum_k c_k\,(A_k - D_k),\ M\right)$$

- $c_k$ is the plan's coinsurance for class $k$.
- $A_k$ is the allowed charges in the class.
- $D_k$ is the [[Deductible|deductible]] applied to the class. It is often waived for preventive care.
- $M$ is the annual maximum.

> [!example]- What does the plan pay for this member, and what does the member pay? {Example}
> A plan pays 100% of preventive, 80% of basic and 50% of major services, with a $\$50$ deductible on basic and major services together and a $\$1{,}000$ annual maximum. A member has allowed charges of $\$220$ preventive, then $\$900$ basic, then $\$1{,}400$ major.
>
> > [!answer]-
> > - Preventive: $1.00 \times 220 = \$220$.
> > - Basic, where the deductible is used up: $0.80 \times (900 - 50) = \$680$.
> > - Major: $0.50 \times 1{,}400 = \$700$.
> > - The total is $\$1{,}600$, which is above the maximum, so the plan pays **\$1,000**.
> > - The member pays $220 + 900 + 1{,}400 - 1{,}000 = \$1{,}520$.

## Plan types

| | Indemnity | Preferred provider (PPO) | Dental HMO |
| --- | --- | --- | --- |
| Choice of dentist | Any | Any, with better benefits in the network | Network only, except in emergencies |
| Payment to dentist | Billed fee, up to a usual and customary limit | Discounted fee schedule | Fixed amount per member (capitation) |
| Balance billing | Allowed | Not allowed in the network | Not allowed |
| Main cost control | Limits on the fee | Discounts | Primary dentist and referrals |
| Relative premium | Highest | Middle | Lowest |

## Controlling cost and selection

Much dental work can be foreseen and put off. A person who knows they need a crown can buy cover, have the work done and drop the plan. Plans guard against this [[Adverse Selection|adverse selection]] and control cost with:

- **Waiting periods** before major work or orthodontics is covered.
- **Frequency limits**, such as two exams a year.
- **The annual maximum**, and a lifetime maximum for orthodontics.
- **Least expensive alternative treatment**, also called an alternate benefit. The plan pays for the cheaper of two adequate treatments, and the member may pay the difference.
- **Predetermination.** The dentist sends the treatment plan for review before costly work starts.
- **Participation rules.** A plan the employer pays for, which nearly every employee joins, has less selection than a voluntary one.

A new plan may see a rush of claims in its first year, from work that members had put off while they had no cover.

## Pricing compared with medical

- **Claims vary less.** A crown costs a few thousand dollars at most, and the maximum caps each member's claims. A group's dental experience therefore deserves more [[Credibility|credibility]] than its medical experience at the same size.
- **Claims settle faster.** Dental claims are paid sooner, so less of the experience has to be estimated.
- **The maximum lowers the trend.** Members at the maximum cost the plan no more when fees rise, so the plan's trend is below the trend in fees. In medical plans, a fixed deductible [[Medical Cost Trend#Leveraging|leverages the trend]] upward.
- **Law treats it apart.** Dental cover under a separate policy, or that members may decline, is an **excepted benefit**, free of many federal rules for medical plans. Children's dental care is among the essential health benefits for individual and small-group medical coverage.

> [!example]- Fees rise 5%. By how much do this plan's claims rise? {Example}
> Nine members each have $\$220$ of preventive and $\$500$ of basic charges, and a tenth is well above the $\$1{,}000$ maximum. The plan is the one in the first example, and only the first $\$50$ of basic charges falls under the deductible.
>
> > [!answer]-
> > - Before the increase, each of the nine costs $220 + 0.80 \times (500 - 50) = \$580$. The group costs $9 \times 580 + 1{,}000 = \$6{,}220$.
> > - After it, each of the nine costs $231 + 0.80 \times (525 - 50) = \$611$, and the tenth still costs $\$1{,}000$. The group costs $9 \times 611 + 1{,}000 = \$6{,}499$.
> > - Claims rise $6{,}499/6{,}220 - 1 = 4.5\%$, less than the 5% rise in fees.

> [!trap] Applying the maximum to the allowed charges
> The annual maximum limits what the plan pays, after the deductible and coinsurance. A member with $\$1{,}500$ of major charges at 50% has used $\$750$ of a $\$1{,}000$ maximum, not all of it.
