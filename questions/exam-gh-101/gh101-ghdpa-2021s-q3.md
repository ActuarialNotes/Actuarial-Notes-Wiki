---
id: "gh101-ghdpa-2021s-q3"
exam: "Exam GH-101"
originally_exam: "Exam GHDPA"
topic: "Underwriting"
learning_objective: "Underwriting and Funding"
difficulty: hard
type: multi-part
year: 2021
session: Spring
wiki_link:
  - Concepts/Underwriting
  - Concepts/Health+Risk+Adjustment
  - Concepts/Adverse+Selection
points: 9
verification:
  status: unverified
  confidence: null
  last_checked: null
  last_checked_by: null
  content_hash: sha256:511d50d0db26a417ed1b0b0a4e411c1b0e9ea14c5be54a75fa783840393ed209
  sources: []
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-gh-101/gh101-ghdpa-2021s-q3.md
---

You are an actuary for PQR Insurance and are evaluating the introduction of benefit choice at XYZ Company.

## Part a (1 point)

Describe how to measure selection and health status.

### Explanation

Traditionally, use age/gender factors

More recently, new mechanisms:

Health risk assessments - questionnaire completed by insured to answer questions regarding their health status / conditions

Risk adjusters - use a members' claim history to predict future claims costs

### Examiner Report

Candidates generally did well on this part. The most common mistake was to simply write a list without describing.

## Part b (1 point)

Describe the impact employee contributions have on selection.

### Explanation

The monthly employee contribution amount has a significant impact on employee selection Employees will pay more monthly for what they perceive to be a more valuable plan Could be better benefits, broader network, lower cost sharing

Many employers use a defined contribution model, offering employees a fixed amount towards premiums, and allowing employee to choose among several plan options

### Examiner Report

Many candidates identified one or more correct items, which received partial credit, but very few included enough detail to receive full credit.

## Part c (2 points)

You are given:

- XYZ is fully-insured by PQR.
- XYZ offers three health plans to its employees:

| Health Plan | Benefits | Monthly Premium Rate |
|---|---|---|
| A | Lean | \$500 |
| B | Moderate | \$600 |
| C | Rich | \$700 |

- PQR sets Year 1 premium rates based on the expected benefit value difference between plans.
- Year 1 premiums are not adjusted for anticipated selection.
- XYZ contributes \$400 per month to the Year 1 premium for each employee.
- Employees contribute the difference between the selected plan's premium rate and XYZ's contribution.
- XYZ's employee census:

| | Number of Employees | Relative Health Status |
|---|---|---|
| Low Risk | 75 | 50% |
| Average Risk | 100 | 100% |
| High Risk | 25 | 250% |
| Composite (Total) | 200 | 100% |

- Low risk employees choose Plan A.
- High risk employees choose Plan C.
- For Years 2-5, you are given:
  - PQR increases its rates by 10% each year.
  - XYZ maintains its per-employee contribution at \$400 per month.
  - Each year 5 employees move from Plan A to Plan B.
  - Each year 5 employees move from Plan B to Plan C.

Create a table showing the following Year 1 values for PQR for each plan and in aggregate:

- Total Monthly Premium
- Total Monthly Cost
- Cost as a Percent of Premium
- Antiselection Risk

Show your work.

### Explanation

| Health Plan | Number of Enrollees | Monthly Premium | Monthly Cost | Cost as % Premium |
|---|---|---|---|---|
| A | 75 | \$37,500 | \$18,750 | 50% |
| B | 100 | \$60,000 | \$60,000 | 100% |
| C | 25 | \$17,500 | \$43,750 | 250% |
| Total | 200 | \$115,000 | \$122,500 | 106.5% |

Aggregate anti-selection risk is 106.5% - 100% = 6.5%

Monthly premium = number of enrollees in plan \* rate for plan

Monthly cost = monthly premium for plan \* relative health status for plan

### Examiner Report

Most candidates did well on this part. The most common mistakes were not expressing aggregate antiselection as a percentage & mis-interpreting the "Monthly Cost" as the cost to XYZ, as opposed to PQR.

## Part d (3 points)

Calculate the:

(i) Total cost and total premium for years 2 through 5.

(ii) Aggregate antiselection risk.

Show your work.

### Explanation

From the SOA's solutions workbook, tab *LO3 A2*:

| Health Plan | Benefits | Contribution | EE Premims |
|---|---|---|---|
| A | Lean | \$400 | \$100 |
| B | Moderate | \$400 | \$200 |
| C | Rich | \$400 | \$300 |

<--- Making assumption that all moderate EE's pick Plan B

Part c

|  | Year 1 |  |  |  |  |  |  |  |  |  |
|---|---|---|---|---|---|---|---|---|---|---|
| Plan Rel. | Plan | # of EE's | Relative Health Status | Premiums | Contribution | EE Premims | Cost | Premium | Cost/Prem | Selection Factor |
| 71% | A | 75 | 0.5 | \$500 | \$400 | \$100 | \$18,750 | \$37,500 | 50.0% |  |
| 86% | B | 100 | 1 | \$600 | \$400 | \$200 | \$60,000 | \$60,000 | 100.0% |  |
| 100% | C | 25 | 2.5 | \$700 | \$400 | \$300 | \$43,750 | \$17,500 | 250.0% |  |
|  |  |  |  |  |  |  | \$122,500 | \$115,000 | 106.5% | 6.5% |

