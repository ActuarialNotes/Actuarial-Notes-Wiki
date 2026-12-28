---
id: "fm-an-163"
exam: "Financial Mathematics"
topic: "Level Annuity"
learning_objective: "Annuities/Cash Flows with Non-Contingent Payments"
difficulty: easy
type: multiple-choice
kind: comprehension
bloom: understand
wiki_link:
  - Concepts/Level+Annuity
answer: "D"
points: 1
verification:
  status: unverified
  confidence: null
  last_checked: null
  last_checked_by: null
  content_hash: sha256:99256dab5b433537380cc46b3f601208ce99062217be324178b7a4e47315514e
  sources: []
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-fm/fm-an-163.md
---

A fund of \$50,000 earns 4% a year and pays out \$2,000 at the end of each year. How many payments can it make?

- A) Exactly 25, because the fund is 25 payments' worth
- B) Fewer than 25, because each payment is discounted
- C) More than 25, but the fund runs out in the end
- D) Without end, because interest covers each one

## Explanation

The fund earns 0.04 × 50,000 = 2,000 of interest a year, the same as the payment. A finite number of payments needs $i\,\text{PV} < K$, and here $i\,\text{PV} = K$, so the payments never use up the fund.

**Why not the others**

- **A** ignores the interest the fund earns.
- **B** has the effect of interest backwards. Interest lets a fund make more payments than its size divided by the payment.
- **C** would hold for a payment above \$2,000, which draws the fund down a little each year.
