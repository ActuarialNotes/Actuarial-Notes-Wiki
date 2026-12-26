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
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:7c5d6052fd0d1d4e8d19f42c08b8c872c70b7158ec64db5772bc40a812c82b78
  sources:
    - "SOA Exam GH 101 curated past questions, GHDP-A, Spring 2021, Q3, pp. 60-61, sha256:b5769683e5b51910b80dc11b23586172f7f507685e3016632522ace4fa8e576d — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-gh-101-questions.pdf"
    - "SOA Exam GH 101 curated past solutions, GHDP-A, Spring 2021, Q3, pp. 82-84, sha256:93bceb9a7eb1200c5237bcffeb38e279af049d1f48f2c31d6557cb861815edbc — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gh-101-solutions.pdf"
    - "SOA Exam GH 101 curated workbook, tabs LO3 Q2 and LO3 A2, sha256:39b273826fe54460ffbe3c3a761d942e643cea38e3a9432d3991d254edb53db0 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gh-101-excel.xlsx"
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

The monthly employee contribution amount has a significant impact on employee selection

Employees will pay more monthly for what they perceive to be a more valuable plan

Could be better benefits, broader network, lower cost sharing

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

Year 2

| Plan | # of EE's | Low | Med | High | Relative Health Status | Premiums | Contribution | EE Premims |
|---|---|---|---|---|---|---|---|---|
| A | 70 | 70 | 0 | 0 | 0.500 | \$550 | \$400 | \$150 |
| B | 100 | 5 | 95 | 0 | 0.975 | \$660 | \$400 | \$260 |
| C | 30 | 0 | 5 | 25 | 2.250 | \$770 | \$400 | \$370 |

Total cost \$135,575, total premium \$127,600, selection factor 6.2%

Year 3

| Plan | # of EE's | Low | Med | High | Relative Health Status | Premiums | Contribution | EE Premims |
|---|---|---|---|---|---|---|---|---|
| A | 65 | 65 | 0 | 0 | 0.500 | \$605 | \$400 | \$205 |
| B | 100 | 10 | 90 | 0 | 0.950 | \$726 | \$400 | \$326 |
| C | 35 | 0 | 10 | 25 | 2.071 | \$847 | \$400 | \$447 |

Total cost \$150,040, total premium \$141,570, selection factor 6.0%

Year 4

| Plan | # of EE's | Low | Med | High | Relative Health Status | Premiums | Contribution | EE Premims |
|---|---|---|---|---|---|---|---|---|
| A | 60 | 60 | 0 | 0 | 0.500 | \$666 | \$400 | \$266 |
| B | 100 | 15 | 85 | 0 | 0.925 | \$799 | \$400 | \$399 |
| C | 40 | 0 | 15 | 25 | 1.938 | \$932 | \$400 | \$532 |

Total cost \$166,042, total premium \$157,058, selection factor 5.7%

Year 5

| Plan | # of EE's | Low | Med | High | Relative Health Status | Premiums | Contribution | EE Premims |
|---|---|---|---|---|---|---|---|---|
| A | 55 | 55 | 0 | 0 | 0.500 | \$732 | \$400 | \$332 |
| B | 100 | 20 | 80 | 0 | 0.900 | \$878 | \$400 | \$478 |
| C | 45 | 0 | 20 | 25 | 1.833 | \$1,025 | \$400 | \$625 |

Total cost \$183,745, total premium \$174,228, selection factor 5.5%

Years 2-5: total cost \$635,402, total premium \$600,456. Selection factor 5.8%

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
