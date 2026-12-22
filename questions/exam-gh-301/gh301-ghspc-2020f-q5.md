---
id: "gh301-ghspc-2020f-q5"
exam: "Exam GH-301"
originally_exam: "Exam GHSPC"
topic: "Health Risk Adjustment"
learning_objective: "Healthcare Risk Adjustment1"
difficulty: hard
type: multi-part
year: 2020
session: Fall
wiki_link:
  - Concepts/Health+Risk+Adjustment
  - Concepts/Affordable+Care+Act
points: 6
verification:
  status: unverified
  confidence: null
  last_checked: null
  last_checked_by: null
  content_hash: sha256:5d568107f736ce7c3716c6619a47ef21c6bd06e185c55e226564ae2179e9eedf
  sources: []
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
|---|---|---|---|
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
|---|---|---|---|
| Total Premium | \$12,000,000 | 4,224,000 | 7,776,000 |
| Target Loss Ratio for Pricing | N/A | 85% | 85% |
| Claims | \$10,200,000 | \$3,590,400 | \$6,609,600 |
| ACA risk adjustment transfer amount | \$0 | (-466,667) | 466,667 |
| Net Income | | 166,933 | 1,633,067 |
| Net Income as % of Premium | | 4% | 21% |

See the accompanying Excel file for the full solution

### Examiner Report

Nearly all candidates were able to calculate total premium. Fewer candidates were able to derive the correct risk adjustment transfer amounts. Partial credit was given to candidates who were able to complete some, but not all, of the calculations or who provided formulas and an understanding of the calculation.
