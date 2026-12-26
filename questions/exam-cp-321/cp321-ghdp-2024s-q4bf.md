---
id: "cp321-ghdp-2024s-q4bf"
exam: "Exam CP-321"
originally_exam: "Exam GHDP"
topic: "Actual vs Expected Analysis"
learning_objective: "Manual Rates"
difficulty: hard
type: multi-part
year: 2024
session: Spring
wiki_link:
  - Concepts/Actual+vs+Expected+Analysis
  - Concepts/Long-Term+Care+Insurance
  - Concepts/Long-Term+Care+Rate+Increase
points: 8
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:46aedeaa2e423feb02e4d6df40bd6c835b06f2a2805c06ef114f1b810934ae2b
  sources:
    - "SOA, Course CP 321 Curated Past Exam Questions, p. 59-60, sha256:7ee53cdf85208eb00605fa557fb595b54568aa557f8d4e873acbd0be2ca728e6 — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-cp-321-questions.pdf"
    - "SOA, Course CP 321 Curated Past Exam Solutions, p. 92-94, sha256:80e32dcce088e8308ac3b467aaa16431bcdebfd63bf121d446856ac30f0e8698 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-cp-321-solutions.pdf"
    - "SOA, Course CP 321 curated questions workbook, tabs LO2 Q26 and LO2 A26, sha256:3b5381668184b138c5594695ceb99aadf45e930767c8eb13049db8928f297b86 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-cp-321-excel.xlsx"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-cp-321/cp321-ghdp-2024s-q4bf.md
---

The SOA's workbook for this question is [here](https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-cp-321-excel.xlsx), tab *LO2 Q26*.

## Part b (1 point)

Describe common LTC plan design characteristics that policyholders can choose at time of policy purchase.

### Explanation

- Daily maximum benefit amount: the value of benefits available for each day when services are received (e.g. up to \$100/day)
- Benefit period: the amount of time for which benefits are received (e.g. up to 5 years)
- Elimination period: Period before benefits start being provided (e.g. a Policy with a 6-month elimination period will start paying for care 6 months after the policyholder satisfies the benefit trigger)
- Inflation option: growth in daily benefit amounts over time (e.g. annual increase equal to the change in CPI)

### Examiner Report

The question evaluated the candidate's understanding of Experience Monitoring, performing A/E studies, and appropriateness of requesting rate increases for Long-term care insurance.

Many candidates did well on this part. Reasonable descriptions other than those listed below were given credit. No credit was given to candidates who listed the characteristics without appropriate descriptions.

## Part c (2 points)

You are an LTC actuary working for the publicly traded company GHI on their experience study team.

You are given pricing assumptions and benefit amounts:

- Initial claim exposure: 96
- Interest rate: 0%
- Elimination period days: 0

| Care Setting | Days per Week of services provided | Max Daily Benefit Amount | Max Annual Paid Claims | Actual Daily Benefit Amount |
|---|---|---|---|---|
| Home Health Care | 5 | \$150 | \$1,766,000 | \$135 |
| Assisted Living Facility | 7 | \$200 | \$2,617,650 | \$175 |
| Skilled Nursing Facility | 7 | \$300 | \$3,008,500 | \$292 |

**Paid Dollars by Year and Care Setting**

| Care Setting | 20X1 Actual Paid Claims | 20X2 Actual Paid Claims |
|---|---|---|
| Home Health Care | \$1,265,623 | \$1,196,090 |
| Assisted Living Facility | \$2,304,693 | \$2,234,274 |
| Skilled Nursing Facility | \$2,786,086 | \$3,209,801 |

Calculate the total utilization rates by care setting. Show your work.

### Explanation

- Dollars utilization rate = Actual Daily Benefit / Max Daily Benefit
- Days utilization = days per week of services / 7
- Total Utilization Rate = Dollars Utilization Rate \* Days Utilization

