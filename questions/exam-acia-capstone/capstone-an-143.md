---
id: "capstone-an-143"
exam: "Exam ACIA-CAPSTONE"
topic: "Rating Factors"
learning_objective: "A4. Actuarial mathematics"
difficulty: medium
type: multiple-select
bloom: analyze
wiki_link:
  - Concepts/Rating+Factors
answer: "B, C"
points: 1
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-25
  last_checked_by: agent:validate-v1
  content_hash: sha256:9eab3db14f251c6ee0bf83da015738b8f5dfd4ba08bbde0875d5ac93938d863b
  sources:
    - "Actuarial Community, Loss Data Analytics, section 8.3, sha256:ee2d79d134ff0822a15b12237aeab0552fb33d4d3392ca2478de76ae3e4b8799 — https://openacttexts.github.io/Loss-Data-Analytics/ChapRiskClass.html"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-acia-capstone/capstone-an-143.md
---

An insurer's multiplicative rating plan has a base rate and factors for driver age and vehicle type. The base levels are adult driver and sedan. The insurer now makes sports car the base level for vehicle type. It wants every customer's premium to stay the same.

Which of the following must it do?

Select every option that applies.

- A) Divide every driver age factor by the old sports car factor
- B) Multiply the base rate by the old sports car factor
- C) Divide every vehicle type factor by the old sports car factor
- D) Set the sedan factor to 1.00
- E) Make sports car the level with the most policies

## Explanation

The answer is **B and C**.

- **A** doesn't apply. The driver age factors are relative to the adult driver, whose level hasn't changed.
- **B** applies. The base rate is now the rate of an adult driver with a sports car.
- **C** applies. Each factor is now relative to the sports car, whose own factor becomes 1.00. The new division cancels the change to the base rate.
- **D** doesn't apply. The sedan factor becomes one over the old sports car factor.
- **E** doesn't apply. A large base level helps when factors are estimated, but it isn't needed to keep premiums the same.

For example, with a base rate of \$1,000 and a sports car factor of 1.60, an adult's sedan costs \$1,000 before the change. After it, the base rate is \$1,600 and the sedan factor is 0.625, which gives \$1,000 again.

Source: Actuarial Community, [*Loss Data Analytics*](https://openacttexts.github.io/Loss-Data-Analytics/ChapRiskClass.html), section 8.3, on rating factors and base levels.
