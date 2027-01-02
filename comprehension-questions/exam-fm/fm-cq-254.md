---
id: "fm-cq-254"
exam: "Financial Mathematics"
topic: "Forward Rate"
learning_objective: "General Cash Flows, Portfolios, and Asset Liability Management"
difficulty: easy
type: multiple-choice
bloom: understand
wiki_link:
  - Concepts/Forward+Rate
answer: "B"
points: 1
verification:
  status: verified
  confidence: high
  last_checked: 2027-01-02
  last_checked_by: agent:validate-v1
  content_hash: sha256:ecff300d5bb20664b0da0a123200765d59acf6e87a03c210a6e8818301f3e832
  sources:
    - "Hartman, Brigham Young University, Stat 274 Theory of Interest, Lecture 6, forward rates, p.7 (ratio of zero-coupon prices), sha256:86520846eb3d579b9ea44776d458b03137e0df8f1ef478d99eb6b87b16218bbf — https://hartman.byu.edu/docs/274Files/Stat274_Lecture6.pdf"
    - "SOA Exam FM Sample Solutions (rev. Dec 2026), Q 52, PDF p.15, sha256:076a1d2dc907b35831c761e49bd4f2541cbaa513f63ad9e635c68c70aec195f5 — https://www.soa.org/globalassets/assets/files/edu/2018/2018-10-exam-fm-sample-solutions.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/comprehension-questions/exam-fm/fm-cq-254.md
---

Zero-coupon bonds paying 1 at times 2 and 3 cost 0.88 and 0.80 today. What one-year rate do these prices imply for the year from time 2 to time 3?

- A) 8%
- B) 10%
- C) 20%
- D) 25%

## Explanation

With $P(t)$ the price of a zero-coupon bond paying 1 at time $t$, the one-year rate from time $t$ is $f_t = P(t)/P(t+1) - 1$. Here 0.88 divided by 0.80 is 1.10, so the rate is 10%.

**Why not the others**

- **A** subtracts the prices. The rate comes from their ratio.
- **C** is the discount on the 3-year bond, 1 less 0.80.
- **D** is the total growth on the 3-year bond over all three years, 1 divided by 0.80, less 1.
