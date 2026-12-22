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
  status: unverified
  confidence: null
  last_checked: null
  last_checked_by: null
  content_hash: sha256:488db752d830ed667336684a79608217de5b8bd4e1e09445c0a817c8779123d2
  sources: []
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-cp-312/cp312-ilalam-2024s-q1.md
---

Your company is reviewing and updating various models used across the organization.

*Part (b) is no longer on this exam and left out.*

## Part a (2 points)

Critique the following statements regarding stochastic modeling:

(i) Stochastic models should only be used when it is explicitly required by a regulatory standard.

(ii) Real-world scenarios cannot be connected with risk-neutral scenarios due to different usage of expected cash flows and a discount rate.

(iii) For nested stochastic modeling, real-world scenarios and risk-neutral scenarios should be used for inner-loop and outer-loop, respectively.

### Explanation

(iv) When using a random number generator, a true random number generator

is more efficient than a pseudo random number generator.

(i) False

a. Stochastic models can also be used to perform tail risk analysis, calculation of diversification effects, risk adjusted strategies.

(ii) False

a. Risk-adjusted cash flows are adjusted in such a way as to ensure that the expected PV of CF's between two are consistent, Two scenarios can be connected via the use of deflators.(This part of the answer is no longer relevant.)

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

Regime Switching

The Normal distribution is still used but the model switches between two regimes, which are characterized by different sets of parameter values for both the volatility and the mean. There is a high-volatility regime and a low-volatility regime, typically with different mean values. Switching between regimes results in an ultimate blended distribution that can have longer tails and a stronger central peak.

Different Underlying Distribution

The Normal distribution is abandoned as a model of variability within each time step. A different distribution that has longer tails is used instead. There are many choices for such a distribution.

GARCH

GARCH is a discrete time model with time-varying volatility. The GARCH model incorporates stochastic volatility and volatility clustering.

### Examiner Report

(i) The candidate should describe that economic variables have fatter tails and a stronger central peak to receive full credits. Partial credits were granted to candidates to answer fatter tails or stronger central peak only.

(ii) This part is generally done well by the candidates. Most candidates provided two (different) alternative methods with descriptions to receive full credits.
