---
id: "fm-an-129"
exam: "Financial Mathematics"
topic: "Annuity Due"
learning_objective: "Annuities/Cash Flows with Non-Contingent Payments"
difficulty: easy
type: multiple-choice
kind: comprehension
bloom: understand
wiki_link:
  - Concepts/Annuity+Due
answer: "D"
points: 1
verification:
  status: unverified
  confidence: null
  last_checked: null
  last_checked_by: null
  content_hash: sha256:7b61617ec9e90b52f15514278ec4decb48acff101f343983700475b4caa77e88
  sources: []
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-fm/fm-an-129.md
---

At a rate $i$ per period, how does the present value of an annuity-due compare with that of an annuity-immediate with the same payments?

- A) The same, because the payments are the same amounts
- B) $v$ times as large, as each payment is a period later
- C) $i$ times as large, as each payment earns the interest
- D) $(1+i)$ times as large, as each is a period earlier

## Explanation

Each payment of an annuity-due is made one period before the matching payment of the annuity-immediate, so $\ddot{a}_{\overline{n}|} = (1+i)\,a_{\overline{n}|}$.

**Why not the others**

- **A** ignores the timing. Equal amounts paid earlier are worth more.
- **B** reverses the two annuities. The annuity-immediate is $v$ times the annuity-due.
- **C** multiplies by the rate in place of the one-period accumulation factor.
