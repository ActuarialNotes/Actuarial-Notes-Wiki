---
id: "capstone-an-137"
exam: "Exam ACIA-CAPSTONE"
topic: "Liability Insurance"
learning_objective: "A4. Actuarial mathematics"
difficulty: medium
type: multiple-choice
bloom: apply
wiki_link:
  - Concepts/Liability+Insurance
  - Concepts/Increased+Limits
answer: "A"
points: 2
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-25
  last_checked_by: agent:validate-v1
  content_hash: sha256:9c06157168e3dca3513d81fd50580b498e702183a324cdf337f6aebe4e489271
  sources:
    - "Actuarial Community, Loss Data Analytics, section 3.4.2, sha256:263021bf543b04b2881284b38b7dcbd0586b78daec371b88a1eefcd362dff732 — https://openacttexts.github.io/Loss-Data-Analytics/ChapSeverity.html"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-acia-capstone/capstone-an-137.md
---

An auto insurer sells third-party liability coverage with a choice of limits. For the claims it expects next year, the limited expected value of a claim is \$42,000 at a limit of \$500,000, \$48,300 at \$1,000,000 and \$51,200 at \$2,000,000. Expected claim frequency is 0.03 per car.

How much more expected loss per car does the insurer take on when a customer moves from a \$1,000,000 limit to a \$2,000,000 limit?

- A) \$87
- B) \$276
- C) \$1,449
- D) \$2,900
- E) \$1,536

## Explanation

The extra loss for each claim is ${}51{,}200 - 48{,}300 = 2{,}900$. With 0.03 claims per car, that is ${}0.03 \times 2{,}900 = 87$. The answer is **A**.

Doubling the limit raises the expected loss by only 6%, because few claims are larger than \$1,000,000.

**Why not the others**

- **B** is the increase from the \$500,000 limit to the \$2,000,000 limit.
- **C** is the whole expected loss at the \$1,000,000 limit.
- **D** is the increase for each claim, not for each car.
- **E** is the whole expected loss at the \$2,000,000 limit.

Source: Actuarial Community, [*Loss Data Analytics*](https://openacttexts.github.io/Loss-Data-Analytics/ChapSeverity.html), section 3.4.2, on policy limits and the limited expected value.
