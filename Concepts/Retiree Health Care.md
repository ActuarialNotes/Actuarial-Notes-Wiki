---
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:eba53d61f1da4eacf499d817b2f414191e32981e807a28c1c76ce7f48a4e384a
  sources:
    - "ASOP No. 6, Measuring Retiree Group Benefits Obligations (ASB, May 2014), sections 3.5.1(d), 3.7.6, 3.7.7, 3.12.1 and Appendix 1 on cost caps — https://www.actuarialstandardsboard.org/wp-content/uploads/2015/04/asop006_177-3.pdf (sha256 30b457cef15641fc02fc10514ea2f2c056348b1abc7e043a098c5f6c6fb75f4e)"
    - "KFF Employer Health Benefits Survey 2026, section 11, PDF pp.175-180 — https://files.kff.org/attachment/Employer-Health-Benefits-Survey-2026-Annual-Survey.pdf (sha256 3ae06a08200b6110c21275ed8690abb5193eff3042020313f7245deb14e32bb8)"
    - "KFF, Retiree Health Benefits: Going, Going, Nearly Gone? (April 2024) — https://www.kff.org/medicare/retiree-health-benefits-going-going-nearly-gone/ (sha256 1c9d6fb7ac39197ac4822d0a32675489703e50930086ebdc43741956e2e446c8)"
    - "SOA study note GHVR-650-23, Supplemental Calculation Note for IAS 19 (Smart, updated by Kennedy, 2023), PDF pp.14-16 — https://www.soa.org/globalassets/assets/files/edu/2024/spring/study-note/ghvr-650-f23revised.pdf (sha256 526245e0f3e6563a39c5fe6606ebfdd1de80d8d8757ff37a8adee5c3fe1e7b0d)"
    - "Ontario, Get coverage for prescription drugs, people 65 and older — https://www.ontario.ca/page/get-coverage-prescription-drugs (sha256 e3b0b37e47a1ad81e6e864effddd327914cf036fb8b29548f16d62b09eef6ed9)"
    - "Ontario, What OHIP covers — https://www.ontario.ca/page/what-ohip-covers (sha256 2bed5876c87a67a5ec2616597bdecabcef9e688f060b189451de0725e40ca22f)"
    - "PMPRB, Public Drug Plan Designs (page dated 2024-01-30), Yukon and Ontario entries, read online 2026-12-23 — https://www.canada.ca/en/patented-medicine-prices-review/services/npduis/analytical-studies/supporting-information/public-drug-plan-designs.html"
    - "SOA, CP 321 Curated Past Exam Solutions, November 2025, PDF p.168 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-cp-321-solutions.pdf (sha256 80e32dcce088e8308ac3b467aaa16431bcdebfd63bf121d446856ac30f0e8698)"
    - "SOA, CP 321 Curated Past Exam Questions, September 2026, PDF pp.106-107 — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-cp-321-questions.pdf (sha256 7ee53cdf85208eb00605fa557fb595b54568aa557f8d4e873acbd0be2ca728e6)"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Retiree Health Care.md
---

A **Retiree Health Care** plan is a program through which an employer or union pays for some of its retired members' medical, drug, dental or vision costs, alongside whatever government coverage they have. This page is about what the coverage pays and how its design moves risk. The obligation it creates is measured on [[Retiree Group Benefits]].

The plan's cost for a retiree depends most on whether a government program pays first:

| Retiree | United States | Canada |
| --- | --- | --- |
| Under 65 | The plan is the main coverage | [[Provincial Health Plan\|Provincial plan]] covers hospital and physician care, and the employer plan covers drugs and other services |
| 65 and over | [[Medicare]] pays first, and the plan fills gaps | As under 65, with a provincial drug plan paying first in some provinces |

In Ontario, for example, residents join the Ontario Drug Benefit program automatically after they turn 65, and it pays before a private plan. Yukon's plan for people 65 and over pays only after one.

For someone who retires before 65, the employer plan can be the main source of coverage until Medicare starts. In a 2026 survey of U.S. firms with 200 or more workers that offered retiree health benefits, 93% covered early retirees and 57% covered those of Medicare age. Only 25% of firms that size with health benefits offered any retiree coverage, against 66% in 1988.

## Assumptions in a valuation

A retiree health valuation needs the [[Discount Rate|discount rate]] and [[Mortality|mortality]] of a pension valuation, and these as well:

1. Claims cost by age. Total cost generally rises with age, so an average over active employees understates it.
2. [[Medical Cost Trend]], usually graded from a rate near current experience to a lower long-term rate tied to the growth of the economy.
3. Government coverage, and how the plan [[Retiree Group Benefits#Integration with government plans|coordinates with it]].
4. Participation. When retirees must contribute, some decline, and those who stay may cost more on average.

Aging and trend are separate. Trend is the growth in cost for a person of a given age, and the age curve handles the retiree growing older.

> [!example]- What does an employer pay for an early retiree who pays the whole blended premium? {Example}
> A plan covers active employees and early retirees together at one premium of $\$8{,}400$ a year. A retiree aged 60 pays all of it. The expected claims and expenses for that retiree are $\$14{,}000$.
>
> > [!answer]-
> > - The retiree pays $\$8{,}400$ of a $\$14{,}000$ cost.
> > - The employer bears the other $\$5{,}600$, through higher premiums for its active employees.
> > - This implicit subsidy belongs in the valuation even though the plan appears to cost the employer nothing.

## Plan design and risk

Each design leaves the employer with a different share of the risk:

| Design | Employer keeps | Retiree keeps |
| --- | --- | --- |
| Percentage of cost | Most of trend, claims and longevity risk | Cost sharing and part of trend |
| Employer cost capped | Trend up to the cap | Trend above the cap |
| Fixed-dollar account | Longevity, if paid for life | Trend and claims |
| Access only | The implicit subsidy | The full premium |

Employers also move Medicare-age retirees into group Medicare Advantage plans, or give them an account to buy individual coverage.

> [!example]- How does a fixed-dollar design change who bears ten years of 6% trend? {Example}
> A retiree's coverage costs $\$12{,}000$ a year and the employer pays 75%, or $\$9{,}000$. The employer is comparing this with a flat $\$9{,}000$ a year.
>
> > [!answer]-
> > - After ten years the coverage costs $12{,}000(1.06)^{10} = \$21{,}490$.
> > - At 75%, the employer pays $\$16{,}118$ and the retiree $\$5{,}373$, each 1.79 times the amount today.
> > - At a flat $\$9{,}000$, the retiree pays $\$12{,}490$, more than four times the $\$3{,}000$ paid today.

An adviser weighs the savings against why the employer offers the plan, such as giving retirees financial security, and against what the [[Plan Sponsor|sponsor]] has promised.

> [!trap] Using one average claims cost for all retirees
> A single rate for ages 55 to 85 hides the drop at 65 when Medicare starts to pay first. It undervalues a group with more early retirees than the average assumes.
