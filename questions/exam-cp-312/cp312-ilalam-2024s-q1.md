---
id: "cp312-ilalam-2024s-q1"
exam: "Exam CP-312"
originally_exam: "Exam ILALAM"
topic: "Economic Scenario Generator"
learning_objective: "Other types of Models for Financial Business"
difficulty: medium
type: multi-part
year: 2024
session: Spring
wiki_link:
  - Concepts/Economic+Scenario+Generator
  - Concepts/Nested+Stochastic+Model
  - Concepts/Market+Risk
points: 5
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:9192b4552b23879e31d28cfc6154aaa41217a3b246b667a3e6e290f2f838adb4
  sources:
    - "SOA, CP 312 curated past exam questions, PDF pp. 41–42, sha256:5af15c0e1198fa330fe314bc5c669e54b30dce5aeed74e2e8e138beb7ff139dc — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-cp-312-questions.pdf"
    - "SOA, CP 312 curated past exam solutions, PDF pp. 68–73, sha256:dd6974f1322d3433c20d48deaae9d8aaa57ff926c2c6b727ee7aba707db9fa7c — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-cp-312-solutions.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-cp-312/cp312-ilalam-2024s-q1.md
---

Your company is reviewing and updating various models used across the organization.

*Part (b) and statement (iv) of part (a) are no longer on this exam and left out.*

## Part a (2 points)

Critique the following statements regarding stochastic modeling:

(i) Stochastic models should only be used when it is explicitly required by a regulatory standard.

(ii) Real-world scenarios cannot be connected with risk-neutral scenarios due to different usage of expected cash flows and a discount rate.

(iii) For nested stochastic modeling, real-world scenarios and risk-neutral scenarios should be used for inner-loop and outer-loop, respectively.

### Explanation

(i) False

a. Stochastic models can also be used to perform tail risk analysis, calculation of diversification effects, risk adjusted strategies.

(ii) False

a. Risk-adjusted cash flows are adjusted in such a way as to ensure that the expected PV of CF's between two are consistent.

(iii) False

a. The fund returns and interest rates driving the fixed and variable account balances of the policy should be generated with real-world outer scenario. The fair-market value of liabilities under market-consistent risk-neutral inner paths must be determined at selected periods.

### Examiner Report

The question was generally answered well by the candidates. Both correct statement and supporting points are required to receive full credits.

Full credits are given for candidates providing reasonable support for their answers.

## Part c (3 points)

Your company uses a normal distribution with constant volatility to project equity returns.

(i) (1 point) Describe a drawback of using the normal distribution with constant volatility to project returns.

(ii) (2 points) Recommend two possible alternatives to using constant volatility. Justify your answer.

### Explanation

(i) The actual variability of most economic variables is better characterized by a distribution with both fatter tails and a stronger central peak than the Normal bell-shaped curve.

(ii) Stochastic Volatility

The Normal distribution is still used, but the volatility parameter is made to follow its own mean-reverting stochastic process over time. When the volatility is lower than average in the scenario, values clump toward the center of the distribution. When the volatility is higher than average, relatively more tail values are generated. Overall, the ultimate distribution has longer tails and a stronger central peak.

Different Underlying Distribution

The Normal distribution is abandoned as a model of variability within each time step. A different distribution that has longer tails is used instead. There are many choices for such a distribution.

GARCH

GARCH is a discrete time model with time-varying volatility. The GARCH model incorporates stochastic volatility and volatility clustering.

### Examiner Report

(i) The candidate should describe that economic variables have fatter tails and a stronger central peak to receive full credits. Partial credits were granted to candidates to answer fatter tails or stronger central peak only.

(ii) This part is generally done well by the candidates. Most candidates provided two (different) alternative methods with descriptions to receive full credits.
