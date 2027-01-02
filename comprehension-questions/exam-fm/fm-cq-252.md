---
id: "fm-cq-252"
exam: "Financial Mathematics"
topic: "Spot Rate"
learning_objective: "General Cash Flows, Portfolios, and Asset Liability Management"
difficulty: easy
type: multiple-choice
bloom: understand
wiki_link:
  - Concepts/Spot+Rate
answer: "B"
points: 1
verification:
  status: verified
  confidence: high
  last_checked: 2027-01-02
  last_checked_by: agent:validate-v1
  content_hash: sha256:4fc63056ed2b285e9349133bcfa4cc0f3b9e9273d32a867a7f4e10888b4713d9
  sources:
    - "SOA Exam FM Sample Solutions (rev. Dec 2026), Q 99, PDF p.28 (4% and 6% give a 2-year spot rate of 4.995%), sha256:076a1d2dc907b35831c761e49bd4f2541cbaa513f63ad9e635c68c70aec195f5 — https://www.soa.org/globalassets/assets/files/edu/2018/2018-10-exam-fm-sample-solutions.pdf"
    - "Hartman, Brigham Young University, Stat 274 Theory of Interest, Lecture 6, forward rates, p.7, sha256:86520846eb3d579b9ea44776d458b03137e0df8f1ef478d99eb6b87b16218bbf — https://hartman.byu.edu/docs/274Files/Stat274_Lecture6.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/comprehension-questions/exam-fm/fm-cq-252.md
---

The one-year forward rates for the next two years are $f_0 = 4\%$ and $f_1 = 6\%$. What is the 2-year spot rate?

- A) It is 4%, the rate for the first year alone
- B) It is between 4% and 6%, a mean of the two
- C) It is 6%, the rate for the second year alone
- D) It is 10%, the two yearly rates added up

## Explanation

Investing for $n$ years at the $n$-year rate accumulates to the same amount as investing one year at a time at the one-year forward rates, so $(1+s_2)^2 = (1+f_0)(1+f_1)$. This makes $(1+s_2)$ the geometric mean of 1.04 and 1.06, and $s_2$ is just under 5%.

**Why not the others**

- **A** is $f_0$, which equals the 1-year rate $s_1$.
- **C** is the forward rate for the second year alone. The 2-year rate covers both years.
- **D** is roughly the growth over the two years together. The rate is annual.
