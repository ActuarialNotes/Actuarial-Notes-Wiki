---
id: "f1fie-an-006"
exam: "Exam F1FIE"
topic: "Jensen's Inequality"
learning_objective: "Mathematics, statistics and stochastic calculus"
difficulty: medium
type: multiple-select
bloom: understand
wiki_link:
  - Concepts/Jensen's+Inequality
answer: "A, C"
points: 2
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-25
  last_checked_by: agent:validate-v1
  content_hash: sha256:25ee16b6e442d36dfcb00a5f3da6f1882623f1959380ab13c0e27349097abf9c
  sources:
    - "An Introduction to Financial Derivatives: Open Lecture Notes, Exercise 3.6, p.71, sha256:49d8cd318c822708f3ae8ffd88f506c808622ae531c86465b844915e0b1b2cca — https://arxiv.org/pdf/2611.01355"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-f1fie/f1fie-an-006.md
---

The price $S_T$ of a share at a future date is a positive random variable that is not constant. Its mean is $E[S_T]$, and $K$ is a fixed number.

Which of the following statements hold for every such $S_T$?

Select every option that applies.

- A) $E[1/S_T] > {}1/E[S_T]$
- B) $E[\ln S_T] > \ln E[S_T]$
- C) $E[\max(K - S_T, 0)] \ge \max(K - E[S_T], 0)$
- D) $E[S_T - K] > E[S_T] - K$
- E) $E[\sqrt{S_T}] \ge \sqrt{E[S_T]}$

## Explanation

For a convex function the expected value of the function is at least the function of the expected value. For a concave function it is at most that. The answer is **A and C**.

- **A** applies: ${}1/s$ is strictly convex for $s > 0$.
- **B** doesn't: the logarithm is concave, so the inequality runs the other way. This is why the average log return is below the log of the average growth.
- **C** applies: a put payoff is convex. The two sides are equal when $S_T$ is always on one side of $K$, so the sign has to be $\ge$.
- **D** doesn't: the payoff of a forward contract is linear, so the two sides are always equal.
- **E** doesn't: the square root is concave.

Source: Lorig, *An Introduction to Financial Derivatives* ([lecture notes](https://arxiv.org/pdf/2611.01355)), Exercise 3.6.
