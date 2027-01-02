---
id: "fm-cq-102"
exam: "Financial Mathematics"
topic: "Arithmetic Increasing Annuity"
learning_objective: "Annuities/Cash Flows with Non-Contingent Payments"
difficulty: easy
type: multiple-choice
bloom: understand
wiki_link:
  - Concepts/Arithmetic+Increasing+Annuity
answer: "A"
points: 1
verification:
  status: verified
  confidence: high
  last_checked: 2027-01-02
  last_checked_by: agent:validate-v1
  content_hash: sha256:42c68f2e2a7aa9ada48f0cd002025a1e0f90e807c8f88e0e9c6e704f7f3688b1
  sources:
    - "Alghamdi, ACTU 371 Financial Mathematics, Chapter 2: Annuities (King Saud University lecture slides), §2.8, derivation of (Ia), PDF p.60, sha256:87879381a7eab372acc4b2be98e1ef0c0f4889f32caa6d379d4f40e71d053aeb — https://faculty.ksu.edu.sa/sites/default/files/__ACTU371_CH2MN_4.pdf"
    - "Alghamdi, ACTU 371 Financial Mathematics, Chapter 2: Annuities (King Saud University lecture slides), §2.8, (Is) uses the accumulated annuity-due, PDF p.67, sha256:87879381a7eab372acc4b2be98e1ef0c0f4889f32caa6d379d4f40e71d053aeb — https://faculty.ksu.edu.sa/sites/default/files/__ACTU371_CH2MN_4.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/comprehension-questions/exam-fm/fm-cq-102.md
---

The increasing annuity-immediate pays 1, 2, ..., $n$ at the ends of periods 1 to $n$. Which level annuity of 1 appears in the numerator of the formula for its present value $(Ia)_{\overline{n}|}$?

- A) The annuity-due, $\ddot{a}_{\overline{n}|}$
- B) The annuity-immediate, $a_{\overline{n}|}$
- C) The accumulated annuity-due, $\ddot{s}_{\overline{n}|}$
- D) The accumulated annuity-immediate, $s_{\overline{n}|}$

## Explanation

The formula is $(Ia)_{\overline{n}|} = \frac{\ddot{a}_{\overline{n}|} - n v^n}{i}$. The numerator uses the annuity-due even though the payments are made at the end of each period.

**Why not the others**

- **B** is the natural guess for payments at the end of each period, and it understates the value.
- **C** belongs to the accumulated value, $(Is)_{\overline{n}|} = \frac{\ddot{s}_{\overline{n}|} - n}{i}$.
- **D** is an accumulated value, and the accumulated value's formula uses $\ddot{s}_{\overline{n}|}$.
