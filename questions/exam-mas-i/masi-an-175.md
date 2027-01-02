---
id: "masi-an-175"
exam: "Exam MAS-I"
topic: "Sufficient Statistic"
learning_objective: "Statistics"
difficulty: medium
type: multiple-select
bloom: apply
wiki_link:
  - Concepts/Sufficient+Statistic
  - Concepts/Poisson+Distribution
answer: "A, B, D"
points: 1
verification:
  status: verified
  confidence: high
  last_checked: 2027-01-02
  last_checked_by: agent:validate-v1
  content_hash: sha256:89c08626122843d319904339b45d6f0ca231e7364e77d9f3aece8e392050677b
  sources:
    - "Siegrist, Random, Sufficient, Complete and Ancillary Statistics, Fisher-Neyman factorization; Y = ΣX_i sufficient for a Poisson mean; the sample mean is equivalent to Y and sufficient; the entire data variable is trivially sufficient, sha256:4d7402f2a960ea2b4232e57e4ee5992ac29801b9269f300f17f8e83074d5a0e4 — https://www.randomservices.org/random/point/Sufficient.html"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-mas-i/masi-an-175.md
---
Claim counts $X_1, \ldots, X_n$ for $n \geq 2$ policies are independent and Poisson with an unknown mean $\lambda$. Which of the following statistics are sufficient for $\lambda$?

Select every option that applies.

- A) $\sum_{i=1}^n X_i$
- B) $\bar{X}$
- C) $X_1$
- D) The whole sample $(X_1, \ldots, X_n)$
- E) $\max(X_1, \ldots, X_n)$

## Explanation

The joint pmf factors as

$$
f(x_1, \ldots, x_n; \lambda) = \underbrace{e^{-n\lambda}\lambda^{\sum x_i}}_{g\left(\sum x_i,\, \lambda\right)} \cdot \underbrace{\prod_{i=1}^n \frac{1}{x_i!}}_{h(x_1, \ldots, x_n)}
$$

so $\sum X_i$ is sufficient by the factorization theorem, and so is any one-to-one function of it. The answer is **A, B and D**.

- **A** applies: it is the $T$ in the factorization.
- **B** applies: $\bar{X} = \sum X_i / n$ is a one-to-one function of $\sum X_i$ for a known $n$, so it carries the same information.
- **C** does not: it ignores the other $n - 1$ counts, and the conditional distribution of the sample given $X_1$ still depends on $\lambda$.
- **D** applies: the whole sample is always sufficient, trivially, since conditioning on it leaves nothing random. Sufficiency is about losing no information, not about reducing the data.
- **E** does not: two samples with the same maximum can have different totals and so different likelihoods for $\lambda$. The maximum is the sufficient statistic for a uniform on $(0, \theta)$, not for a Poisson.
