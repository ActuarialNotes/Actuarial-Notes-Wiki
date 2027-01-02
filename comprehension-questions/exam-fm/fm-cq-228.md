---
id: "fm-cq-228"
exam: "Financial Mathematics"
topic: "Rate of Return"
learning_objective: "General Cash Flows, Portfolios, and Asset Liability Management"
difficulty: easy
type: multiple-choice
bloom: understand
wiki_link:
  - Concepts/Rate+of+Return
answer: "B"
points: 1
verification:
  status: verified
  confidence: high
  last_checked: 2027-01-02
  last_checked_by: agent:validate-v1
  content_hash: sha256:f6110c5ad95d519c843481b850630cefba257193572ff3ab80bba561e16a3165
  sources:
    - "Duran, Middle East Technical University, IE 347, Week 6, Rate of Return Analysis, sign changes, Descartes' rule and uniqueness theorem, PDF pp.9, 13-15, sha256:b7468319ebf433ee39a1bc638de5d69d1e9dd4c793720fd825d05230abe068b0 — https://ocw.metu.edu.tr/pluginfile.php/2198/mod_resource/content/0/LecturePresentation6.pdf"
    - "University of Notre Dame, Math 30610 (2024), chapter 5 notes, the implied rate might not exist, PDF p.3, sha256:ecca9bf77e1cbd0c4e384fc3e6ae5dec2fecce5543145cd613783c790dd67a6a — https://www3.nd.edu/~ajorza/courses/2024s-m30610/notes/lecture-chapter5.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/comprehension-questions/exam-fm/fm-cq-228.md
---

Under which condition does an investment have exactly one rate of return?

- A) When the total received exceeds the total paid in
- B) When all outlays come before all receipts
- C) When the cash flows are equally spaced in time
- D) When the net cash flows change sign twice

## Explanation

When the net cash flows change sign only once, with all outlays before all receipts, there is exactly one rate of return. With more than one change of sign there can be more than one rate, or none.

**Why not the others**

- **A** is about the totals. Uniqueness depends on the order of the signs.
- **C** is about the spacing. Equally spaced cash flows give a polynomial in $v$, which can have more than one root.
- **D** is the case that can give two rates, such as 10% and 20% on the same cash flows.
