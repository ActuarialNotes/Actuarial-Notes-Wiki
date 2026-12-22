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
  status: unverified
  confidence: null
  last_checked: null
  last_checked_by: null
  content_hash: sha256:83e7fb80530bb2ad06d8b13db9beb74e25a39738e525cbdbb0bada4bc049772f
  sources: []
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
