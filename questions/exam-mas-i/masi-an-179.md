---
id: "masi-an-179"
exam: "Exam MAS-I"
topic: "Poisson Process"
learning_objective: "Probability Models (Stochastic Processes and Survival Models)"
difficulty: easy
type: fill-in
bloom: apply
wiki_link:
  - Concepts/Poisson+Process
  - Concepts/Poisson+Distribution
answer: "15|0.0498|1"
points: 1
verification:
  status: verified
  confidence: high
  last_checked: 2027-01-02
  last_checked_by: agent:validate-v1
  content_hash: sha256:6eceebcc2f9818222baafb99f159037821abc18df1ccc6f763985d613d5a191d
  sources:
    - "Daniel, Poisson processes (and mixture distributions), CAS Study Note (June 2008; MAS-I reading), Def. & Prop. 1.1 p.4 (Pr[M = 0] = e^-Λ), Facts 1.25-1.26 p.13 (mean λh; nth event time gamma with α = n, θ = 1/λ), sha256:e345451e9daae82b400aed77f2da0c96c361ed4fbdfd22456b8f711ca0d50888 — https://www.casact.org/sites/default/files/2021-03/MAS-I_Daniel_1.pdf"
    - "Siegrist, Random, ch.13 The Gamma Distribution, E(T_n) = n/r, sha256:bbea5da3e0577d07d2670905b5727657c25b044f8382e17cee3bdfdd723bbe16 — https://www.randomservices.org/random/poisson/Gamma.html"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-mas-i/masi-an-179.md
---
Claims are reported to an insurer according to a Poisson process with a rate of 3 claims a day.

The expected number of claims reported in a 5-day week is {{1}}. The probability that no claim is reported on a given day is {{2}}, to four decimal places. Starting from the beginning of a day, the expected time until the third claim is reported is {{3}} days.

## Explanation

The number of claims in a period of length $t$ is Poisson with mean $\lambda t$, and the times between claims are exponential with mean $\tfrac{1}{\lambda}$.

$$
\begin{align*}
E[N(5)] &= 3 \times 5 = \mathbf{15} \\
P(N(1) = 0) &= e^{-3} = \mathbf{0.0498} \\
E[T_3] &= 3 \times \tfrac{1}{3} = \mathbf{1} \text{ day}
\end{align*}
$$

The third arrival time is the sum of three exponential waiting times, each with mean $\tfrac{1}{3}$ day.

**Common wrong entries**

- **0.9502** for the second blank is the probability of at least one claim, not of none.
- **9** for the third blank multiplies the rate by 3 claims instead of dividing: the mean wait is $\tfrac{1}{\lambda}$ per claim, not $\lambda$.
