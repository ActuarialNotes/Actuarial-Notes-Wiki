---
id: "capstone-an-130"
exam: "Exam ACIA-CAPSTONE"
topic: "Creating New Distributions"
learning_objective: "A4. Actuarial mathematics"
difficulty: medium
type: multiple-choice
bloom: analyze
wiki_link:
  - Concepts/Creating+New+Distributions
answer: "B"
points: 2
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-25
  last_checked_by: agent:validate-v1
  content_hash: sha256:ceec1cd5e0562973ddcf8deaf4d2cfc8b91c2f6f1b4801fb3e3ff5219dc3aeae
  sources:
    - "Actuarial Community, Loss Data Analytics, section 3.3, sha256:263021bf543b04b2881284b38b7dcbd0586b78daec371b88a1eefcd362dff732 — https://openacttexts.github.io/Loss-Data-Analytics/ChapSeverity.html"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-acia-capstone/capstone-an-130.md
---

$X$ has an exponential distribution with mean 1. Let ${}Y = 500X^{2}$.

Which statement about $Y$ is correct?

- A) ${}P(Y > 2{,}000) = 0.018$, and $Y$ is an exponential distribution with mean 500
- B) ${}P(Y > 2{,}000) = 0.135$, and $Y$ has a heavier tail than $X$
- C) ${}P(Y > 2{,}000) = 0.135$, and $Y$ has a lighter tail than $X$
- D) ${}P(Y > 2{,}000) = 0.018$, and $Y$ is an inverse exponential distribution
- E) ${}P(Y > 2{,}000) = 0.865$, and $Y$ has a heavier tail than $X$

## Explanation

$$
P(Y > y) = P\!\left(X > \sqrt{y/500}\right) = e^{-(y/500)^{1/2}}
$$

At ${}y = 2{,}000$ this is ${}e^{-2} = 0.135$. The distribution is Weibull with shape parameter ${}\tau = 1/2$. Squaring stretches large values more than small ones, so the tail is heavier than the exponential's. The answer is **B**.

**Why not the others**

- **A** forgets to undo the square: ${}e^{-4} = 0.018$. A power of an exponential isn't exponential unless the power is 1.
- **C** has the right probability. A shape parameter below 1 makes the tail heavier, not lighter.
- **D** An inverse exponential comes from a power of ${}-1$.
- **E** is ${}P(Y \le 2{,}000)$.

Source: Actuarial Community, [*Loss Data Analytics*](https://openacttexts.github.io/Loss-Data-Analytics/ChapSeverity.html), section 3.3, on creating new distributions.
