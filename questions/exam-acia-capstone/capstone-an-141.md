---
id: "capstone-an-141"
exam: "Exam ACIA-CAPSTONE"
topic: "Rating Factors"
learning_objective: "A4. Actuarial mathematics"
difficulty: easy
type: multiple-choice
bloom: apply
wiki_link:
  - Concepts/Rating+Factors
answer: "D"
points: 1
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-25
  last_checked_by: agent:validate-v1
  content_hash: sha256:5ae32dc5cc61592e69ed381642f4b693cc1fe420415028e8278b1f76d8fcde61
  sources:
    - "Actuarial Community, Loss Data Analytics, section 8.3 and the supplement on rating factors, sha256:ee2d79d134ff0822a15b12237aeab0552fb33d4d3392ca2478de76ae3e4b8799 — https://openacttexts.github.io/Loss-Data-Analytics/ChapRiskClass.html"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-acia-capstone/capstone-an-141.md
---

An auto insurer's annual base rate is \$900. It uses these rating factors, multiplied together:

| Variable | Level | Factor |
| --- | --- | ---: |
| Territory | Urban | 1.35 |
| Territory | Suburban | 1.00 |
| Driving record | No claims in 5 years | 0.92 |
| Driving record | One claim | 1.00 |
| Annual distance | Over 20,000 km | 1.10 |
| Annual distance | 20,000 km or less | 1.00 |

A driver in an urban territory has had no claims in five years and drives 24,000 km a year. What is the premium?

- A) \$990
- B) \$1,118
- C) \$1,233
- D) \$1,230
- E) \$1,337

## Explanation

$$
900 \times 1.35 \times 0.92 \times 1.10 = 1{,}229.58
$$

The answer is **D**.

**Why not the others**

- **A** applies the distance factor alone.
- **B** leaves out the distance factor.
- **C** adds the changes instead of multiplying: ${}900(1 + 0.35 - 0.08 + 0.10)$.
- **E** leaves out the driving record factor.

Source: Actuarial Community, [*Loss Data Analytics*](https://openacttexts.github.io/Loss-Data-Analytics/ChapRiskClass.html), section 8.3, on the multiplicative tariff.
