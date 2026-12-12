---
id: "masi-an-173"
exam: "Exam MAS-I"
topic: "Poisson Process"
learning_objective: "Probability Models (Stochastic Processes and Survival Models)"
difficulty: easy
type: multiple-select
bloom: understand
wiki_link:
  - Concepts/Poisson+Process
  - Concepts/Exponential+Distribution
answer: "A, C, D"
points: 1
verification:
  status: unverified
  confidence: null
  last_checked: null
  last_checked_by: null
  content_hash: sha256:bd74ed488f0de350d323d3005257cb99c854d087a7ad4917c425ffa4d93e289f
  sources: []
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-mas-i/masi-an-173.md
---
Claims arrive at an insurer according to a homogeneous Poisson process $\{N(t)\}$ with rate $\lambda$ per day. Which of the following statements are true?

Select every option that applies.

- A) The numbers of claims in two non-overlapping periods are independent
- B) The times between claims are exponential with mean $\lambda$ days
- C) The number of claims between day $s$ and day $s + t$ is Poisson with mean $\lambda t$
- D) Given that $n$ claims arrived by day $t$, their arrival times are distributed as $n$ ordered uniform values on $(0, t)$
- E) The variance of $N(t)$ is $\lambda^2 t$

## Explanation

A homogeneous Poisson process has independent increments, and each increment over a period of length $t$ is Poisson with mean $\lambda t$, wherever the period starts. Its interarrival times are exponential with rate $\lambda$, and given $N(t) = n$ the arrival times are the order statistics of $n$ independent uniforms on $(0, t)$. The answer is **A, C and D**.

- **A** applies: independent increments are part of the definition.
- **B** does not: the interarrival times have rate $\lambda$, so their mean is $\tfrac{1}{\lambda}$ days, not $\lambda$.
- **C** applies: the increment's distribution depends only on the length $t$ (stationary increments).
- **D** applies: this is the conditional distribution of the arrival times.
- **E** does not: a Poisson count has variance equal to its mean, so $\operatorname{Var}[N(t)] = \lambda t$.
