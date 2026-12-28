---
id: "fm-an-142"
exam: "Financial Mathematics"
topic: "Level Payment Annuity"
learning_objective: "Annuities/Cash Flows with Non-Contingent Payments"
difficulty: easy
type: multiple-choice
kind: comprehension
bloom: understand
wiki_link:
  - Concepts/Level+Payment+Annuity
answer: "B"
points: 1
verification:
  status: unverified
  confidence: null
  last_checked: null
  last_checked_by: null
  content_hash: sha256:3de152a4df33845c65f72315f193671fc533a5f56b1da454a91fbde66a09df8b
  sources: []
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-fm/fm-an-142.md
---

A loan is repaid by $n$ level payments of $K$ at the end of each period, plus a lump sum $C$ paid with the last of them. At rate $i$ per period, what is the present value of the repayments?

- A) $K\,a_{\overline{n}|i} + C$
- B) $K\,a_{\overline{n}|i} + C\,v^n$
- C) $(K + C)\,a_{\overline{n}|i}$
- D) $K\,a_{\overline{n}|i} + C\,v^{n+1}$

## Explanation

The level payments are worth $K\,a_{\overline{n}|i}$. The lump sum is paid once, at time $n$, so it is discounted for $n$ periods and adds $C\,v^n$.

**Why not the others**

- **A** adds the lump sum without discounting it, as though it were paid at time 0.
- **C** treats $C$ as an addition to every payment. It is paid only once.
- **D** discounts the lump sum one period too far. It is paid at time $n$, with the last level payment.
