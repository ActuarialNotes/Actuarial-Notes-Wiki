---
id: "f3ila-an-027"
exam: "Exam F3ILA"
topic: "Expense Risk"
learning_objective: "Risk measurement and assessment"
difficulty: medium
type: multiple-choice
bloom: apply
wiki_link:
  - Concepts/Expense+Risk
  - Concepts/Regulatory+Capital
answer: "B"
points: 2
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-24
  last_checked_by: agent:validate-chk-f3ila
  content_hash: sha256:4feeda34b9fc4084473173af98a86520dda5560ec567d270caa5badd16ea7662
  sources:
    - "OSFI, Life Insurance Capital Adequacy Test (2025), section 6.6, sha256:55fb9c560cdc2013e3b61733db0203d2853bd97f8126362b175bfc7edcf9d837 — https://www.osfi-bsif.gc.ca/en/guidance/guidance-library/life-insurance-capital-adequacy-test-guideline-2025"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-f3ila/f3ila-an-027.md
---

Under OSFI's Life Insurance Capital Adequacy Test, the capital for expense risk is the increase in the present value of maintenance expenses when they are 20% higher in the first year and 10% higher in every later year.

A block of life insurance has expected maintenance expenses of \$14 million, \$12 million and \$10 million in the next three years, paid at the end of each year, and none after that. Discount at 5.3% a year.

Calculate the capital for expense risk.

- A) \$3.3 million
- B) \$4.6 million
- C) \$5.0 million
- D) \$6.5 million

## Explanation

The increases are ${}0.20(14) = 2.8$, ${}0.10(12) = 1.2$ and ${}0.10(10) = 1.0$.

$$\frac{2.8}{1.053} + \frac{1.2}{1.053^2} + \frac{1.0}{1.053^3} = 2.66 + 1.08 + 0.86 = \$4.6 \text{ million}$$

The answer is **B**.

Source: OSFI, *Life Insurance Capital Adequacy Test* guideline (2025), section 6.6.

**Why not the others**

- **A** — Uses 10% in every year, so the larger shock in the first year is missed.
- **C** — Adds the increases without discounting.
- **D** — Uses 20% in every year.
