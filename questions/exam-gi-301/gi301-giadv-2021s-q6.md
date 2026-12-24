---
id: "gi301-giadv-2021s-q6"
exam: "Exam GI-301"
originally_exam: "Exam GIADV"
topic: "Risk Margin"
learning_objective: "Risk Margins for Unpaid Claims"
difficulty: medium
type: multi-part
year: 2021
session: Spring
wiki_link:
  - Concepts/Risk+Margin
  - Concepts/Internal+Systemic+Risk
points: 4
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:08a32b80c19b43210d56a25578137eccf1fb7016c046080c530de826ca1fd590
  sources:
    - "SOA Exam GI 301 curated past questions, GIADV, Spring 2021, Q6, p. 52, sha256:7521c2de8acd53b0c7ef3ef96ac84cccd96f31346cb4cd7cde1cda5d3879bb92 — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-gi-301-questions.pdf"
    - "SOA Exam GI 301 curated past solutions, GIADV, Spring 2021, Q6, p. 64, sha256:c3a06025a5ee806bf771799880a7439b32ef843931e745f01f641f58bb6eb09e — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gi-301-solutions.pdf"
    - "SOA Exam GI 301 curated Excel questions, tab S21ADVQ6, sha256:61d0ea12f82b37b6abb1d8138cc5abf8f8a80e2bffe526e58b1451fd4df7d1f6 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gi-301-excel-questions.xlsx"
    - "SOA Exam GI 301 curated Excel solutions, tab S21ADVQ6, sha256:a754ad8c7f753a1c10c842b0d6c25ac666856cd8111b19ebbf4949e085ea3106 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gi-301-excel-solutions.xlsx"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-gi-301/gi301-giadv-2021s-q6.md
---

You are calculating a risk margin for claim liabilities using the methodology set out in "A Framework for Assessing Risk Margins."

The risk margin is to be calculated at the 80% adequacy level and is to be based on the following sources of uncertainty, which are assumed to be mutually independent:

| Line of Business | Claim Liabilities | Coefficients of Variation Independent Risk | Internal Systemic Risk | External Systemic Risk |
|---|---|---|---|---|
| Motor | 8,000 | 6.0% | 5.0% | 4.5% |
| Property | 4,000 | 10.0% | 9.0% | 4.0% |
| Total | 12,000 | 5.2% | 5.0% | 3.3% |

- The correlation between lines for internal systemic risk was assessed at 25%.
- The correlation between lines for external systemic risk was assessed at 0%.
- Claims are assumed to be normally distributed.
- The z-value of the 80th percentile of the normal distribution is 0.8416.

## Part a (1 point)

Verify that the internal systemic risk coefficient of variation is 5.0% (rounded to one decimal place).

### Explanation

[($0.05^{2}$)(8 / 12$)^{2}$ + ($0.09^{2}$)(4 / 12$)^{2}$ + (2)(0.05)(0.09)(0.25)(8)(4) / ($12^{2}$)]${}^{0.5}$ = 0.05011

### Examiner Report

This question required the candidate to respond in Excel for parts (a) through (c). An example of a full credit solution for these parts is in the Excel solutions spreadsheet. The model solutions in this file for parts (a) through (c) are for explanatory purposes only.

The SOA's model solution is in [its workbook](https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gi-301-excel-solutions.xlsx), tab *S21ADVQ6*.

In the solution that follows, claim liabilities are shown in thousands.

## Part b (1 point)

Calculate the aggregate coefficient of variation for both lines combined.

### Explanation

[$0.052^{2}$ + $0.050^{2}$ + $0.033^{2}$]${}^{0.5}$ = 0.07933

## Part c (1 point)

Calculate the amount of the risk margin at the 80% adequacy level.

### Explanation

(0.07933)(12,000)(0.8416) = 801

## Part d (1 point)

An alternative to the normal distribution assumption is the lognormal distribution.

Provide one argument in favor of and one argument against assuming the lognormal distribution for claims in this situation.

### Explanation

In favor is the fact that the distribution is likely to be positively skewed and this is better represented by the lognormal distribution.

Against is the fact that at lower adequacy levels the lognormal distribution provides smaller margins and/or lognormal decreases (relative to the CoV) as the CoV increases.
