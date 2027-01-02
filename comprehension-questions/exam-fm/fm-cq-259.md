---
id: "fm-cq-259"
exam: "Financial Mathematics"
topic: "Full Immunization"
learning_objective: "General Cash Flows, Portfolios, and Asset Liability Management"
difficulty: easy
type: multiple-choice
bloom: understand
wiki_link:
  - Concepts/Full+Immunization
answer: "D"
points: 1
verification:
  status: verified
  confidence: high
  last_checked: 2027-01-02
  last_checked_by: agent:validate-v1
  content_hash: sha256:d7e6a8c1a7fe88d02628c6338cd53f9b00c9ba7e36713ab9e90482fc49fc24fc
  sources:
    - "Hartman, Brigham Young University, Stat 274 Theory of Interest, Lecture 6, full immunization, p.44, sha256:86520846eb3d579b9ea44776d458b03137e0df8f1ef478d99eb6b87b16218bbf — https://hartman.byu.edu/docs/274Files/Stat274_Lecture6.pdf"
    - "Texas Tech University, interest theory slides, chapter 11, full immunization, PDF pp.26, 29-31 (surplus positive at every other rate), sha256:07ed0bcc80554b26c0f1e9aa45ac79393afeb8b50f12b3ee49801c2eaa63e1de — https://www.math.ttu.edu/hongwei/Slide-ch-11s.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/comprehension-questions/exam-fm/fm-cq-259.md
---

A liability is fully immunized at the current rate. The rate then jumps immediately by 3 percentage points. What is the surplus?

- A) Zero, because the present values still match
- B) Negative, because the change was not small
- C) Either sign, depending on the direction
- D) Positive, whichever way the rate has moved

## Explanation

The surplus is zero at the current rate and positive after any immediate change in the rate, however large.

**Why not the others**

- **A** describes the position before the change. The present values are equal at the current rate only.
- **B** applies Redington's limit, which covers small changes only. This strategy has no limit on size.
- **C** supposes a rise and a fall act in opposite ways. The surplus is positive after either.
