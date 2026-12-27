---
id: "gh101-ghdp-2023f-q3ade"
exam: "Exam GH-101"
originally_exam: "Exam GHDP"
topic: "Experience Rating"
learning_objective: "Underwriting and Funding"
difficulty: hard
type: multi-part
year: 2023
session: Fall
wiki_link:
  - Concepts/Experience+Rating
  - Concepts/Manual+Rate
  - Concepts/Credibility
  - Concepts/Claim+Pooling
points: 6
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:47c679fcfb1dc6902df88b86416209a5e96423003e3e97b7f1a96a24c47ae18f
  sources:
    - "SOA Exam GH 101 curated past questions, GHDP, Fall 2023, Q3ade, pp. 85-86, sha256:b5769683e5b51910b80dc11b23586172f7f507685e3016632522ace4fa8e576d — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-gh-101-questions.pdf"
    - "SOA Exam GH 101 curated past solutions, GHDP, Fall 2023, Q3ade, pp. 110-112, sha256:93bceb9a7eb1200c5237bcffeb38e279af049d1f48f2c31d6557cb861815edbc — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gh-101-solutions.pdf"
    - "SOA Exam GH 101 curated workbook, tabs LO3 Q12 and LO3 A12, sha256:39b273826fe54460ffbe3c3a761d942e643cea38e3a9432d3991d254edb53db0 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gh-101-excel.xlsx"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-gh-101/gh101-ghdp-2023f-q3ade.md
---

You are an actuary pricing group health insurance.

The SOA's workbook for this question is [here](https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gh-101-excel.xlsx), tab *LO3 Q12*.

## Part a (1 point)

(i) Contrast manual and experience rating.

(ii) Contrast prospective and retrospective rating.

### Explanation

(i) Manual rating does not use the policyholder's actual costs when developing premium. Instead, expected claims costs are based on a rating manual of assumptions or based on average rates over the insurer's portfolio.

Experience rating uses the policyholder's actual past claim costs to develop expected future claims. This is different from manual rating in that it uses the policyholder's actual claim costs, allowing to account for facts and circumstances that are not in manual rating formulas.

(ii) Prospective rating seeks to establish gross premium for a future period. Experience of a given group is considered in the prospective rates.

Retrospective rating seeks to establish the cost of insurance for a past period. If experience is good, excess money is paid as an experience rating refund. If experience is bad, the group is held financially responsible. It depends on the arrangement, but the accounting mechanism of a surplus/refund is the main difference between the two rating approaches.

### Examiner Report

Most candidates did well on part (a). Full credit was given for a valid contrast provided for each of subparts (i) and (ii).

## Part d (3 points)

You are given:

- Your company's rate manual for 20X4, provided in the Excel spreadsheet
- Experience period data (July 1, 20X2 to June 30, 20X3):

| Effective date for renewal rates | Group 1 1/1/20X4 | Group 2 1/1/20X4 | Group 3 4/1/20X4 |
|---|---|---|---|
| Annual exposure - employee only | 30 | 1,200 | 125 |
| Annual exposure - employees + dependents | 10 | 650 | 200 |
| Annual exposure - total employees | 40 | 1,850 | 325 |
| Total claims | \$74,000 | \$3,683,000 | \$775,000 |
| Amount of claims > \$50,000 | \$0 | \$513,000 | \$108,000 |
| Net claims &lt; \$50,000 | \$74,000 | \$3,170,000 | \$667,000 |
| Total premium | \$88,000 | \$4,152,000 | \$885,600 |
| Age/sex factor | 0.90 | 0.95 | 1.10 |
| Region | 1 | 3 | 4 |
| Benefit Plan Deductible | \$500 | \$100 | \$250 |

- Age and sex factors are computed separately by group, and are provided with the experience of each group being rated
- Groups are re-rated every 12 months
- Large claims (over \$50,000) are pooled for both prospective and retrospective rating
- Credibility = Min[(employee months)/6,000, 1]

Base monthly manual claim rates effective January 1, 20X4:

| Total claims (including pooling charge) | Rate |
|---|---|
| Employee Only | \$175 |
| Employee and Dependents | \$350 |
| Pooling charge per employee | \$40 |

Monthly claims trend applied to Total Claims and Pooling Charges:

| 20X2 | 20X3 | 20X4 |
|---|---|---|
| 0.7% | 0.9% | 1.5% |

Retention charges:

| Total employees | Monthly admin fee per employee | Commission (% of gross premium) | Risk load (% of gross premium) |
|---|---|---|---|
| Under 50 | \$18 | 10% | 7% |
| 50-250 | \$15 | 8% | 6% |
| 250-500 | \$12 | 7% | 5% |
| Over 500 | \$10 | 6% | 4% |

| Area | Factor |
|---|---|
| Region 1 | 0.90 |
| Region 2 | 1.00 |
| Region 3 | 1.10 |
| Region 4 | 1.20 |

| Benefit Plan Deductible | Factor |
|---|---|
| \$100 | 0.85 |
| \$250 | 0.75 |
| \$500 | 0.70 |