|  | Year 2 |  |  |  |  |  |  |  |  |  |  |  |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
|  | Plan | # of EE's | Low | Med | High | Relative Health Status | Premiums | Contribution | EE Premims | Total cost | Total Prem |  |
| 71% | A | 70 | 70 | 0 | 0 | 0.5 | \$550 | \$400 | \$150 | \$135,575 | \$127,600 | 6.2% |
| 86% | B | 100 | 5 | 95 | 0 | 0.975 | \$660 | \$400 | \$260 |  |  |  |
| 100% | C | 30 | 0 | 5 | 25 | 2.25 | \$770 | \$400 | \$370 |  |  |  |
|  |  |  | 75 | 100 | 25 | 1 |  |  |  |  |  |  |
|  | Year 3 |  |  |  |  |  |  |  |  |  |  |  |
|  | Plan | # of EE's | Low | Med | High | Relative Health Status | Premiums | Contribution | EE Premims | Total cost | Total Prem |  |
| 71% | A | 65 | 65 | 0 | 0 | 0.5 | \$605 | \$400 | \$205 | \$150,040 | \$141,570 | 6.0% |
| 86% | B | 100 | 10 | 90 | 0 | 0.95 | \$726 | \$400 | \$326 |  |  |  |
| 100% | C | 35 | 0 | 10 | 25 | 2.071428571 | \$847 | \$400 | \$447 |  |  |  |
|  |  |  | 75 | 100 | 25 | 1 |  |  |  |  |  |  |
|  | Year 4 |  |  |  |  |  |  |  |  |  |  |  |
|  | Plan | # of EE's | Low | Med | High | Relative Health Status | Premiums | Contribution | EE Premims | Total cost | Total Prem |  |
| 71% | A | 60 | 60 | 0 | 0 | 0.5 | \$666 | \$400 | \$266 | \$166,042 | \$157,058 | 5.7% |
| 86% | B | 100 | 15 | 85 | 0 | 0.925 | \$799 | \$400 | \$399 |  |  |  |
| 100% | C | 40 | 0 | 15 | 25 | 1.9375 | \$932 | \$400 | \$532 |  |  |  |
|  |  |  | 75 | 100 | 25 | 1 |  |  |  |  |  |  |
|  | Year 5 |  |  |  |  |  |  |  |  |  |  |  |
|  | Plan | # of EE's | Low | Med | High | Relative Health Status | Premiums | Contribution | EE Premims | Total cost | Total Prem |  |
| 71% | A | 55 | 55 | 0 | 0 | 0.5 | \$732 | \$400 | \$332 | \$183,745 | \$174,228 | 5.5% |
| 86% | B | 100 | 20 | 80 | 0 | 0.9 | \$878 | \$400 | \$478 |  |  |  |
| 100% | C | 45 | 0 | 20 | 25 | 1.833333333 | \$1,025 | \$400 | \$625 | Years 2-5 |  |  |
|  |  |  | 75 | 100 | 25 | 1 |  |  |  | Total cost | Total Prem |  |
|  |  |  |  |  |  |  |  |  | Part d | \$635,402 | \$600,456 |  |

Selection factor

5.8%

### Examiner Report

Candidate responses were mixed on this part. Candidates who kept their calculations organized, as opposed to trying to do all calculations in a few cells, tended to do well. Common mistakes were similar to mistakes in part (c). In addition, many candidates neglected to calculate the aggregate antiselection risk across all years, and instead just calculated the value for each year separately. For the movement between plans from year-to-year, candidates who assumed something reasonable were not penalized. The solution below is one such reasonable interpretation.

## Part e (1 point)

Describe how the antiselection spiral can be prevented.

### Explanation

To compensate for the antiselection cost, an insurer needs to anticipate the mix of subscribers choosing each respective plan option and include a selection load in the premium rate for each plan. The selection load can be spread as an even percentage load across all plans or the percentage load may vary by plan, with a greater load for the higher cost plans and lower load for the least costly plans. This tends to encourage subscribers to choose the lower cost plans and imposes a penalty on subscribers choosing the higher cost plans, but can exacerbate an antiselection spiral. Additional items to consider are limiting the spread between options (to disincent buying down) & limiting the frequency of plan changes (reducing opportunities for buying down).

### Examiner Report

A variety of correct answers earned credit for this part. Candidates who received partial credit generally did not provide enough detail or made incorrect statements.

## Part f (1 point)

Design an employee contribution strategy that reduces the antiselection spiral. Justify your response.

### Explanation

In order to reduce the antiselection spiral, I propose to vary employer contributions to premium by benefit option. In particular, I propose XYZ subsidize each plan by 70% (which is the current aggregate subsidy percentage across plans). This will reduce the spread in contributions, giving less incentive to buy down, which will slow the antiselection spiral.

### Examiner Report

A variety of correct answers earned credit for this part. Candidates who received partial credit generally did not provide enough detail or proposed a solution that did not make sense.
