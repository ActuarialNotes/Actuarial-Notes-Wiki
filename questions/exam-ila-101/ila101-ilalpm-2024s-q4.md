---
id: "ila101-ilalpm-2024s-q4"
exam: "Exam ILA-101"
originally_exam: "Exam ILALPM"
topic: "Experience Study"
learning_objective: "Assumption Development and Experience Studies"
difficulty: medium
type: multi-part
year: 2024
session: Spring
wiki_link:
  - Concepts/Experience+Study
  - Concepts/Mortality
  - Concepts/Underwriting
points: 7
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:367acf1cfdeeb2071921517c46a70f4b1f31d92fa2ae9a496f122f97d753fb6c
  sources:
    - "ILA101 Questions, Spring 2024 LPM Question 4, p.141-142, sha256:a4cbb482ac8977402fee93e814bf956be9ae1fff399f2c84907eceae761c9f1b — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-ila-101-questions.pdf"
    - "ILA101 Solutions, Spring 2024 LPM Question 4, p.260-264, sha256:c4d45189e71a1478fc7b9872e9aba111f3ddec65abd5d5389aacaf9081ea0081 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-ila-101-solutions.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-ila-101/ila101-ilalpm-2024s-q4.md
---

## Part a (2 points)

DEF Life sells income payout annuities and term life insurance. DEF Life would like to leverage the mortality experience from their immediate annuity business to price structured settlements.

Evaluate this approach.

### Explanation

Immediate annuities often attract buyers who are healthier than average and at risk of outliving their savings:

As with life insurance products, larger amounts are often associated with lower mortality. In the case of immediate annuities, the best amount to study is the monthly income amount.

Immediate annuity studies are needed to help quantify historical mortality improvement. This can be difficult because so many variables need to stay constant to develop accurate comparisons. For example, how immediate annuities are sold or bought and what competing options are available can vary over time and consequently affect the expected mortality of new buyers.

Structured settlements often arise from injury lawsuits. Their terms are sometimes decreed by a court of law but are more often the result of negotiated settlements.

Typically, the structure of the payments is not a single monthly amount payable for life. Instead, there may be one or more lump sums and some payments that increase over time, with a goal of providing for the injured person or, in some cases, the surviving dependents of the plaintiff.

Mortality levels for structured settlements would normally be higher than those for immediate annuities. The most severely injured payees would be expected to live shorter lives and may thus qualify for substandard underwriting, which would provide greater annuity benefits

When studying mortality by the amount of a structured settlement, reserves are not a perfect choice for the amount but are often a better choice than a monthly income amount that varies. The premium paid to purchase the structured settlement might be a better choice of amount, but most companies don't store the premium in their administration system.

### Examiner Report

This question tested the candidates' knowledge of how experience studies are used for evaluating past experience and for setting assumptions. It also tests the candidates' knowledge about how an accelerated underwriting (AUW) program helps to achieve mortality at a level closer to a fully underwritten process compared to nonmedical underwriting. Most candidates did well on part a). Candidates did not perform as well on part b).

For part a), candidates were expected to comment on the source of business differences between immediate annuities and structured settlements – age and significant impairment of structured settlement lives would be required for full credit. Most candidates did well on this part. This included stating the approach was not appropriate and providing justification including younger age of structured settlement demographics or injury/impairment creating higher mortality risk relative to demographics purchasing an immediate annuity. The candidates were expected to mention specifically higher mortality from structured settlements instead of simply different mortality compared to immediate annuities.

## Part b (5 points)

Explain how each of the following components of an accelerated underwriting (AUW) program helps to achieve mortality at a level closer to a fully underwritten process versus nonmedical underwriting:

- Smoker propensity model
- Risk score model
- Prescription (Rx) data
- Medical records
- Triage rules

### Explanation

Smoker propensity models – these lower the cost of misclassifying smokers, whose mortality is frequently 3 times as high as nonsmokers. Without such a model, non-medical underwriting is prone to greater misclassification with the loss of ability to detect cotinine in urine or blood.

Risk score model – risk scores are frequently used to classify risk in much the same way an underwriter would. A better risk scoring model will result in more distinct relative A/E ratios, while a poor model will fail to adequately distinguish relative risk.

Prescription / Rx data – Rx data is frequently an input into a risk scoring model that helps identify potential impairments requiring drugs to treat that could explain or predict higher mortality associated with that impairment.

Medical records / Dx data – Dx data, similarly to Rx data, may be used by a rules engine or as an input into a risk scoring model to predict relative mortality in relation to health insurance claims and other data embedded in medical records.

Triage rules – these rules help determine the optimal amount of screening for a given applicant. It can fast track good risks, but arguably more importantly, has criteria determining which applicants must be referred to an underwriter for a more traditional underwriting experience. For applicants whose predicted mortality is more uncertain or more likely to be higher than can be tolerated, this helps reduce mortality slippage in an AUW program.

### Examiner Report

For part b), candidates were expected to explain how each component helps to achieve mortality at a level closer to a fully underwritten process.

Candidates had mixed performance on this question, but most had a fundamental understanding of these AUW components. Points were most frequently missed by not adequately explaining how these AUW components can help get mortality closer to that of fully underwritten business. This includes not only stating that smoker propensity model identifies smoking status, but also an accurate model should lower the cost of misclassifying smokers as non-smokers as smoking status is highly correlated with mortality. In terms of triaging rules, to receive full credits, candidates were expected to expand on the desire to reduce mortality slippage to get AUW mortality closer to FUW.
