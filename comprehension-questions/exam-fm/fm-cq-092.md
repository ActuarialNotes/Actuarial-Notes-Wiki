---
id: "fm-cq-092"
exam: "Financial Mathematics"
topic: "Payable m-thly"
learning_objective: "Annuities/Cash Flows with Non-Contingent Payments"
difficulty: easy
type: multiple-choice
bloom: understand
wiki_link:
  - Concepts/Payable+m-thly
answer: "A"
points: 1
verification:
  status: verified
  confidence: high
  last_checked: 2027-01-02
  last_checked_by: agent:validate-v1
  content_hash: sha256:c20947f281a7fbf7cf94b37d126e41d92dc6efdf008ca5a2c005f66c65402088
  sources:
    - "Alghamdi, ACTU 371 Financial Mathematics, Chapter 2: Annuities (King Saud University lecture slides), §2.12, present values with i(m) and d(m) in the denominator, PDF p.126, sha256:87879381a7eab372acc4b2be98e1ef0c0f4889f32caa6d379d4f40e71d053aeb — https://faculty.ksu.edu.sa/sites/default/files/__ACTU371_CH2MN_4.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/comprehension-questions/exam-fm/fm-cq-092.md
---

How does the formula for $a^{(m)}_{\overline{n}|}$ differ from $a_{\overline{n}|} = \frac{1 - v^n}{i}$?

- A) $i^{(m)}$ replaces $i$ in the denominator
- B) $d^{(m)}$ replaces $i$ in the denominator
- C) $v^{mn}$ replaces $v^n$ in the numerator
- D) $\frac{i}{m}$ replaces $i$ in the denominator

## Explanation

The present value is $a^{(m)}_{\overline{n}|} = \frac{1 - v^n}{i^{(m)}}$, where $i^{(m)}$ is the nominal rate convertible $m$-thly equal to $i$. The numerator keeps the annual $v$ and the term $n$ in years.

**Why not the others**

- **B** gives $\ddot{a}^{(m)}_{\overline{n}|}$, for payments at the start of each $m$th of a year.
- **C** changes the numerator. $v$ is the annual discount factor and $n$ is in years, so $v^n$ already covers the whole term.
- **D** divides the effective rate by $m$ as though it were a nominal rate. The denominator is the nominal rate itself.