| Care Setting | Max Daily Benefit Amount | Actual Daily Benefit Amount | Dollar utilization | Day utilization | Total utilization |
|---|---|---|---|---|---|
| Home Health Care | \$150 | \$135 | 90.00% | 71.43% | 64.29% |
| Assisted Living Facility | \$200 | \$175 | 87.50% | 100.00% | 87.50% |
| Skilled Nursing Facility | \$300 | \$292 | 97.33% | 100.00% | 97.33% |

**Alternative solution using actual utilization rates**

Actual Utilization Rate = Actual Paid / Maximum Paid, with 20X1 and 20X2 combined.

| Care Setting | Actual Paid | Maximum Paid | Actual Utilization Rate |
|---|---|---|---|
| Home Health Care | \$2,461,713 | \$3,532,000 | 69.70% |
| Assisted Living Facility | \$4,538,967 | \$5,235,300 | 86.70% |
| Skilled Nursing Facility | \$5,995,887 | \$6,017,000 | 99.65% |
| Total | \$12,996,567 | \$14,784,300 | 87.91% |

The SOA's full working is in its [workbook](https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-cp-321-excel.xlsx), tab *LO2 A26*.

### Examiner Report

Candidates performed poorly on this part. The study material provided an example of how to calculate total utilization rates as the ratio between the actual (or expected) dollar value of benefits (product of days and dollars/day) and the maximum dollar benefit available (product of max days of coverage and max dollars reimbursed per day). Calculating actual rates are acceptable if a candidate demonstrated a clear understanding of what the actual utilization rates are and how they are used for A/E analysis. Alternative utilization bases that apply to other insurance products (e.g. days per 1,000 members) generally were not given credit.

## Part d (2 points)

(i) Develop an actual to expected analysis for the utilization rates for 20X1 and 20X2 combined. Show your work.

(ii) Interpret the results of the actual to expected analysis.

### Explanation

**(i)**

The expected utilization rate is the total utilization rate calculated in (c).

| Care Setting | Expected Paid | Actual Paid | Maximum Paid |
|---|---|---|---|
| Home Health Care | \$2,270,571 | \$2,461,713 | \$3,532,000 |
| Assisted Living Facility | \$4,580,888 | \$4,538,967 | \$5,235,300 |
| Skilled Nursing Facility | \$5,856,547 | \$5,995,887 | \$6,017,000 |
| Total | \$12,708,006 | \$12,996,567 | \$14,784,300 |

| Care Setting | Actual Utilization Rate | Expected Utilization Rate | A:E Ratio |
|---|---|---|---|
| Home Health Care | 69.70% | 64.29% | 108.4% |
| Assisted Living Facility | 86.70% | 87.50% | 99.1% |
| Skilled Nursing Facility | 99.65% | 97.33% | 102.4% |
| Total | 87.91% | 85.96% | 102.3% |

**(ii)**

The actual to expected ratio of 102.3% indicates that the aggregate utilization is emerging higher (unfavorable) to expectations.

The result may support an adjustment to pricing assumptions, although a deep dive into variance by care setting is warranted.  For example, why was assisted living favorable (99.1%) while home health care was substantially unfavorable?

Other answers are acceptable if consistent with the A/E analysis and logically sound.

The SOA's full working is in its [workbook](https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-cp-321-excel.xlsx), tab *LO2 A26*.

### Examiner Report

Candidates did not perform well on this part. To receive full credit, candidates needed to first compare the actual and expected utilization rates (consistent with the calculations in part C) to get an A/E result. Simply dividing actual paid claims by the maximum paid claims – which is the actual utilization rate – was not sufficient.

Candidates also need to provide an interpretation of the A/E results that demonstrated an understanding of the results of this exercise. This requires an explanation of how the results impact the business in addition to what the ratios by care setting mean.

## Part e (2 points)

You are given:

**Claims Termination by Duration and Industry Cumulative Continuance**

