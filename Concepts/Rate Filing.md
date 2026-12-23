---
verification:
  status: unverified
  confidence: null
  last_checked: null
  last_checked_by: null
  content_hash: sha256:6a20a20ee5dd1f28067ae63d044d00d983ac38bbfba4272a7d67676bf9def72f
  sources: []
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Rate Filing.md
---

A **Rate Filing** is the submission in which an insurer gives a regulator its proposed premium rates and the actuarial support for them. In U.S. health insurance the regulator is the state for insured products, and the Centers for Medicare & Medicaid Services (CMS) for [[Medicare]] and [[Medicaid]] managed care.

The filing shows that the rates are reasonable for the benefits. One common test is the projected loss ratio, which is

> $$\text{LR} = \frac{\text{Projected claims}}{\text{Projected premium}}$$

- The ratio must be at least the minimum in the law that applies. A lower ratio suggests that rates are excessive.

The regulator also asks whether the rates are:

1. **Adequate.** They pay for claims, administrative expenses, taxes and fees, with a reasonable margin.
2. **Not excessive.** They are no higher than that.
3. **Not unfairly discriminatory.** Differences between similar insureds are allowed by law or follow differences in expected cost.

## Contents of a filing

The actuary who prepares a filing follows [[Actuarial Standards of Practice|Actuarial Standard of Practice]] No. 8. The filing states its purpose and the law it is meant to satisfy, and supports each assumption:

- Current premiums, future rate changes and projected enrolment.
- Past experience, adjusted for changes in benefits, the insured population, provider contracts, [[Seasonality|seasonality]] and regulation.
- [[Trend|Trends]] in unit cost and [[Utilization|utilization]].
- Administrative expenses, commissions, taxes and margin.
- The effect of reinsurance and of [[Health Risk Adjustment|risk adjustment]].

The assumptions must be reasonable one by one and together. The filing also discloses the data relied on, any concerns about it, and material changes from the last filing.

> [!example]- What rate increase does this insurer file, and does the loss ratio meet an 80% minimum? {Example}
> An insurer's small group product charges $\$560$ per member per month (PMPM). For the filing:
>
> - Experience claims are $\$440$ PMPM, centred two years before the rating period.
> - The trend is 7% a year.
> - Quality improvement costs are $\$6$ PMPM.
> - Administration is 12% of premium, taxes and fees 2.5% and margin 3%.
> - The minimum medical loss ratio counts quality improvement with claims and takes taxes and fees out of premium.
>
> > [!answer]-
> > - Projected claims are $440 \times 1.07^2 = \$503.76$ PMPM.
> > - The percentage loads total 17.5%, so the required premium is $(503.76 + 6)/(1 - 0.175) = \$617.89$.
> > - The increase is $617.89/560 - 1 = 10.3\%$.
> > - The projected medical loss ratio is $509.76/(617.89 \times 0.975) = 84.6\%$, above the 80% minimum.

## Filings under the Affordable Care Act

An insurer in the individual or small group market files with the state and CMS each year. The filing has three parts:

| Part | Content | When it is required |
| :--- | :--- | :--- |
| I, Unified Rate Review Template | Past and projected claims, trends, the split of the increase between claims and other costs, three years of rate changes | For every single risk pool product |
| II, written justification | A short plain description of what is causing the increase | When the increase is subject to review |
| III, actuarial memorandum | The reasoning and assumptions behind Part I | When any plan in the product has an increase |

Rates start from one index rate for the whole market in the state, as the [[Affordable Care Act#Rate filing|Affordable Care Act]] page describes. A person's premium may then vary only by plan, family size, rating area, age (at most 3:1 for adults) and tobacco use (at most 1.5:1).

An increase is **subject to review** when a plan's average increase over 12 months is 15% or more, or reaches a different threshold set for the state. The average is weighted by premium:

> $$\bar{r} = \frac{\sum_i P_i\, r_i}{\sum_i P_i}$$

- $r_i$ is the increase for enrollee group $i$.
- $P_i$ is the premium volume of group $i$.

An increase under review is **unreasonable** if it is excessive, unjustified or unfairly discriminatory. It is excessive when it makes premium unreasonably high for the benefits, judged by the projected medical loss ratio and the support for the assumptions. It is unjustified when the data supplied are incomplete or inadequate.

> [!example]- Is this plan's rate increase subject to federal review? {Example}
> An insurer raises one individual plan's rates on January 1. Enrollees in area A, with $\$60$ million of premium, receive 18%. Enrollees in area B, with $\$40$ million, receive 6%. The state uses the 15% threshold.
>
> > [!answer]-
> > - The average increase is $(60 \times 18\% + 40 \times 6\%)/100 = 13.2\%$.
> > - This is below 15%, so the increase is not subject to review, although area A's is above 15%.
> > - The insurer must still file Parts I and III, because the plan has an increase.

## Medicare Advantage bids

A Medicare Advantage organization submits a bid to CMS for each plan by the first Monday in June before the plan year. The bid is the plan's estimate of the monthly revenue it needs for a member of average risk. It covers:

1. Basic benefits, those of Medicare Parts A and B.
2. Basic prescription drug coverage, if offered.
3. Supplemental benefits, if offered.

It includes administrative costs and a return on investment, and it is net of member cost sharing. A member of the American Academy of Actuaries must certify it. CMS accepts a bid only if the actuarial support is sound and the bid reasonably reflects the plan's revenue requirements. How the bid turns into a payment is on [[Medicare#Medicare Advantage bids and rebates|Medicare]].

The experience data behind a bid need checking before they are used:

- Claims must be mapped to the service categories of the bid form.
- Services paid by capitation may have no claim records, so [[Healthcare Data|encounter data]] are needed.
- For members with both Medicare and Medicaid, only Medicare benefits belong in the bid.
- Recent months need [[Completion Factor Method|completion factors]].
- Cost sharing collected should match the plan's benefits.

## Medicaid capitation rate certifications

The state, not the insurer, files Medicaid managed care rates. Its actuary certifies the capitation rates, and CMS reviews and approves them. The rates must be **actuarially sound**: projected to provide for all reasonable, appropriate and attainable costs that the contract requires, for the period and population covered. Federal rules also require that:

- Rates are specific to each rate cell, and no cell subsidizes another.
- A plan would reasonably achieve a medical loss ratio of at least 85%.
- The certification documents the base data, trends, non-benefit costs, other adjustments and risk adjustment in enough detail for another actuary to evaluate them.

> [!trap] Loading expenses on claims instead of premium
> Administration, taxes and margin stated as a percentage of premium are divided out: $509.76/(1 - 0.175) = \$617.89$. Multiplying by 1.175 gives $\$598.97$, which is too low to pay for them.
