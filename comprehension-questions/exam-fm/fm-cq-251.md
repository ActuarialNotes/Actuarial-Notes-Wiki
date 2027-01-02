---
id: "fm-cq-251"
exam: "Financial Mathematics"
topic: "Spot Rate"
learning_objective: "General Cash Flows, Portfolios, and Asset Liability Management"
difficulty: easy
type: multiple-choice
bloom: understand
wiki_link:
  - Concepts/Spot+Rate
answer: "A"
points: 1
verification:
  status: verified
  confidence: high
  last_checked: 2027-01-02
  last_checked_by: agent:validate-v1
  content_hash: sha256:90f8a82f357f10fd06e7015ffb186acb92ae7630967739a63641b1cbb0380718
  sources:
    - "Hartman, Brigham Young University, Stat 274 Theory of Interest, Lecture 6, valuing cash flows with spot rates, p.6, sha256:86520846eb3d579b9ea44776d458b03137e0df8f1ef478d99eb6b87b16218bbf — https://hartman.byu.edu/docs/274Files/Stat274_Lecture6.pdf"
    - "SOA Exam FM Sample Solutions (rev. Dec 2026), Q 225, PDF p.57 (each cash flow discounted at its own spot rate), sha256:076a1d2dc907b35831c761e49bd4f2541cbaa513f63ad9e635c68c70aec195f5 — https://www.soa.org/globalassets/assets/files/edu/2018/2018-10-exam-fm-sample-solutions.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/comprehension-questions/exam-fm/fm-cq-251.md
---

A 3-year bond with annual coupons is priced from the spot rates $s_1$, $s_2$ and $s_3$. At which rate is the coupon paid at time 1 discounted?

- A) At $s_1$, the rate for the coupon's own date
- B) At $s_2$, the rate for the middle payment date
- C) At $s_3$, the rate for the bond's full term
- D) At the mean of $s_1$, $s_2$ and $s_3$ together

## Explanation

A set of cash flows is valued by discounting each one at the rate for its own time, $\text{PV} = \sum_t \frac{C_t}{(1+s_t)^t}$. The coupon at time 1 is discounted at $s_1$.

**Why not the others**

- **B** uses the rate for a payment at time 2.
- **C** applies the rate for the bond's term to every payment. Only the payment at time 3 is discounted at $s_3$.
- **D** replaces the three rates with one. Each payment keeps the rate for its own date.