| Duration Month | Claim Terminations | Industry Cumulative Continuance |
|---|---|---|
| 1 | 19 | 0.820 |
| 2 | 11 | 0.705 |
| 3 | 8 | 0.628 |
| 4 | 5 | 0.577 |
| 5 | 3 | 0.543 |
| 6 | 2 | 0.516 |
| 7 | 1 | 0.495 |

(i) Develop an actual to expected analysis for the claims termination rates. Show your work.

(ii) Interpret the results of the actual to expected analysis.

### Explanation

**(i)**

Expected claim termination rate = 1 - monthly continuance, where monthly continuance is the industry cumulative continuance divided by the one for the month before.

| Duration Month | Cumulative Continuance | Monthly Continuance | Expected claim termination |
|---|---|---|---|
| 1 | 0.820 | 0.8200 | 18.00% |
| 2 | 0.705 | 0.8598 | 14.02% |
| 3 | 0.628 | 0.8908 | 10.92% |
| 4 | 0.577 | 0.9188 | 8.12% |
| 5 | 0.543 | 0.9411 | 5.89% |
| 6 | 0.516 | 0.9503 | 4.97% |
| 7 | 0.495 | 0.9593 | 4.07% |

The claim exposure starts at 96 and falls by each month's terminations. Actual claim termination rate = claim terminations / claim exposure.

| Duration Month | Claim Exposure | Claim Terminations | Actual Claim Termination Rate | Expected Claim Termination Rate | A:E Ratio |
|---|---|---|---|---|---|
| 1 | 96 | 19 | 19.79% | 18.00% | 1.10 |
| 2 | 77 | 11 | 14.29% | 14.02% | 1.02 |
| 3 | 66 | 8 | 12.12% | 10.92% | 1.11 |
| 4 | 58 | 5 | 8.62% | 8.12% | 1.06 |
| 5 | 53 | 3 | 5.66% | 5.89% | 0.96 |
| 6 | 50 | 2 | 4.00% | 4.97% | 0.80 |
| 7 | 48 | 1 | 2.08% | 4.07% | 0.51 |

**(ii)**

The actual to expected analysis shows that GHI's claims terminations in durations 1-4 were favorable (>100%) while later durations 5-7 were unfavorable compared to the industry.

Given the low claims and termination counts, the credibility of actual experience is low.  Experience should be monitored closely to see if this pattern continues or if results come closer to expected over time.

The SOA's full working is in its [workbook](https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-cp-321-excel.xlsx), tab *LO2 A26*.

### Examiner Report

Candidates did not perform well on this part. To receive full credit, the candidate needed to calculate the termination rate (not continuance rate) for each duration/period (not just cumulative termination rates). Candidates should then have explained how the A/E results impact the business in addition to what the ratios by duration mean. Many candidates also confused the concept of claims termination/continuance with policy lapsation.

## Part f (1 point)

GHI leadership comments that "because paid claims were higher than anticipated, GHI should file a rate increase to ensure shareholders feel comfortable with our revenue."

Critique leadership's comments based on the actual to expected analyses.

### Explanation

The rate increase should be based on rate adequacy and regulatory approval considerations instead of shareholder preference.

While the actual to expected analyses indicate that actual utilization was generally unfavorable to expected and that later terminations emerge unfavorably compared to the industry norm, the analyses alone are unlikely to support the need for rate increase due to insufficient data. In addition, the actuary needs to consider all historical results as compared to the initial lifetime loss ratio expectations for the product.

Based on ASOP 18, an actuary should review any material variations in experience and consider reflecting changes in expectations that would make changes in premium rates for in-force business advisable, subject to regulatory review.

### Examiner Report

Candidate performance on this part was mixed. Strong responses discussed the actuary's responsibility regarding rate setting to ensure rate adequacy and compliance with regulatory requirements. Regulators' and members' perspectives need to be considered. Basing the opinion of whether to file a rate increase solely on termination rates did not receive credit.
