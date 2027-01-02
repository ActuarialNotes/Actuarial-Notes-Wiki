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
  status: verified
  confidence: high
  last_checked: 2027-01-02
  last_checked_by: agent:validate-v1
  content_hash: sha256:437b9dd32237c0f6f33c59eccae381e025bc064054bbccc9a0b97dab909673e3
  sources:
    - "Siegrist, Random, Distribution and Quantile Functions, Reliability, failure rate h = f/F^c; the exponential is characterized by a constant failure rate, sha256:50c869a04cf2c1fdbb4816de5a7a594436951d2e00cadfa069d12a10d6bd7173 — https://www.randomservices.org/random/dist/CDF.html"
    - "Siegrist, Random, The Weibull Distribution, shape 1 is the exponential, failure rate constant 1/b, sha256:d673ebeb4242d5daa56d213fd6245374f7ead872173ad01ad58e5e74ee4bc57f — https://www.randomservices.org/random/special/Weibull.html"
    - "CAS Exam MAS-I Tables, A.2.4.1 Pareto density and distribution function, PDF p.10 (f/S = α/(x + θ)), sha256:cb5674138a67f7a498b8cc90357144fd121cbcbbc7487f214557b105611a69b4 — https://www.casact.org/sites/default/files/2021-03/masi_tables.pdf"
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
