---
id: "fm-cq-249"
exam: "Financial Mathematics"
topic: "Portfolio"
learning_objective: "General Cash Flows, Portfolios, and Asset Liability Management"
difficulty: easy
type: multiple-choice
bloom: understand
wiki_link:
  - Concepts/Portfolio
answer: "D"
points: 1
verification:
  status: verified
  confidence: high
  last_checked: 2027-01-02
  last_checked_by: agent:validate-v1
  content_hash: sha256:abe891959b0b7865ee30d5ddd637d861df0ff63cabc2c2b097a52f48def12411
  sources:
    - "Hartman, Brigham Young University, Stat 274 Theory of Interest, Lecture 6, duration of a portfolio, p.23, sha256:86520846eb3d579b9ea44776d458b03137e0df8f1ef478d99eb6b87b16218bbf — https://hartman.byu.edu/docs/274Files/Stat274_Lecture6.pdf"
    - "SOA Exam FM Sample Solutions (rev. Dec 2026), Q 354, PDF p.94 (durations weighted by price), sha256:076a1d2dc907b35831c761e49bd4f2541cbaa513f63ad9e635c68c70aec195f5 — https://www.soa.org/globalassets/assets/files/edu/2018/2018-10-exam-fm-sample-solutions.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/comprehension-questions/exam-fm/fm-cq-249.md
---

With no asset sold short, an investor combines bonds with durations 3, 6 and 10, all valued at one rate. What must be true of the duration of the combination?

- A) It is about 6.3, the plain average of the three
- B) It is 10, the duration of the longest bond held
- C) It is 19, the three durations added together
- D) It is between 3 and 10, the two extremes

## Explanation

The duration of the combination is a weighted average of the three. With no asset sold short the weights lie between 0 and 1, so the result lies between the shortest and the longest of the assets' durations.

**Why not the others**

- **A** is the result when the same amount is invested in each bond. Other amounts can give another duration, because the weights are the shares of value.
- **B** holds only when everything is invested in the longest bond.
- **C** adds the durations. An average cannot exceed the largest value averaged.
