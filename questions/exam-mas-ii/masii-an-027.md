---
id: "masii-an-027"
exam: "Exam MAS-II"
topic: "Limited Fluctuation Credibility"
learning_objective: "Introduction to Credibility"
difficulty: medium
type: multiple-select
bloom: analyze
wiki_link:
  - Concepts/Limited+Fluctuation+Credibility
  - Concepts/Full+Credibility+Standard
answer: "A, C, D"
points: 1
verification:
  status: unverified
  confidence: null
  last_checked: null
  last_checked_by: null
  content_hash: sha256:efc6adad094044ab7d8823f6753519deb6851d17873088ff0f1deec803d03a81
  sources: []
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-mas-ii/masii-an-027.md
---
Claim counts are Poisson, and an actuary sets a full credibility standard, in expected claims, for limited fluctuation credibility. The standard for frequency is $\left(\dfrac{z_{(1+p)/2}}{k}\right)^2$, and for pure premium it is that times $(1 + \mathrm{CV}_X^2)$, where $\mathrm{CV}_X$ is the coefficient of variation of claim size. Each change below is made on its own. Which of them **raise** the standard?

Select every option that applies.

- A) Raising the probability $p$ from 90% to 95%
- B) Widening the range $k$ from 5% to 10%
- C) A larger coefficient of variation of claim size, for a pure premium standard
- D) Setting the standard for pure premium instead of claim frequency, when claim sizes vary
- E) A larger expected number of claims per exposure

## Explanation

A stricter requirement ($p$ up, $k$ down) or a more variable quantity raises the standard. The answer is **A, C and D**.

- **A** applies: $z_{0.95} = 1.645$ becomes $z_{0.975} = 1.960$, so the frequency standard at $k = 5\%$ rises from 1,082 to 1,537 claims.
- **B** does not: a wider range is easier to meet. At $p = 90\%$ the standard falls from 1,082 to $(1.645/0.10)^2 = 271$ claims.
- **C** applies: the factor $(1 + \mathrm{CV}_X^2)$ grows.
- **D** applies: the pure premium standard is the frequency standard times $(1 + \mathrm{CV}_X^2) > 1$, since severity adds its own fluctuation.
- **E** does not: in expected claims, the Poisson standard does not depend on the claim rate. A higher rate means the standard is reached with fewer exposures, but the number of claims needed is the same.