Calculate renewal rates for Groups 1, 2, and 3 on a composite per employee basis using the prospective rating method. Show your work.

### Explanation

**Group 1**

Manual Claims

Base Claim Rate (includes pooling charge) = (30\*175+10\*350)/40 = 218.75

Trend Factor for Manual Rate = 1.0000 (no trend, rate starts at the effective date)

Manual Claim Rate = Base Rate\*Trend\*Age/Sex\*Plan Design\*Region Factors

= 218.75 \* 1.000 \* 0.90 \* 0.70 \* 0.90 = 124.03

Experience Claims

Claims &lt; \$50,000 = 74,000

Starting PMPM = 74,000 / 40 / 12 = 154.17

Trend = (1.009)^12 \* (1.015)^6 = 1.2176

Experience Rate before pooling charge = 154.17 \* 1.2176 = 187.71

Pooling Charge = \$40

Experience Claim Rate = 187.71 + 40 = 227.71

Credibility

Min(40\*12/6000,1) = 8%

Blended Rate 227.71 \* 8% + 124.03 \* (1-8%) = 132.33

Gross Premium (Renewal Rate) Build (Blended Claims + Admin Expenses) / (1 – Commission – Risk Load) (132.33 + 18) / (1 - 10% - 7%) = 181.11

**Group 2**

Manual Claims

Not Needed, 100% Credible group

Experience Claims

Claims &lt; \$50,000 = 3,170,000

Starting PMPM = 3,170,000/ 1850 / 12 = 142.79

Trend = (1.009)^12 \* (1.015)^6 = 1.2176

Experience Rate before pooling charge = 142.79 \* 1.2176 = 173.86

Pooling Charge = \$40

Experience Claim Rate = 173.86 + 40 = 213.86

Credibility

Min(1850\*12/6000, 1) = 100%

Blended Rate 213.86 \* (100%) = 213.86

Gross Premium (Renewal Rate) Build (Blended Rate + Admin Expenses) / (1 – Commission – Risk Load) (213.86 + 10) / (1 - 6% - 4%) = 248.73

**Group 3**

Manual Claims

Base Claim Rate (includes pooling charge) = (125\*175+200\*350)/325 = 282.69

Trend Factor for Manual Rate = (1.015)^3 = 1.0457 (3 months of trend needed)

Manual Claim Rate = 282.69 \* 1.0457 \* 1.10 \* 0.75 \* 1.20 = 292.65

Experience Claims

Claims &lt; \$50,000 = 667,000

Starting PMPM = 667,000 / 325 / 12 = 171.03

Trend = (1.009)^12 \* (1.015)^9 = 1.2732

Experience Rate before pooling charge = 171.03\* 1.2732= 217.75

Pooling Charge = \$40 \* 1.015^3 = 41.83

Experience Claim Rate = 217.75 + 41.83 = 259.57

Credibility

Min(325\*12/6000,1) = 65%

Blended Rate 259.57 \* 65% + 292.65\* (1-65%) = 271.15

Gross Premium (Renewal Rate) Build (Blended Rate + Admin Expenses) / (1 – Commission – Risk Load) (271.15+ 12) / (1 - 7% - 5%) = 321.76

### Examiner Report

Candidate performance on part (d) was mixed. Successful candidates were able to demonstrate the concept of developing a renewal rate by calculating a manual and experience rate, blending them depending on credibility, and applying expenses and risk loads appropriately. Partial credit was given despite minor calculation errors as long as knowledge of the overall concept was demonstrated.

## Part e (2 points)

Group 2 is considering a retrospective premium refunding arrangement. You are given the following:

| Contribution to rate stabilization reserve (% of gross premium) | 3.0% |
|---|---|
| Prior rate stabilization reserve balance | \$875,000 |

Calculate what the retrospective refund as of June 30, 20X3 would have been for Group 2 under a retrospective premium refunding arrangement. Show your work.

### Explanation

| Formula Balance Item | Calculation | Value |
|---|---|---|
| Prior Formula Balance | Given | 875,000 |
| Premium | Given | 4,152,000 |
| Investment Earnings | Not Given, assume 0 | 0 |
| (Claims charged) | Claims Less than \$50k + Pooling Charge (trended back to experience period) \* Employees \* 12 months | (3,170,000 + 40\*(1.009^- 12)\*(1.015^- 6)\*1850\*12) = (3,899,328) |
| (Monthly admin fee per employee) | \$10 \* Employees \* 12 months | (222,000) |
| (Commission % of gross premium) | 6% \* Premium | (249,120) |
| (Risk load % of gross premium) | 4% \* Premium | (166,080) |
| (Contribution to rate stabilization reserve % of gross premium) 3.0% | 3%\* Premium | (124,560) |
| Refund | Sum of the above | 365,912 |

### Examiner Report

Candidate performance on part (e) was mixed. Successful candidates were able to apply the formula and calculate the retrospective refund. Partial credit was given for correct formulas.

Since experience refund formula balances can be either rolled forward or refunded, full credit was given for either approach.
