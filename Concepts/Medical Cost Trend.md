---
aliases:
  - Medical Cost Trend Experience
verification:
  status: verified
  confidence: medium
  last_checked: 2026-12-24
  last_checked_by: agent:validate-v1
  content_hash: sha256:7aa7a58d6fe8cdfc9ed9e00f22dede05ece6c1a8e8aafe5b7abbe7782c3763a7
  sources:
    - "CIA, Health Care Trend Rate (212031, May 2012), section 3, sha256:e557a763e0ed2f0908d045517f2a7a7bfb4671cc5629cbd2e07068ff8bfbac14 — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=37527&fid=33343"
    - "C.D. Howe Institute, Commentary 690, pharmacy benefit managers, sha256:03196a0d3843ee5d17ce30b418d88ce9554099490dd65af29cd90484be3b84d1 — https://cdhowe.org/wp-content/uploads/2025/08/Commentary_690-3.pdf"
    - "SOA GH 301 curated solutions, cost per member re-weighted to a fixed membership, sha256:f8ed5ce5ff882414ca8abd0e350cf3509853d6a6dc9bea62818699d10e9d5ef1 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gh-301-solutions.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Medical Cost Trend.md
---

**Medical Cost Trend** is the annual rate at which the claim cost of a health plan changes for a fixed population and a fixed benefit design, measured per member per month (PMPM). The pricing actuary measures it from the plan's own claim experience and projects it forward to bring an experience period's claim cost to the level of the rating period in a [[Manual Rate|manual rate]] or an [[Experience Rating|experience rate]].

Trend is the product of changes in [[Utilization|utilization]], unit cost and the intensity or mix of services. The allowed-cost trend $T$ is

> $$1 + T = (1 + u)(1 + c)(1 + s)$$

- $u$ is the change in services per 1,000 members per year.
- $c$ is the change in the average price paid per service (unit cost).
- $s$ is the change in intensity and mix, such as a shift from generic to brand drugs or from an office visit to an outpatient procedure.

> [!example]- How does this plan's 7% PMPM trend split into utilization and unit cost? {Example}
> A group plan's allowed PMPM rose from \$500.00 to \$535.00 between two consecutive 12-month periods, an increase of 7%. Over the same periods, utilization rose from 16,000 to 16,400 services per 1,000 members per year. The population and the benefits did not change.
>
> > [!answer]-
> > - PMPM is utilization times unit cost divided by 12,000, so the unit cost is the PMPM times 12,000 divided by utilization.
> > - The unit cost was $500.00 \times 12{,}000/16{,}000 = \$375.00$ in the first period and $535.00 \times 12{,}000/16{,}400 = \$391.46$ in the second.
> > - Utilization grew $16{,}400/16{,}000 - 1 = 2.5\%$.
> > - Unit cost grew $1.07/1.025 - 1 = 4.39\%$, the same as $391.46/375.00 - 1$.
> > - Any change in intensity or mix is inside the 4.39%, because the unit cost is an average over all services.

## Drivers of medical trend

Provider price increases, renegotiated network contracts and new fee schedules raise the unit cost. Changes in the discount the plan gets from its network, or in where members go for care, also change it.

New technology, new drugs, an aging membership and changes in medical practice raise the number and intensity of services. Care management and plan design that steers members to cheaper settings can lower them.

When a public payer such as [[Medicare]] or [[Medicaid]] pays providers less than cost, providers may raise the prices they charge commercial plans to make up the shortfall. This is cost shifting, and it makes the commercial unit cost trend exceed the providers' own cost inflation.

## Leveraging

A fixed-dollar deductible, copay or out-of-pocket maximum does not grow with costs, so the member pays a falling share of a rising bill. The plan's paid trend is therefore higher than the allowed trend. This is why trend is studied on allowed claims and the paid trend is derived from it. A trend measured on paid claims includes the leveraging of the cost sharing in force at the time, so applying it to a plan with a different deductible double counts or misses the leveraging.

> [!example]- What are this plan's paid trend and member cost-sharing trend? {Example}
> A small plan has three members whose allowed claims this year are \$400, \$2,000 and \$9,000. The plan has a \$1,000 deductible, then pays 80% of allowed charges. Allowed costs rise 7% next year for every member, and the deductible stays at \$1,000.
>
> > [!answer]-
> > - The plan pays 80% of each member's allowed claims above \$1,000.
> > - This year it pays $0 + 0.8 \times 1{,}000 + 0.8 \times 8{,}000 = \$7{,}200$.
> > - Next year's allowed claims are \$428, \$2,140 and \$9,630, so it pays $0 + 0.8 \times 1{,}140 + 0.8 \times 8{,}630 = \$7{,}816$.
> > - The paid trend is $7{,}816/7{,}200 - 1 = 8.56\%$.
> > - Total allowed claims grow from \$11,400 to \$12,198, so members pay \$4,200 this year and \$4,382 next year, a cost-sharing trend of 4.33%.
> > - Indexing the deductible to \$1,070 would remove the leveraging and bring the paid trend back to 7%.

