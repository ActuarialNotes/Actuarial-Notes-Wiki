---
id: "fm-cq-086"
exam: "Financial Mathematics"
topic: "Annuity Due"
learning_objective: "Annuities/Cash Flows with Non-Contingent Payments"
difficulty: easy
type: multiple-choice
bloom: understand
wiki_link:
  - Concepts/Annuity+Due
answer: "D"
points: 1
verification:
  status: verified
  confidence: high
  last_checked: 2027-01-02
  last_checked_by: agent:validate-v1
  content_hash: sha256:3de6987615581b57f96b823ef46d9956741373341620db3e03f05044f5e8fe90
  sources:
    - "Alghamdi, ACTU 371 Financial Mathematics, Chapter 2: Annuities (King Saud University lecture slides), §2.3, annuity-due = (1+i) times annuity-immediate, PDF p.17, sha256:87879381a7eab372acc4b2be98e1ef0c0f4889f32caa6d379d4f40e71d053aeb — https://faculty.ksu.edu.sa/sites/default/files/__ACTU371_CH2MN_4.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/comprehension-questions/exam-fm/fm-cq-086.md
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
