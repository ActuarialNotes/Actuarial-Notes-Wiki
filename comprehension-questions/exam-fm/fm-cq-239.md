---
id: "fm-cq-239"
exam: "Financial Mathematics"
topic: "Immunization"
learning_objective: "General Cash Flows, Portfolios, and Asset Liability Management"
difficulty: easy
type: multiple-choice
bloom: understand
wiki_link:
  - Concepts/Immunization
answer: "D"
points: 1
verification:
  status: verified
  confidence: high
  last_checked: 2027-01-02
  last_checked_by: agent:validate-v1
  content_hash: sha256:faaf45ca2b52e7195bfb8e60bdef005128ef51f6d754a1aec1c6a018cae36349
  sources:
    - "Hartman, Brigham Young University, Stat 274 Theory of Interest, Lecture 6, Redington conditions, p.42, sha256:86520846eb3d579b9ea44776d458b03137e0df8f1ef478d99eb6b87b16218bbf — https://hartman.byu.edu/docs/274Files/Stat274_Lecture6.pdf"
    - "University of Texas at Austin, interest theory lecture 9.4, Immunization, Redington immunization, PDF p.10, sha256:305cc75e2334cc4eaebf707514ba0cfc08ef3aae50677dedb141725d1ee0952f — https://web.ma.utexas.edu/users/mcudina/Lecture9_4.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/comprehension-questions/exam-fm/fm-cq-239.md
---

At the current rate, assets and liabilities have equal present values and equal durations. What do these two conditions together make zero?

- A) The surplus and the convexity of the assets
- B) The convexity of the assets and of the liabilities
- C) The surplus and its second derivative in the rate
- D) The surplus and its first derivative in the rate

## Explanation

Equal present values make the surplus zero, and equal durations make its derivative with respect to the rate zero. These two conditions are shared by Redington and full immunization.

**Why not the others**

- **A** is half right. The surplus is zero, but nothing in the two conditions sets a convexity to zero.
- **B** confuses the conditions. Convexity enters Redington's third condition, as an inequality between the two sides.
- **C** goes one derivative too far. The second derivative is what the convexity condition governs.
