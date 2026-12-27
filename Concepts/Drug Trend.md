---
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-24
  last_checked_by: agent:validate-v1
  content_hash: sha256:7600e5116cb7bb835d95cf8926e692baeb34cbb9ae8499404fa1525ec31aa0c5
  sources:
    - "Express Scripts Canada, 2026 Drug Trend Report, traditional and specialty drug trend, sha256:5e6adda7547bcdf91d6732ecfe0e6d9e959c31866178485996875420eb52f2ed — https://express-scripts.ca/sites/default/files/2026-05/2026%20Express%20Scripts%20Canada%20Drug%20Trend%20Report-secured.pdf"
    - "Medavie Blue Cross, 2026 Drug Trends Report, per-capita drug spending, sha256:36f6a99d1efb28b1543c284d257f4766fcfafd61d03194ee6bf0ca2065e5fe0f — https://mail.medaviebc.ca/hubfs/2026%20drug%20trend%20report_jul15%20final.pdf"
    - "C.D. Howe Institute, Commentary 690, pharmacy benefit managers, sha256:03196a0d3843ee5d17ce30b418d88ce9554099490dd65af29cd90484be3b84d1 — https://cdhowe.org/wp-content/uploads/2025/08/Commentary_690-3.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Drug Trend.md
---

**Drug Trend** is the yearly rate of change in what a drug plan spends per insured person. It is the part of [[Medical Cost Trend|medical cost trend]] that comes from prescription drugs, and it is measured and published on its own because drugs are usually the largest part of a Canadian health plan's claims.

Spending per person changes when more people claim and when each claimant costs more:

> $$1 + T = (1 + c)(1 + s)$$

- $c$ is the change in the share of insured people who claim.
- $s$ is the change in spending per claimant, which mixes the price of drugs, the number each person takes and the shift to newer ones.

> [!example]- What is this plan's drug trend? {Example}
> - The share of members who claim rises 2%, and spending per claimant rises 5%.
> - The trend is $1.02 \times 1.05 - 1 = 7.1\%$.

## Traditional and specialty drugs

A **specialty drug** in Canadian trend reports is one that costs $\$10{,}000$ or more a year, such as a biologic for arthritis. All others are traditional. The overall trend weights each group by its share of last year's spending:

> $$T = w\,T_S + (1 - w)\,T_N$$

- $w$ is specialty drugs' share of last year's spending.
- $T_S$ and $T_N$ are the specialty and traditional trends.

> [!example]- How much of this plan's trend comes from specialty drugs? {Example}
> - Specialty drugs were 30% of last year's spending and grew 12%. Traditional drugs grew 5%.
> - The trend is $0.30 \times 12\% + 0.70 \times 5\% = 7.1\%$.
> - Specialty drugs add 3.6 points of it, about half, although 1% or 2% of claimants use them.

## What drives it

| Raises the trend | Lowers it |
| :--- | :--- |
| New high-cost drugs and new uses for existing ones | A generic or biosimilar replacing a brand-name drug |
| Rapid growth of one class, such as drugs for diabetes and weight loss | Generic substitution and biosimilar switching rules in the plan |
| More people diagnosed and treated | Prior authorization, step therapy and quantity limits |
| A public plan that stops covering a drug, or a person | A public plan that extends its cover |

A patent expiry can cut spending on a class while claims rise. In 2025, one Canadian pharmacy benefit manager's spending on drugs for attention deficit hyperactivity disorder (ADHD) fell 10% while claims for them rose 14%, after a generic version entered.

## Reading a published drug trend study

[[Pharmacy Benefit#Pharmacy benefit managers in Canada|Pharmacy benefit managers]] and insurers publish a study each year from their own claims. They are recent, detailed and free, but each describes one book of business. For 2025, Express Scripts Canada reported a trend of 7.3% and Medavie Blue Cross reported 4.0%.

Before using a published figure, check:

- **Whose claims.** The studies cover the author's clients. A regional insurer's book has another mix of provinces, employers and plan designs.
- **The measure.** Spending per member, per claimant and per claim move at different rates.
- **Eligible or paid.** A trend in amounts paid includes changes in plan design and the [[Medical Cost Trend#Leveraging|leveraging]] of deductibles.
- **Rebates.** Spending is usually shown before manufacturers' rebates.
- **Looking back.** A study reports last year. A patent expiry next year has to be added by the actuary.
- **Purpose.** The author sells drug plan management, and its study may stress the problems its services address.

> [!example]- What drug trend should this renewal use? {Example}
> An Ontario employer with 1,200 members had a drug trend of 11% last year. One member started a drug costing $\$90{,}000$ a year, which added 6 points. Published studies average 6%. The actuary gives the group's own trend, without the large claim, a [[Credibility|credibility]] of 50%.
>
> > [!answer]-
> > - Without the large claim the group's trend is $11\% - 6\% = 5\%$.
> > - The blended trend is $0.5 \times 5\% + 0.5 \times 6\% = 5.5\%$.
> > - The member's drug is already in the claims being projected, and is a level to keep and not growth to repeat.
> > - If the plan has [[Claim Pooling|pooling]], the amount above the pooling point is replaced by the pooling charge.

> [!trap] Using a trend per claimant on a cost per member
> If the number of claimants is growing too, projecting a cost per member with the trend in spending per claimant leaves out that growth. In the first example it would use 5% where the cost per member grew 7.1%.
