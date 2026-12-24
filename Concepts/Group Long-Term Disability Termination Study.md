---
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-24
  last_checked_by: agent:validate-chk-f3gb
  content_hash: sha256:eb2e1b99e0a1791238d8a546be21d23229f62b5cd7f954c01a7dc7207f32b0f3
  sources:
    - "CIA, Group Long-term Disability Termination Study (Document 219012, January 2019), pp. 11-12 and 45-48, sha256:e273f3a86b3f0dd14059d0af138eb02451c4d11543516c8840db8f5dfcd2e0f0 — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=35487&fid=15359"
    - "CIA, Predictive Analytic Models for Canadian Group Disability Termination Experience (Document 219060, May 2019), Tables 6 to 8, pp. 14-24, sha256:f8463b029a5b910b200f196746fd57a1834303d015966c2e0750b5c3d075089d — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=35541&fid=15489"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Group Long-Term Disability Termination Study.md
---

A **Group Long-Term Disability Termination Study** measures how fast long-term disability (LTD) claims end by recovery or death. The Canadian Institute of Actuaries (CIA) publishes one for Canadian group claims, and its tables are the industry basis for LTD claim reserves and for pricing how long a claim will last.

The monthly termination rate at duration $t$ since disability is

> $$q_t = \frac{D_t + R_t}{E_t}$$

- $D_t$ and $R_t$ are the deaths and recoveries in the month.
- $E_t$ is the number of claims exposed to ending in the month.

The probability that a claim is still open after $n$ more months is the product of the monthly survival rates:

> $${}_{n}p_t = \prod_{s=t}^{t+n-1} (1 - q_s)$$

> [!example]- What share of these claims is still open after three months? {Example}
> - The monthly termination rates for months 5, 6 and 7 are 6%, 5% and 4%.
> - The share still open is $0.94 \times 0.95 \times 0.96 = 85.7\%$.
> - Deaths and recoveries are both terminations here. Split the two when a death also ends another benefit, such as [[Waiver of Premium|waiver of premium]].

## The CIA's 2009 to 2015 study

The study published in January 2019 used claims from 16 insurers, about 99% of the market. It covers insured plans. Administrative services only plans were studied apart.

- **How the tables are split.** Québec and the rest of Canada, gender, age at disability in five-year groups, and duration. Durations are monthly to 60 months and yearly to 10 years. After 10 years the rates depend on attained age.
- **Change of definition.** An adjustment is added around the month when the test of disability changes from own occupation to any occupation, most often 28 months after disability.
- **Weights.** The rates count claims, not dollars of benefit.

Claims ended at different speeds from one group to another. A ratio over 100% means they ended faster than the table:

| Factor | Actual to expected |
| :--- | :--- |
| Accident | 124% |
| Cancer (neoplasms) | 122% |
| Mental disorders | 100% |
| Musculoskeletal | 91% |
| Nervous system | 53% |
| Alberta | 120% |
| Ontario | 93% |
| Short-term disability with the same insurer | 122% |
| Range between insurers | 84% to 122% |

> [!example]- How should this insurer use the table for its own claims? {Example}
> An insurer had 345 terminations where the table expected 300. It gives its own experience a [[Credibility|credibility]] of 60%.
>
> > [!answer]-
> > - The actual-to-expected ratio is $345/300 = 115\%$.
> > - The weighted ratio is $0.60 \times 1.15 + 0.40 \times 1.00 = 109\%$.
> > - It multiplies the table's rates by 1.09, which shortens claims and lowers reserves.
> > - It should first ask whether the 115% comes from claims management or from a mix heavy in one province or cause.

## The predictive model

In May 2019 the CIA published **predictive analytic models** built on the same data. The model adjusts a table rate by one factor for each of six variables, such as the cause of disability, province and industry:

> $$q^{\text{model}} = q^{\text{table}} \times f_1 \times f_2 \times \cdots \times f_6$$

The factors were fitted together by a minimum bias procedure, so each measures its own variable's effect with the others held constant. One-way ratios do not. White-collar claims ended at 99% of the table's rate, but the model's factor is 1.018 because the rest of that group’s mix slowed its recoveries. A variable that isn't known is given a factor of 1.

> [!example]- What rate does the model give this claim? {Example}
> The table's monthly rate is 3.00%. The claim is musculoskeletal (factor 0.900) and in Alberta (factor 1.189). Nothing else is known.
>
> > [!answer]-
> > - The other factors are set to 1.
> > - The rate is $0.0300 \times 0.900 \times 1.189 = 3.21\%$.
> > - The province's faster recoveries outweigh the cause's slower ones.

| | Termination study | Predictive model |
| :--- | :--- | :--- |
| Result | Tables of rates | Factors applied to those tables |
| Variables | Region, gender, age, duration | Six more, including cause and province |
| Best for | Reserves for a broad block | One policyholder's open claims, or a small block with an unusual mix |
| Main weakness | Hides differences within a cell | Harder to explain, and can be used only with its own tables |

The first version of the model applies each factor at every duration. The second has separate factors for the first 36 months and later, and the two can differ a great deal: cancer has a factor of 1.181 early and 2.656 later.

## Limits of both

- The rates count claims and not dollars. Claims with benefits of $\$8{,}000$ a month or more ended at 91% of the table's rate, so the table can understate a reserve with many large benefits.
- Seven years is less than a full business cycle, and recoveries depend on the job market.
- The tables fit a contract like most in the study: employees in Canada, benefits to age 65 and an elimination period of up to six months.
- Neither gives the number of new claims. That is [[Disability Incidence|disability incidence]], and it needs another source.
- Using the model's factors directly in pricing can mislead, because a feature that speeds up recoveries may also bring more claims.

> [!trap] Confusing termination with incidence
> A block with more claims and faster recoveries can cost the same as one with few long claims. A termination ratio above 100% is favourable, while an incidence ratio above 100% is not.
