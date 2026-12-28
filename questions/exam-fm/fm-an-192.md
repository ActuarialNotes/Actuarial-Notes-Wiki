---
id: "fm-an-192"
exam: "Financial Mathematics"
topic: "Final Payment"
learning_objective: "Loans"
difficulty: easy
type: multiple-choice
kind: comprehension
bloom: understand
wiki_link:
  - Concepts/Final+Payment
answer: "C"
points: 1
verification:
  status: unverified
  confidence: null
  last_checked: null
  last_checked_by: null
  content_hash: sha256:fc18cd4f3a5f4fc51dac218c70f03f19adc29ab2c35b4090fa1c4d1206313380
  sources: []
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-fm/fm-an-192.md
---

Just after its second-last payment a loan has a balance of \$200, and the rate is 10% per period. The last payment is made one period later. How much is it?

- A) \$180
- B) \$200
- C) \$220
- D) \$222.22

## Explanation

The last payment repays the balance left after the payment before it, with one period's interest: $X = \text{OB}_{t-1}(1+i)$. Here that is 200 × 1.10 = 220.

**Why not the others**

- **A** takes 10% off the balance. Interest is added over the period.
- **B** repays the balance with no interest for the period.
- **D** divides the balance by 0.90. One period's interest multiplies it by 1.10.
