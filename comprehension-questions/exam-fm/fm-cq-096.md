---
id: "fm-cq-096"
exam: "Financial Mathematics"
topic: "Payable Continuously"
learning_objective: "Annuities/Cash Flows with Non-Contingent Payments"
difficulty: easy
type: multiple-choice
bloom: understand
wiki_link:
  - Concepts/Payable+Continuously
answer: "C"
points: 1
verification:
  status: verified
  confidence: high
  last_checked: 2027-01-02
  last_checked_by: agent:validate-v1
  content_hash: sha256:c46cd34fbc2583218501912613c340dd3eecad10fcf9d47a541ef457dbbe4f77
  sources:
    - "Alghamdi, ACTU 371 Financial Mathematics, Chapter 2: Annuities (King Saud University lecture slides), §2.5, (1 - v^n)/force and the i/force relation, PDF p.39, sha256:87879381a7eab372acc4b2be98e1ef0c0f4889f32caa6d379d4f40e71d053aeb — https://faculty.ksu.edu.sa/sites/default/files/__ACTU371_CH2MN_4.pdf"
    - "Alghamdi, ACTU 371 Financial Mathematics, Chapter 2: Annuities (King Saud University lecture slides), §2.3, i/d relation to the annuity-due, PDF p.17, sha256:87879381a7eab372acc4b2be98e1ef0c0f4889f32caa6d379d4f40e71d053aeb — https://faculty.ksu.edu.sa/sites/default/files/__ACTU371_CH2MN_4.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/comprehension-questions/exam-fm/fm-cq-096.md
---

At an effective annual rate $i$, with force of interest $\delta$ and rate of discount $d$, the present value of 1 per year paid continuously for $n$ years is $a_{\overline{n}|}$ multiplied by which factor?

- A) $\frac{\delta}{i}$
- B) $\frac{i}{d}$
- C) $\frac{i}{\delta}$
- D) $\frac{d}{\delta}$

## Explanation

The present value is $\bar{a}_{\overline{n}|} = \frac{1 - v^n}{\delta} = \frac{i}{\delta}\,a_{\overline{n}|}$. The force of interest takes the place of $i$ in the denominator of the annuity-immediate.

**Why not the others**

- **A** inverts the factor. It is below 1, which would make the continuous annuity worth less than the annuity-immediate.
- **B** is the factor for payments at the start of each year, which gives the annuity-due.
- **D** is the factor that turns the annuity-due $\ddot{a}_{\overline{n}|}$ into the continuous annuity. Applied to $a_{\overline{n}|}$ it gives too little.
