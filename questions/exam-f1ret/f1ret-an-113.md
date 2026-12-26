---
id: "f1ret-an-113"
exam: "Exam F1RET"
topic: "Allowable Surplus"
learning_objective: "Income tax legislation and regulation"
difficulty: medium
type: multiple-choice
bloom: analyze
wiki_link:
  - Concepts/Allowable+Surplus
answer: "B"
points: 1
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-24
  last_checked_by: agent:validate-chk-f1ret
  content_hash: sha256:e947416a2eac97bfa5f06868b4b66b0cdea07a0f5a5ca9d7492e0ade46ef61db
  sources:
    - "Justice Canada, Income Tax Act, 147.2(2)(d), sha256:1944d794b68f1f7371bf04a3222e03556005d25502b3803ad37a7ec7481c0f4c — https://raw.githubusercontent.com/justicecanada/laws-lois-xml/main/eng/acts/I-3.3.xml"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-f1ret/f1ret-an-113.md
---

Three defined benefit plans have the same employer normal cost of \$1 million. None is a designated plan. The actuary may disregard surplus up to 25% of actuarial liabilities.

| Plan | Assets (\$ million) | Actuarial liabilities (\$ million) |
| :--- | ---: | ---: |
| X | 47.0 | 40.0 |
| Y | 62.0 | 50.0 |
| Z | 30.5 | 24.0 |

In which plans can the employer make a deductible contribution of the full normal cost this year?

- A) X only
- B) X and Y only
- C) Y and Z only
- D) X, Y and Z

## Explanation

Compare the assets with 125% of liabilities:

- X: ${}1.25(40) = 50 > 47$. There is no excess surplus.
- Y: ${}1.25(50) = 62.5 > 62$. There is no excess surplus.
- Z: ${}1.25(24) = 30 < 30.5$. The excess of \$0.5 million must be used first, so only half of the normal cost can be contributed.

**A** treats any surplus over a smaller limit as too much, and **C** and **D** miss that Z is over 125%. The size of the surplus in dollars isn't the test. Y has the largest surplus, \$12 million, and can still receive the contribution.

Source: [Income Tax Act](https://laws-lois.justice.gc.ca/eng/acts/I-3.3/), paragraph 147.2(2)(d).
