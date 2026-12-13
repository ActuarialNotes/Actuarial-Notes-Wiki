---
id: "masi-an-174"
exam: "Exam MAS-I"
topic: "Hazard Rate"
learning_objective: "Probability Models (Stochastic Processes and Survival Models)"
difficulty: medium
type: multiple-select
bloom: analyze
wiki_link:
  - Concepts/Hazard+Rate
  - Concepts/Exponential+Distribution
  - Concepts/Weibull+Distribution
answer: "A, B, D"
points: 1
verification:
  status: unverified
  confidence: null
  last_checked: null
  last_checked_by: null
  content_hash: sha256:437b9dd32237c0f6f33c59eccae381e025bc064054bbccc9a0b97dab909673e3
  sources: []
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-mas-i/masi-an-174.md
---
Each of the following describes the distribution of a policyholder's future lifetime $T$. For which of them is the hazard rate $h(t)$ the same at every age $t > 0$?

Select every option that applies.

- A) $T$ is exponential with mean 40
- B) $T$ is Weibull with shape parameter $\tau = 1$
- C) The survival function is $S(t) = e^{-0.001t^2}$
- D) $P(T > t + s \mid T > t) = P(T > s)$ for every $s, t > 0$
- E) $T$ is Pareto with $\alpha = 3$ and $\theta = 100$

## Explanation

The hazard rate is $h(t) = -\dfrac{d}{dt}\ln S(t)$, so it is constant exactly when $S(t) = e^{-ct}$, the exponential distribution. The answer is **A, B and D**.

- **A** applies: $S(t) = e^{-t/40}$ gives $h(t) = 1/40$.
- **B** applies: a Weibull with $\tau = 1$ has $S(t) = e^{-t/\theta}$, the exponential. A shape other than 1 gives a hazard that rises or falls with age.
- **C** does not: $-\ln S(t) = 0.001t^2$, so $h(t) = 0.002t$, which increases with age.
- **D** applies: this is the memoryless property, which only the exponential has among continuous lifetimes.
- **E** does not: the Pareto has $S(t) = \left(\dfrac{100}{100 + t}\right)^3$ and $h(t) = \dfrac{3}{100 + t}$, which decreases with age.
