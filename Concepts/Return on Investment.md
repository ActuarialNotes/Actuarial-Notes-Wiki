---
verification:
  status: unverified
  confidence: null
  last_checked: null
  last_checked_by: null
  content_hash: sha256:ce494c0cadd1a383a6f23aa6df8db896f19a6aaf191a681e20dbcadb8b574d71
  sources: []
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Return on Investment.md
---

**Return on Investment** (ROI) is the return from a program or project divided by what it cost. In health care, the return is usually money that was not spent, such as admissions a [[Care Management Program|care management program]] prevented, so it has to be estimated.

The gross ROI compares total savings with cost:

> $$\text{ROI}_{\text{gross}} = \frac{S}{C}$$

- $S$ is the gross savings, before the cost of the program.
- $C$ is the full cost of the program, including set-up, management and overhead.

The net ROI takes the cost off first:

> $$\text{ROI}_{\text{net}} = \frac{S - C}{C} = \text{ROI}_{\text{gross}} - 1$$

A program breaks even at a gross ROI of 1, which is a net ROI of 0.

> [!example]- A program costs $\$600{,}000$ and saves $\$900{,}000$. What are its gross and net ROI? {Example}
> - The gross ROI is $900{,}000/600{,}000 = 1.5$, or 1.5 to 1.
> - The net ROI is $(900{,}000 - 600{,}000)/600{,}000 = 50\%$.

## Hurdle rates

A hurdle rate is the lowest net return a sponsor will accept. If it is stated after tax, the return needed before tax is

> $$h_{\text{pre-tax}} = \frac{h_{\text{post-tax}}}{1 - t}$$

- $t$ is the tax rate.

A risk margin can be added, since savings are uncertain and additional interventions bring smaller returns. A hurdle rate is a net return, so a hurdle of 150% needs a gross ROI of 2.5.

> [!example]- What gross ROI must this program reach? {Example}
> A sponsor wants a 15% return after tax. The tax rate is 25%, and it adds a risk margin of 4 percentage points.
>
> > [!answer]-
> > - The pre-tax hurdle is $0.15/0.75 = 20\%$.
> > - With the margin, it is $24\%$.
> > - The gross ROI must be at least $1.24$.

The hurdle can be turned into the number of events to prevent:

> $$\text{Events to prevent} = \frac{(1 + h)\,C}{\text{Cost per event}}$$

- $h$ is the hurdle rate before tax.

> [!example]- How many admissions must this program prevent? {Example}
> A program costs $\$48{,}000$ a year. The hurdle rate is 100%, and an admission costs $\$12{,}000$.
>
> > [!answer]-
> > - A net return of 100% needs savings of $2 \times 48{,}000 = \$96{,}000$.
> > - The program must prevent $96{,}000/12{,}000 = 8$ admissions.

## Average and marginal return

A program usually starts with the members at highest risk. Each further group has fewer preventable events, so its return is lower. The average ROI shows whether the program as a whole pays. The marginal ROI, the added savings divided by the added cost, shows whether to enroll the next group.

> [!example]- How many members should this program enroll? {Example}
> Members are enrolled in order of risk. The rates, costs and share avoided are for the members added at each level, and expenses are cumulative.
>
> | Members enrolled | Events per member | Cost per event | Events avoided | Total expenses |
> | ---: | ---: | ---: | ---: | ---: |
> | 50 | 0.80 | $\$20{,}000$ | 35% | $\$250{,}000$ |
> | 150 | 0.50 | $\$18{,}000$ | 30% | $\$330{,}000$ |
> | 300 | 0.30 | $\$15{,}000$ | 25% | $\$480{,}000$ |
>
> > [!answer]-
> > - The first 50 members save $50 \times 0.80 \times 20{,}000 \times 0.35 = \$280{,}000$, a gross ROI of $1.12$.
> > - The next 100 save $\$270{,}000$. The total is $\$550{,}000$ and the ROI is $1.67$.
> > - The last 150 save $\$168{,}750$. The total is $\$718{,}750$ and the ROI is $1.50$.
> > - The ROI first rises, because start-up costs are spread over more members, and then falls as risk falls.
> > - The last group adds $\$168{,}750$ for $\$150{,}000$ of cost, a marginal ROI of $1.125$.
> > - Net savings are highest at 300 members, $\$238{,}750$. The sponsor should enroll all 300 unless its hurdle rate is above 12.5%.

## ROI and net savings

A ratio hides the size of the savings. The other measure is net savings per member per month:

> $$\text{Net savings PMPM} = \frac{S - C}{12 \times \text{members}}$$

- *Members* are all the plan's members when the result is compared with premium, or the program's members when it is compared with the vendor's fee.

> [!example]- Which of these two programs should a plan with 10,000 members choose? {Example}
> Program A saves $\$90{,}000$ and costs $\$50{,}000$. Program B saves $\$240{,}000$ and costs $\$160{,}000$. The plan can run only one.
>
> > [!answer]-
> > - The gross ROI is $1.8$ for A and $1.5$ for B.
> > - Net savings are $\$40{,}000$ for A, or $\$0.33$ PMPM, and $\$80{,}000$ for B, or $\$0.67$ PMPM.
> > - B saves the plan more, even though A has the higher ratio.
> > - A is the better choice only if the extra $\$110{,}000$ could earn more than $\$40{,}000$ elsewhere.

## Why a reported ROI can mislead

- There is no agreed method for measuring savings or cost, so two vendors' figures may not be comparable.
- One figure may be gross and the other net.
- A planned ROI helps in deciding whether to start. The actual ROI depends on how the program runs.
- Early years can be low because start-up costs come first and health effects come later.
- Savings may reflect [[Study Design#Bias and confounding|bias in the study design]], such as members who would have improved anyway.

> [!trap] Comparing a gross ROI with a hurdle rate
> A gross ROI of 2.3 does not meet a hurdle of 150%. The net ROI is 1.3, or 130%.
