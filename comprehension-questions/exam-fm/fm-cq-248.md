---
id: "fm-cq-248"
exam: "Financial Mathematics"
topic: "Portfolio"
learning_objective: "General Cash Flows, Portfolios, and Asset Liability Management"
difficulty: easy
type: multiple-choice
bloom: understand
wiki_link:
  - Concepts/Portfolio
answer: "C"
points: 1
verification:
  status: verified
  confidence: high
  last_checked: 2027-01-02
  last_checked_by: agent:validate-v1
  content_hash: sha256:87e61c3fe28a771f0cfdc6cf020e6c393292c11d8a23dd5a8c3f0d0db1ba6dfc
  sources:
    - "SOA Exam FM Sample Solutions (rev. Dec 2026), Q 354, PDF p.94 (durations weighted by price), sha256:076a1d2dc907b35831c761e49bd4f2541cbaa513f63ad9e635c68c70aec195f5 — https://www.soa.org/globalassets/assets/files/edu/2018/2018-10-exam-fm-sample-solutions.pdf"
    - "Hartman, Brigham Young University, Stat 274 Theory of Interest, Lecture 6, duration of a portfolio, p.23, sha256:86520846eb3d579b9ea44776d458b03137e0df8f1ef478d99eb6b87b16218bbf — https://hartman.byu.edu/docs/274Files/Stat274_Lecture6.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/comprehension-questions/exam-fm/fm-cq-248.md
---

At one yield rate, \$2,500 is invested in a bond with duration 4 and \$7,500 in a bond with duration 8. What is the duration of the two together?

- A) 5
- B) 6
- C) 7
- D) 12

## Explanation

The duration of the whole is the average of the assets' durations, each weighted by its share of the total value. The shares are one quarter and three quarters, so $D = \tfrac{1}{4} \times 4 + \tfrac{3}{4} \times 8 = 7$.

**Why not the others**

- **A** swaps the weights, giving three quarters to the bond with duration 4.
- **B** is the plain average of 4 and 8, which ignores the amounts invested.
- **D** adds the two durations. They are averaged.
