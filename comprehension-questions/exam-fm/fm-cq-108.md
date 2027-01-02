---
id: "fm-cq-108"
exam: "Financial Mathematics"
topic: "Term of Annuity"
learning_objective: "Annuities/Cash Flows with Non-Contingent Payments"
difficulty: easy
type: multiple-choice
bloom: understand
wiki_link:
  - Concepts/Term+of+Annuity
answer: "C"
points: 1
verification:
  status: verified
  confidence: high
  last_checked: 2027-01-02
  last_checked_by: agent:validate-v1
  content_hash: sha256:c45fc62e81b07760f05382b9324a58ca1cae945f820ff056c2f2ee42b5005578
  sources:
    - "SOA Exam FM Sample Solutions, Q 89, n = 215.78 means 215 full payments and a fractional payment at the end of month 216, PDF p.25, sha256:076a1d2dc907b35831c761e49bd4f2541cbaa513f63ad9e635c68c70aec195f5 — https://www.soa.org/globalassets/assets/files/edu/2018/2018-10-exam-fm-sample-solutions.pdf"
    - "SOA Exam FM Sample Solutions, Q 129, n = 35.8455 and drop payment at 36, PDF p.36, sha256:076a1d2dc907b35831c761e49bd4f2541cbaa513f63ad9e635c68c70aec195f5 — https://www.soa.org/globalassets/assets/files/edu/2018/2018-10-exam-fm-sample-solutions.pdf"
    - "SOA Exam FM Sample Solutions, Q 272, balloon payment, PDF p.71, sha256:076a1d2dc907b35831c761e49bd4f2541cbaa513f63ad9e635c68c70aec195f5 — https://www.soa.org/globalassets/assets/files/edu/2018/2018-10-exam-fm-sample-solutions.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/comprehension-questions/exam-fm/fm-cq-108.md
---

Solving for the number of year-end payments of \$1,500 that repay a loan gives $n = 8.77$. How is the loan repaid?

- A) By 9 payments of \$1,500
- B) By 8 payments of \$1,500 and nothing more
- C) By 8 payments of \$1,500 and one smaller payment
- D) By 8 payments of \$1,500 and a ninth of \$1,500 at time 8.77

## Explanation

The whole part of $n$ is the number of regular payments, and one smaller payment clears what is left. Added to the 8th payment, it makes that payment a larger balloon payment. Made on its own at time 9, it is a drop payment.

**Why not the others**

- **A** rounds $n$ to the nearest whole number. A ninth full payment would repay too much.
- **B** leaves a balance owing after the 8th payment.
- **D** reads the fraction as a date. The smaller payment is made on a payment date, with the 8th payment or one period after it.
