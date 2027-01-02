---
id: "fm-cq-227"
exam: "Financial Mathematics"
topic: "Rate of Return"
learning_objective: "General Cash Flows, Portfolios, and Asset Liability Management"
difficulty: easy
type: multiple-choice
bloom: understand
wiki_link:
  - Concepts/Rate+of+Return
answer: "C"
points: 1
verification:
  status: verified
  confidence: medium
  last_checked: 2027-01-02
  last_checked_by: agent:validate-v1
  content_hash: sha256:945c3e47e88a39d832afef7aee4eaeac5da667586ffcd2b11885fdcfb7d10a37
  sources:
    - "University of Notre Dame, Math 30610 (2024), chapter 5 notes, IRR equation and loan cash flows, PDF pp.4-6, sha256:ecca9bf77e1cbd0c4e384fc3e6ae5dec2fecce5543145cd613783c790dd67a6a — https://www3.nd.edu/~ajorza/courses/2024s-m30610/notes/lecture-chapter5.pdf"
    - "Duran, Middle East Technical University, IE 347, Week 6, Rate of Return Analysis, simple borrowing, and rate of return on a loan, PDF pp.4, 9, sha256:b7468319ebf433ee39a1bc638de5d69d1e9dd4c793720fd825d05230abe068b0 — https://ocw.metu.edu.tr/pluginfile.php/2198/mod_resource/content/0/LecturePresentation6.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/comprehension-questions/exam-fm/fm-cq-227.md
---

A lender earns a rate of return of 10% on a loan. What is the rate of return on the same cash flows seen from the borrower's side?

- A) -10%, as every cash flow changes sign
- B) 0%, as the borrower invests nothing
- C) 10%, as the equation is unchanged
- D) It cannot be told from the lender's rate

## Explanation

Reversing the sign of every cash flow leaves $\sum_t C_t\,v^t = 0$ unchanged, so the rate is the same from the lender's side and the borrower's.

**Why not the others**

- **A** changes the sign of the rate with the cash flows. Only the cash flows change sign.
- **B** treats the borrower as having no cash flows. The borrower has the lender's cash flows with the signs reversed.
- **D** treats the two sides as separate problems. They share one equation.
