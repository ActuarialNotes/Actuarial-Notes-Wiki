---
id: "fm-cq-101"
exam: "Financial Mathematics"
topic: "Arithmetic Increasing Annuity"
learning_objective: "Annuities/Cash Flows with Non-Contingent Payments"
difficulty: easy
type: multiple-choice
bloom: understand
wiki_link:
  - Concepts/Arithmetic+Increasing+Annuity
answer: "D"
points: 1
verification:
  status: verified
  confidence: high
  last_checked: 2027-01-02
  last_checked_by: agent:validate-v1
  content_hash: sha256:c8cfbea6148ef2ba978490767d1cba571fdc4bfc36998e6fa973eaf85fee62a1
  sources:
    - "Alghamdi, ACTU 371 Financial Mathematics, Chapter 2: Annuities (King Saud University lecture slides), §2.8, increasing annuity-due = (1+i) times increasing annuity-immediate, PDF p.63, sha256:87879381a7eab372acc4b2be98e1ef0c0f4889f32caa6d379d4f40e71d053aeb — https://faculty.ksu.edu.sa/sites/default/files/__ACTU371_CH2MN_4.pdf"
    - "Alghamdi, ACTU 371 Financial Mathematics, Chapter 2: Annuities (King Saud University lecture slides), §2.8, accumulated value (Is), PDF p.67, sha256:87879381a7eab372acc4b2be98e1ef0c0f4889f32caa6d379d4f40e71d053aeb — https://faculty.ksu.edu.sa/sites/default/files/__ACTU371_CH2MN_4.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/comprehension-questions/exam-fm/fm-cq-101.md
---

The payments 1, 2, ..., $n$ are moved from the end of each period to the start of each period. By what factor does their present value change?

- A) $v$
- B) $(1+i)^n$
- C) $d$
- D) $(1+i)$

## Explanation

Each payment is made one period earlier, so each present value is multiplied by $(1+i)$ and $(I\ddot{a})_{\overline{n}|} = (1+i)\,(Ia)_{\overline{n}|}$.

**Why not the others**

- **A** is the factor for moving every payment one period later.
- **B** carries the present value to time $n$, which gives the accumulated value $(Is)_{\overline{n}|}$.
- **C** is what replaces $i$ in the denominator of the formula. Dividing by $d$ in place of $i$ multiplies the value by $(1+i)$.
