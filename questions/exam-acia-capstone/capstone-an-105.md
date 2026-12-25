---
id: "capstone-an-105"
exam: "Exam ACIA-CAPSTONE"
topic: "Arithmetic Progression"
learning_objective: "A2. Financial mathematics"
difficulty: medium
type: free-entry
bloom: apply
wiki_link:
  - Concepts/Arithmetic+Progression
  - Concepts/Current+Value
  - Concepts/Arithmetic+Increasing+Annuity
answer: "981.91"
points: 2
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-25
  last_checked_by: agent:validate-v1
  content_hash: sha256:52164249080eefe74e7423402127fd6f418e29da67674cbac44339ac6878bae5
  sources:
    - "Society of Actuaries, Exam FM sample solutions, solutions 4 and 82, increasing annuities, sha256:076a1d2dc907b35831c761e49bd4f2541cbaa513f63ad9e635c68c70aec195f5 — https://www.soa.org/globalassets/assets/files/edu/2018/2018-10-exam-fm-sample-solutions.pdf"
  open_findings: 1
  open_critical: 0
  log: .verify/questions/exam-acia-capstone/capstone-an-105.md
---

A project pays \$100 at the end of year 1. Each later payment is \$50 larger than the one before, and the last is at the end of year 5. The annual effective interest rate is 4%.

Calculate the current value of the payments at the end of year 3, in dollars to two decimal places.

## Explanation

The payments are the arithmetic progression 100, 150, 200, 250, 300.

| Time | Payment | Factor | Value at time 3 |
| ---: | ---: | ---: | ---: |
| 1 | 100 | ${}1.04^2$ | 108.16 |
| 2 | 150 | ${}1.04$ | 156.00 |
| 3 | 200 | 1 | 200.00 |
| 4 | 250 | ${}1.04^{-1}$ | 240.38 |
| 5 | 300 | ${}1.04^{-2}$ | 277.37 |

The current value is **\$981.91**.

**Common wrong entries**

- **872.92** is the present value at time 0.
- **1062.04** is the accumulated value at time 5.
- **1000** adds the payments with no interest.

Source: Finan, [*A Basic Course in the Theory of Interest and Derivatives Markets*](https://departments.central.edu/actsci/files/2011/08/Exam_FM_Study_GuideFinan.pdf), sections 12 and 26, for equations of value and payments in arithmetic progression.
