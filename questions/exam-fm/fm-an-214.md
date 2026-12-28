---
id: "fm-an-214"
exam: "Financial Mathematics"
topic: "Refinancing"
learning_objective: "Loans"
difficulty: easy
type: multiple-choice
kind: comprehension
bloom: understand
wiki_link:
  - Concepts/Refinancing
answer: "A"
points: 1
verification:
  status: unverified
  confidence: null
  last_checked: null
  last_checked_by: null
  content_hash: sha256:d1e8557c1f432a845ec416708627a3783ea26fdab25edeedf18118c87d6af8ab
  sources: []
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-fm/fm-an-214.md
---

A loan at rate $i$ is refinanced at rate $j$ just after a payment. At which rate are the old loan's remaining payments valued to give the amount of the new loan?

- A) $i$, since the amount is what the old loan still owes
- B) $j$, since the new loan is repaid at that rate
- C) The lower of the two, since the borrower picks the cheaper
- D) The average of the two, since both loans are involved

## Explanation

The new loan's amount is the old loan's outstanding balance. That balance is what is owed under the old loan, so it is the present value of the remaining old payments at the old rate $i$.

**Why not the others**

- **B** gives the present value of the old payments at the new rate, which is not the amount owed. The rate $j$ applies from the new loan's first payment.
- **C** lets the borrower choose the rate. The amount owed is fixed by the old loan.
- **D** blends the two rates, but only the old loan determines its own balance.
