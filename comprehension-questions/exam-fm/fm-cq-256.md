---
id: "fm-cq-256"
exam: "Financial Mathematics"
topic: "Duration Matching"
learning_objective: "General Cash Flows, Portfolios, and Asset Liability Management"
difficulty: easy
type: multiple-choice
bloom: understand
wiki_link:
  - Concepts/Duration+Matching
answer: "B"
points: 1
verification:
  status: verified
  confidence: high
  last_checked: 2027-01-02
  last_checked_by: agent:validate-v1
  content_hash: sha256:861be80c0418bb48b3683c1a4523c3f481890ca110a034098bd1678f0fa7afe1
  sources:
    - "Hartman, Brigham Young University, Stat 274 Theory of Interest, Lecture 6, matching present value and duration, pp.35, 42, sha256:86520846eb3d579b9ea44776d458b03137e0df8f1ef478d99eb6b87b16218bbf — https://hartman.byu.edu/docs/274Files/Stat274_Lecture6.pdf"
    - "SOA Exam FM Sample Solutions (rev. Dec 2026), Q 382, PDF p.101 (present value and duration checked separately), sha256:076a1d2dc907b35831c761e49bd4f2541cbaa513f63ad9e635c68c70aec195f5 — https://www.soa.org/globalassets/assets/files/edu/2018/2018-10-exam-fm-sample-solutions.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/comprehension-questions/exam-fm/fm-cq-256.md
---

At the current rate, liabilities have a present value of \$10,000 and a duration of 5. Which assets are duration matched to them?

- A) Assets worth \$5,000 with a duration of 5
- B) Assets worth \$10,000 with a duration of 5
- C) Assets worth \$10,000 with a duration of 10
- D) Assets worth \$50,000 with a duration of 1

## Explanation

The assets are chosen so that both their present value and their duration equal those of the liabilities, $\text{PV}_A = \text{PV}_L$ and $D_A = D_L$, all valued at one rate.

**Why not the others**

- **A** meets the second condition and fails the first. The present values differ.
- **C** meets the first condition and fails the second. The durations differ.
- **D** equates the product of value and duration. Each of the two must be equal on its own.
