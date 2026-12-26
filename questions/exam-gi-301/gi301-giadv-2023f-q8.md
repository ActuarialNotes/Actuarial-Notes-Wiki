---
id: "gi301-giadv-2023f-q8"
exam: "Exam GI-301"
originally_exam: "Exam GIADV"
topic: "Risk Margin"
learning_objective: "Risk Margins for Unpaid Claims"
difficulty: medium
type: multi-part
year: 2023
session: Fall
wiki_link:
  - Concepts/Risk+Margin
  - Concepts/Internal+Systemic+Risk
points: 4
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:9a213a95d33d019a7a25bc6c1635e1e348b8183aaedabf4994d961474a550012
  sources:
    - "SOA Exam GI 301 curated past questions, GIADV, Fall 2023, Q8, pp. 60-61, sha256:7521c2de8acd53b0c7ef3ef96ac84cccd96f31346cb4cd7cde1cda5d3879bb92 — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-gi-301-questions.pdf"
    - "SOA Exam GI 301 curated past solutions, GIADV, Fall 2023, Q8, pp. 73-74, sha256:c3a06025a5ee806bf771799880a7439b32ef843931e745f01f641f58bb6eb09e — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gi-301-solutions.pdf"
    - "SOA Exam GI 301 curated Excel questions, tab F23ADVQ8, sha256:61d0ea12f82b37b6abb1d8138cc5abf8f8a80e2bffe526e58b1451fd4df7d1f6 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gi-301-excel-questions.xlsx"
    - "SOA Exam GI 301 curated Excel solutions, tab F23ADVQ8, sha256:a754ad8c7f753a1c10c842b0d6c25ac666856cd8111b19ebbf4949e085ea3106 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gi-301-excel-solutions.xlsx"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-gi-301/gi301-giadv-2023f-q8.md
---

"A Framework for Assessing Risk Margins," by Marshall et al. (Marshall), described various methods for assessing correlation effects with respect to risk margins.

The SOA's workbook for this question is [here](https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gi-301-excel-questions.xlsx), tab *F23ADVQ8*.

## Part a (1 point)

Identify two reasons that quantitative methods should not be used to assess these correlation effects.

### Explanation

- It's difficult to separate the past correlation effects between independent risk and systemic risk.
- Correlations associated with external systemic risk sources may differ materially from correlations associated with past episodes of systemic risk.

### Examiner Report

This question required the candidate to respond in Excel. An example of a full credit solution is in the Excel solutions spreadsheet. The solution in this file is for explanatory purposes only.

The SOA's model solution is in [its workbook](https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gi-301-excel-solutions.xlsx), tab *F23ADVQ8*.

There are more than two reasons. The model solution is an example of a full credit solution.

## Part b (2.5 points)

You are calculating a risk margin for claim liabilities in a long-tailed line of business. You are using Marshall's balanced scorecard approach to measure the internal systemic risk coefficient of variation (CoV).

Your balanced scorecard approach has the following features:

- Each of the three main sources of internal systemic risk has only two risk indicators.
- Risk indicators are given equal weight within each source of internal systemic risk.
- You assign a score of 1 or 5 to each risk indicator. A score of 1 represents poor practice, while a score of 5 represents good practice.

You are given the following information for this line of business:

- Actuaries meet regularly with the relevant managers to discuss business and claim process changes.
- Two different models were used to estimate the claim liabilities. The first model has 8 predictors and produces a result of 12 million. The second model has 6 predictors and produces a result of 23 million.
- Claim level data is available to analyze key predictors.
- The claims data used for modeling was reconciled to the general ledger. There were no material differences.

Complete the following internal systemic risk balanced scorecard:

**Complete in the Excel spreadsheet.**

| Risk Source | Risk Indicator | Score (1 or 5) | Reason for receiving the score | Weight |
|---|---|---|---|---|
| Parameter selection error | Ability to identify and use best predictors | 5 | | 30% |
| | Best predictors are stable over time | 1 | | |
| Specification error | | | | 40% |
| Data error | | | | 30% |

### Explanation

| Risk Source | Risk Indicator | Score (1 or 5) | Reason for receiving the score | Weight |
|---|---|---|---|---|
| Parameter selection error | Ability to identify and use best predictors | 5 | | 30% |
| | Best predictors are stable over time | 1 | | |
| Specification error | Range of results produced by models | 1 | Large variance between the two model results suggests great uncertainty in our ability to model. More modeling approaches may need to be considered. | 40% |
| | Ability to model using more granular data | 5 | Claim level data is available and can help better understand key predictors. | |
| Data error | Timeliness, consistency and reliability of information from business | 5 | Regular communication between actuaries and the portfolio managers can ensure timeliness and reliability of information. | 30% |
| | Data subject to appropriate reconciliation | 5 | The data is reconciled against another source with differences well understood. | |

### Examiner Report

There are many ways to complete this table and have it represent a proper solution that earns full credit, The model solution is an example of a full credit solution.

## Part c (0.5 points)

You are provided with the following CoV scale:

![Table, as the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/gi301-giadv-2023f-q8-1.png)

Select the internal systemic risk CoV using the completed internal systemic risk balanced scorecard from part (b).

### Explanation

First calculate the weighted average score using part (b):

5×(0.3/2) + 1×(0.3/2) + 1×(0.4/2) + 5×(0.4/2) + 5×(0.3/2) + 5×(0.3/2) = 3.6

Looking up the weighted average score of 3.6 in the CoV scale table gives an Internal Systemic Risk CoV of 6.5%.
