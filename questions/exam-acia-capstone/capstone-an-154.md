---
id: "capstone-an-154"
exam: "Exam ACIA-CAPSTONE"
topic: "Stochastic Reserving"
learning_objective: "A4. Actuarial mathematics"
difficulty: medium
type: multiple-select
bloom: understand
wiki_link:
  - Concepts/Stochastic+Reserving
answer: "A, C, E"
points: 2
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-25
  last_checked_by: agent:validate-chk-cap-c2b
  content_hash: sha256:0a5531ac0d8f1a76892956faa7beb73b3dfa6cd94b4a7b6b56be4ff9ccba8af5
  sources:
    - "Loss Data Analytics, chapter 11, Loss Reserves, sha256:040c5904f5d17dccd17772da19b8d45cf2a23fbec75661549d5168e6e611e939 — https://openacttexts.github.io/Loss-Data-Analytics/ChapLossReserves.html"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-acia-capstone/capstone-an-154.md
---

Mack's distribution-free chain-ladder model and the over-dispersed Poisson model are two statistical models for a claims triangle. Which of the following statements are correct?

Select every option that applies.

- A) Mack's model specifies the mean and variance of the next cumulative amount, but not its distribution
- B) The over-dispersed Poisson model sets the variance of each incremental amount equal to its mean
- C) Mack's model gives the same reserve estimates as the volume-weighted chain-ladder method
- D) In both models, the process variance falls to zero once the parameters are known exactly
- E) A bootstrap of the over-dispersed Poisson model gives a distribution of the reserve, not only a standard error

## Explanation

The answer is **A, C and E**.

- **A** applies: the model states two moments, which is why it is called distribution-free.
- **B** doesn't: the variance is $\phi$ times the mean. It equals the mean only if ${}\phi = 1$, which is the ordinary Poisson model.
- **C** applies: Mack chose the assumptions so that the estimated development factors are the chain-ladder factors.
- **D** doesn't: exact parameters remove the estimation variance. The process variance is the randomness of future claims, and it stays.
- **E** applies: each simulated triangle gives a reserve, and together they form a distribution from which percentiles can be read.

Source: Actuarial Community, [*Loss Data Analytics*](https://openacttexts.github.io/Loss-Data-Analytics/ChapLossReserves.html), sections 11.3.2 and 11.4, on the two models and the bootstrap.
