---
id: "capstone-an-127"
exam: "Exam ACIA-CAPSTONE"
topic: "Kernel Density Estimation"
learning_objective: "A4. Actuarial mathematics"
difficulty: medium
type: free-entry
bloom: apply
wiki_link:
  - Concepts/Kernel+Density+Estimation
answer: "0.15"
points: 2
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-25
  last_checked_by: agent:validate-v1
  content_hash: sha256:6f0edbd5750ac1521712931a217644891eb77d8f7e49c28f6ad32cdc2c94edb0
  sources:
    - "Actuarial Community, Loss Data Analytics, section 4.1.1.4, sha256:c5fe1ff26cec4dee6f8bcc285b75c840202c947246f7b5d5598f9b837ccad021 — https://openacttexts.github.io/Loss-Data-Analytics/ChapModelSelection.html"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-acia-capstone/capstone-an-127.md
---

Five claims, in thousands of dollars, are 2, 3, 3, 5 and 9. The density of claim size is estimated with the triangular kernel

$$
w(u) = 1 - |u|, \quad |u| \le 1
$$

and bandwidth ${}b = 2$.

Calculate the estimated density at 4. Give your answer to two decimal places.

## Explanation

The estimate is ${}\frac{1}{nb}\sum w\!\left(\frac{4 - x_i}{b}\right)$.

| Claim | Distance from 4, over 2 | Weight |
| ---: | ---: | ---: |
| 2 | 1.0 | 0 |
| 3 | 0.5 | 0.5 |
| 3 | 0.5 | 0.5 |
| 5 | 0.5 | 0.5 |
| 9 | 2.5 | 0 |

The weights add to 1.5, so the estimate is ${}\frac{1.5}{5 \times 2} =$ **0.15**.

**Common wrong entries**

- **0.30** leaves out the division by the bandwidth.
- **0.20** uses the uniform kernel, which gives the claim of 2 the same weight as the nearer ones.

Source: Actuarial Community, [*Loss Data Analytics*](https://openacttexts.github.io/Loss-Data-Analytics/ChapModelSelection.html), section 4.1.1.4, on density estimators.
