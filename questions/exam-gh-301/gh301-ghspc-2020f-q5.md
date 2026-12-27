---
id: "gh301-ghspc-2020f-q5"
exam: "Exam GH-301"
originally_exam: "Exam GHSPC"
topic: "Health Risk Adjustment"
learning_objective: "Healthcare Risk Adjustment"
difficulty: hard
type: multi-part
year: 2020
session: Fall
wiki_link:
  - Concepts/Health+Risk+Adjustment
  - Concepts/Affordable+Care+Act
points: 6
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:b7fc45af676edc9dce33e9f6413427c51a2eb7826c9f88663d22b6aca1893ec0
  sources:
    - "SOA GH 301 Curated Past Exam Questions, pp. 83-84, sha256:61ea7f8d58290f2f280dbd96ab1e0d09425142593615e51b37aa6158fd6d54fc — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-gh-301-questions.pdf"
    - "SOA GH 301 Curated Past Exam Solutions, pp. 132-135, sha256:f8ed5ce5ff882414ca8abd0e350cf3509853d6a6dc9bea62818699d10e9d5ef1 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gh-301-solutions.pdf"
    - "SOA GH 301 curated questions workbook, tabs LO3 Q2 and A2, sha256:55c73e42b342bbceb1f124e2d76bf657dd4a7129d30f169f037e0ee8b1cbcf3f — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gh-301-excel.xlsx"
    - "SOA GH 301 Syllabus, Nov 2026/Mar 2027/Jul 2027, learning outcomes, sha256:2b82384993b1cb676fe74d312b7fcf5fd309d063ae2bd1366085014fe87dcdbd — https://www.soa.org/globalassets/assets/files/edu/2026/gh-301/2026-2027-gh-301-syllabus.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-gh-301/gh301-ghspc-2020f-q5.md
---

## Part a (2 points)

Describe issues with the Massachusetts risk adjustment and National risk adjustment processes.

### Explanation

Issues that impacted the Massachusetts risk adjustment process and the National risk adjustment process include:

- Risk adjustment applies to the gross premium, and thus transfers part of the expense margin in addition to excess claims
- Bias against zero-condition members – members may not have any conditions mapped due to being new to a health plan or having a condition that is not part of the HCC mapping, but may still incur claims significant claims
- Bias against limited network or lower cost plans – these tend to be lower cost, allowing a plan to charge lower premiums (compared to the statewide average), as well as being less attractive to members with health conditions that require frequent provider visits (these members are more likely drive higher risk scores, which is beneficial to the plan in terms of risk transfer calculations).
- Risk adjustment operates at the state, rather than the regional level – wide variations in networks, costs, and utilization can exist within a state. This is similar to the effect of low-cost network.
- Partial year enrollment – new entrants who enter partway through the year have fewer months to accumulate diagnoses that map to HCCs but may still experience acute episodes of expenses over a short time.
- Lack of historical data – ACA uses a concurrent model with only one year of claims data. Even members with chronic conditions may fail to have claims for those conditions in successive years, which will reduce the member's risk score.

Other issues that could have been described:

- Only a fraction of members trigger conditions
- Prospective vs. concurrent models
- Market-share

### Examiner Report

This question was meant to test candidate's understanding of Risk Adjustment and its application. Further commentary is provided for each section below.

In order to receive full credit for this portion of the question, candidates needed to provide a meaningful description of the issues, rather than just listing them.

## Part b (4 points)

You are an actuary for Blue Note Insurance. There is only one other insurer in the state's small group ACA market, Yellow Bird Insurance.

You are given the following information:

| | State | Blue Note | Yellow Bird |
|---|---|---|---|
| Actuarial value (AV) | 0.7 | 0.7 | 0.7 |
| Allowable Rating Factor (ARF) | 1.952 | 1.952 | 1.952 |
| Member Months | 24,000 | 9,600 | 14,400 |
| Risk x Induced Demand x Geographic | 1.0368 | 0.936 | 1.104 |
| Average Premium PMPM | \$500 | \$440 | \$540 |
| Total Premium | \$12,000,000 | A | B |
| Target Loss Ratio for Pricing | N/A | 85% | 85% |
| Claims | \$10,200,000 | \$3,590,400 | \$6,609,600 |
| ACA risk adjustment transfer amount | C | D | E |
| Net Income | | F | G |
| Net Income as % of Premium | | H | I |

Calculate the values for A through I in the table above. Show your work.

### Explanation

| | State | Blue Note | Yellow Bird |
|---|---|---|---|
| Actuarial value (AV) | 0.7 | 0.7 | 0.7 |
| Allowable Rating Factor (ARF) | 1.952 | 1.952 | 1.952 |
| Member Months | 24,000 | 9,600 | 14,400 |
| Risk x Induced Demand x Geographic | 1.0368 | 0.936 | 1.104 |
| Average Premium PMPM | \$500 | \$440 | \$540 |
| Total Premium | \$12,000,000 | 4,224,000 | 7,776,000 |
| Target Loss Ratio for Pricing | N/A | 85% | 85% |
| Claims | \$10,200,000 | \$3,590,400 | \$6,609,600 |
| ACA risk adjustment transfer amount | \$0 | -466,667 | 466,667 |
| Net Income | | 166,933 | 1,633,067 |
| Net Income as % of Premium | | 4% | 21% |

See the accompanying Excel file for the full solution:

| | State | Blue Note | Yellow Bird |
|---|---|---|---|
| With risk: PLRS x IDF x GCF | 1.0368 | 0.936 | 1.104 |
| Without risk: AV x ARF x IDF x GCF | 1.3664 | 1.3664 | 1.3664 |
| Transfer PMPM | | -48.61 | 32.41 |
| Total premium | 12,000,000 | 4,224,000 | 7,776,000 |
| Total claims | 10,200,000 | 3,590,400 | 6,609,600 |
| Gain/loss | 1,800,000 | 633,600 | 1,166,400 |
| Transfers | 0 | -466,667 | 466,667 |
| Net income | 1,800,000 | 166,933 | 1,633,067 |
| % of premium | 15.0% | 4.0% | 21.0% |

The induced demand factor (IDF) and geographic cost factor (GCF) are assumed to be 1.0.

### Examiner Report

Nearly all candidates were able to calculate total premium. Fewer candidates were able to derive the correct risk adjustment transfer amounts. Partial credit was given to candidates who were able to complete some, but not all, of the calculations or who provided formulas and an understanding of the calculation.