## Measuring trend from experience

Before a historical trend is read, the claims are completed for claims incurred but not yet paid, adjusted for benefit changes, and adjusted for changes in the population's age, sex, area and industry. A deductible increase in the middle of the experience lowers paid claims and looks like a low trend, so the history is normalized to one benefit design before trend is measured. The most recent months are not fully paid, and measuring trend before completing them makes the latest trend look too low. Large claims are often capped.

A 12-month moving window removes [[Seasonality|seasonality]], because deductibles reset each January and claims rise through the year. The rolling 12-month trend ending in month $t$ is

> $$T_{12}(t) = \frac{\overline{\text{PMPM}}_{\,t-11:\,t}}{\overline{\text{PMPM}}_{\,t-23:\,t-12}} - 1$$

- Each $\overline{\text{PMPM}}$ is a member-month weighted average PMPM over the twelve months in its subscript.

## Projecting to the rating period

The selected trend is a judgment that blends the measured trend with published surveys, provider contract terms, known price changes and expected new drugs. The projected claim cost is

> $$\text{PMPM}_{\text{proj}} = \text{PMPM}_{\text{exp}} \times (1 + T)^{m/12}$$

- $\text{PMPM}_{\text{exp}}$ is the experience period's normalized claim cost.
- $m$ is the number of months from the midpoint of the experience period to the midpoint of the rating period.

The trend is applied from midpoint to midpoint, as in [[Trend|property-casualty trending]] and [[Loss Trend|loss trend]]. Using the end of the experience period, or the start of the rating period, understates or overstates the projection by six months or more.

> [!example]- What is this plan's projected allowed PMPM? {Example}
> A plan's experience period runs from January 1 to December 31, 2025, and its normalized allowed PMPM is \$500. The rates will apply from January 1 to December 31, 2027, and the selected allowed trend is 7% a year.
>
> > [!answer]-
> > - The midpoints are July 1, 2025 and July 1, 2027, so the trend period is 24 months.
> > - The projected allowed PMPM is $500 \times 1.07^{24/12} = 500 \times 1.1449 = \$572.45$.
> > - The paid PMPM is then found by applying the rating period's plan design to the projected allowed cost, which picks up the leveraging of any fixed cost sharing.

## Trend for Canadian health plans

Provincial plans pay for physicians and hospitals, so a private plan's trend comes mostly from drugs, dental care, paramedical services such as physiotherapy, and private or semi-private rooms. The Canadian Institute of Actuaries' guidance on health care trend splits it into general inflation, extra inflation in health care prices, and changes in use.

What the plan covers depends on what the province covers. When a province stops paying for a service or tightens a drug program, the cost moves to private plans. This **cost shifting** is a jump in the level and is best projected as its own step, not as part of the yearly rate.

An employer's trend also depends on its plan:

- fixed dollar maximums, which slow the plan's trend because the plan pays nothing above them
- coinsurance, deductibles and dispensing fee caps
- changes in who chooses the plan, and in the age of its members
- location, since provinces' public plans and dental fee guides differ

> [!example]- What is this plan's trend by benefit and in total? {Example}
> Last year a plan's claims were 60% drugs, 25% dental and 15% paramedical. The expected trends are 8%, 5% and 6%. A province also ends cover for a drug, which will add 2% to the plan's drug claims.
>
> > [!answer]-
> > - The trend before cost shifting is $0.60 \times 8\% + 0.25 \times 5\% + 0.15 \times 6\% = 6.95\%$.
> > - Drugs grow $1.08 \times 1.02 - 1 = 10.16\%$ with the shift.
> > - The total becomes $0.60 \times 10.16\% + 1.25\% + 0.90\% = 8.25\%$.
> > - The extra 1.3 points happens once, so next year's projection goes back to 6.95%.

> [!trap] Adding the trend components
> Trend components combine by multiplication. Adding a 2.5% utilization trend to a 4.39% unit cost trend gives 6.89%, but $1.025 \times 1.0439 = 1.07$, so the total is 7.00%. The gap grows as the components get larger.
