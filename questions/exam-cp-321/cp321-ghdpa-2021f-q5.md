---
id: "cp321-ghdpa-2021f-q5"
exam: "Exam CP-321"
originally_exam: "Exam GHDPA"
topic: "Credibility"
learning_objective: "Manual Rates"
difficulty: hard
type: multi-part
year: 2021
session: Fall
wiki_link:
  - Concepts/Credibility
  - Concepts/Manual+Rate
  - Concepts/Disability+Income+Insurance
points: 9
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:00fa88f7388aaa4d73765f1b9e56b83e4b1f77e706e17c6d1c6e63998fbde77a
  sources:
    - "SOA, Course CP 321 Curated Past Exam Questions, p. 19-20, sha256:7ee53cdf85208eb00605fa557fb595b54568aa557f8d4e873acbd0be2ca728e6 — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-cp-321-questions.pdf"
    - "SOA, Course CP 321 Curated Past Exam Solutions, p. 28-30, sha256:80e32dcce088e8308ac3b467aaa16431bcdebfd63bf121d446856ac30f0e8698 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-cp-321-solutions.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-cp-321/cp321-ghdpa-2021f-q5.md
---

## Part a (2 points)

Describe dynamics that make it difficult to apply credibility when pricing group long term disability (LTD) insurance.

### Explanation

- Non-independence of claims - some factors may affect multiple claims, such as management of claims or economic volatility
- Heterogeneous claims - different claims may not follow the same patterns, even when pooled
- Competitive pricing pressures - There is pressure to give the experience more credibility than what would be prescribed if a purely theoretical approach were taken, because it is difficult to pursue rate increases on cases that have had good experience in a competitive market environment.
- Claim duration - claim durations can range from one year to several decades long, depending on diagnosis, definition of disability, limitations, and many other factors. On top of this, LTD claim experience tends to be more volatile in the early durations of claim. There is a strong correlation between recoveries and cause of disability in early durations of claim, resulting in recovery patterns in early durations that can vary significantly by cause of disability.
- Benefits from other sources - Benefits from other sources are typically awarded within the first few years of claim, creating irregular payment streams in early durations.
- Outlier claims - The reason why these types of outlier claims are challenging to work with is that the statistical probability of a claim of the same magnitude happening again could be very small, because maybe only a fraction of the group are highly paid individuals, but nonetheless these claims do happen.
- Regulatory requirements - Some states have adopted credibility requirements as part of the supervisory process. These requirements may apply to manual rate development, for example modifying existing pricing factors, or to experience rating of LTD products. It can be a challenge for some carriers to meet the required credibility criteria.
- Estimating parameters - Estimating the parameters of a credibility model (like confidence intervals and full credibility thresholds) is often based on a combination of subjective opinion and empirical testing. When the credibility is based on an underlying confidence interval, then the confidence factor (e.g. 85%) and allowable error (e.g. 5%) are usually determined subjectively.

### Examiner Report

Candidates needed to describe each dynamic to earn full credit. Candidates did very well on this part.

## Part b (1 point)

You are reviewing the credibility applied to group LTD insurance by two insurers: ABC and XYZ. The credibility formulas used when quoting a group with n lives are:

| n | ABC | XYZ |
|---|---|---|
| 0 – 249 | 0 | (n/500)^(2) |
| 250 – 500 | (n/500)^(0.5) | (n/500)^(2) |
| 501+ | 1 | 1 |

Create a table comparing the credibility level for ABC and XYZ for groups with 50, 100, 300, and 500 lives.

### Explanation

| Lives | ABC | XYZ |
|---|---|---|
| 50 | 0.00% | 1.00% |
| 100 | 0.00% | 4.00% |
| 300 | 77.46% | 36.00% |
| 500 | 100.00% | 100.00% |

### Examiner Report

This part was a simple calculation and most candidates received full credit.

## Part c (2 points)

Explain reasons why ABC and XYZ may have developed different credibility curves.

### Explanation

- ABC may have greater confidence in its manual rates, especially for smaller cases
- Management and/or corporate philosophies could prefer the selected approach
- Recent experience between companies could lead to different confidence in experience/manual rates
- Competitive pressures to increase experience credibility
- Underlying benefit design or benefit offset differences
- Experience may have more closely compared to manual data, resulting in higher confidence in manual rates than group experience
- Regional differences - variations in population or migration patterns
- Demographic differences or targets could lead to different utilization patterns
- Differences between industries/occupations lead to different experience patterns
- Regulatory requirements impacting what is or is not allowed

### Examiner Report

Most candidates earned partial credit on this part by describing a few of the following reasons. Only explaining one or two differences received partial credit. Describing the credibility curves rather than explaining reasons why the two companies may have developed different credibility standards did not receive any credit.

## Part d (2 points)

You are given the following information on group LTD policies for seven groups:

| Policy | Manual Claims | Prior Experience Claims | Blended Expected Claims | Group Size | Actual Claims |
|---|---|---|---|---|---|
| 1 | 3,518 | 4,561 | 3,622 | 221 | 2,048 |
| 2 | 5,123 | 4,955 | 5,073 | 435 | 5,544 |
| 3 | 3,055 | 2,018 | 2,537 | 1,088 | 3,183 |
| 4 | 2,354 | 2,498 | 2,455 | 1,539 | 2,789 |
| 5 | 4,005 | 4,210 | 4,210 | 1,857 | 4,699 |
| 6 | 3,579 | 3,365 | 3,365 | 2,158 | 3,487 |
| 7 | 2,154 | 2,235 | 2,195 | 1,158 | 2,005 |

Describe reasons actual claims may deviate from:

(i) The insurer's manual rates.

(ii) The group's prior experience claims.

### Explanation

**(i) Deviation from manual rates:**

- Manual rates are based on pooled experience which isn't necessarily reflective of a single group
- Underwriting selection wear-off
- Inaccurate manual rating factors
- Distribution system - association groups vs single employer
- Changes in the demographic mix of employees over time can alter disability experience trends
- External factors like economic recessions can impact the experience
- Changes in underwriting or claim management practices can shift the experience
- Higher volatility in smaller groups
- Changes in legislation
- Outlier claims

**(ii) Deviation from prior experience:**

- Durational change - change in definition
- Administration system changes - claim processing speed, fraud, waste, etc.
- Changes in plan design may result in different claims experience
- Changes in the demographic mix of employees over time can alter disability experience trends
- External factors like economic recessions can impact the experience
- Changes in underwriting or claim management practices can shift the experience
- Higher volatility in smaller groups
- Changes in legislation
- Outlier claims

### Examiner Report

The responses for sub-parts (i) and (ii) overlapped quite a bit. Because of this, most candidates were able to identify a few reasons such as demographic and external factors and receive at least partial credit. Credit was given if an answer was provided in either or both parts. For full credit, a candidate needed to describe at least four reasons total with at least one coming from (i) and (ii).

## Part e (2 points)

Recommend adjustments to the credibility formulas used by ABC and XYZ. Justify your response.

### Explanation

Both ABC and XYZ need to increase their threshold for full credibility as 500 lives is not enough. LTD needs a lot of lives to be fully credible, since it occurs over long durations, is sensitive to economic cycles, and claims are not independent. 500 lives should not produce 100% credibility.

ABC should remove the 250 life minimum for credibility, as a single additional life (250 versus 249) can increase the credibility from 0% to 71%. Providing credibility to smaller groups will also mitigate adverse selection in the market place where groups are seeking the most competitive rates for their employees.

### Examiner Report

Candidates did fairly well on this part. At least two adjustments with justification were needed for full credit. Credit was given for most recommendations if they were properly justified.
