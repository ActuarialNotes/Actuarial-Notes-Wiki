---
id: "fm-cq-224"
exam: "Financial Mathematics"
topic: "Yield Curve"
learning_objective: "General Cash Flows, Portfolios, and Asset Liability Management"
difficulty: easy
type: multiple-choice
bloom: understand
wiki_link:
  - Concepts/Yield+Curve
answer: "A"
points: 1
verification:
  status: verified
  confidence: high
  last_checked: 2027-01-02
  last_checked_by: agent:validate-v1
  content_hash: sha256:01fe239a066c3cec41def15b5c32bc598dfb0507e7eaced09c735ec5dd294e29
  sources:
    - "SOA Exam FM Sample Solutions (rev. Dec 2026), Q 225, PDF p.57 (each cash flow discounted at its own spot rate), sha256:076a1d2dc907b35831c761e49bd4f2541cbaa513f63ad9e635c68c70aec195f5 — https://www.soa.org/globalassets/assets/files/edu/2018/2018-10-exam-fm-sample-solutions.pdf"
    - "Hartman, Brigham Young University, Stat 274 Theory of Interest, Lecture 6, valuing cash flows with spot rates, p.6, sha256:86520846eb3d579b9ea44776d458b03137e0df8f1ef478d99eb6b87b16218bbf — https://hartman.byu.edu/docs/274Files/Stat274_Lecture6.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/comprehension-questions/exam-fm/fm-cq-224.md
---

A yield curve has $s_1 = 2\%$, $s_2 = 4\%$ and $s_3 = 6\%$. At which rate is a payment due at time 1 discounted?

- A) 2%
- B) 4%
- C) 6%
- D) 12%

## Explanation

Each cash flow is discounted at the spot rate for its own time, so a payment at time 1 is discounted at $s_1 = 2\%$.

**Why not the others**

- **B** is the average of the three rates, and also the rate for time 2.
- **C** is the rate for the longest term, which discounts a payment at time 3.
- **D** adds the three rates together.
