---
id: "fm-cq-179"
exam: "Financial Mathematics"
topic: "Book Value"
learning_objective: "Bonds"
difficulty: easy
type: multiple-choice
bloom: understand
wiki_link:
  - Concepts/Book+Value
answer: "B"
points: 1
verification:
  status: verified
  confidence: high
  last_checked: 2027-01-02
  last_checked_by: agent:validate-v1
  content_hash: sha256:2f71f7f89bd8c65497dc5090d4a94b28fc1fd018be02dd7190daa18d1e2ab4bb
  sources:
    - "SOA Exam FM Sample Solutions, Q97, PDF p.27: BV3(1 + i) - Fr = BV4, sha256:076a1d2dc907b35831c761e49bd4f2541cbaa513f63ad9e635c68c70aec195f5 — https://www.soa.org/globalassets/assets/files/edu/2018/2018-10-exam-fm-sample-solutions.pdf"
    - "Hartman, Stat 274 Theory of Interest, Lecture 5: Bonds (Brigham Young University), book value, BV0 = P and BVn = C, PDF p.14, sha256:de2549f317b673627e1aa6c895eabab46ef789bc91143118baf814b2706ffbfa — https://hartman.byu.edu/docs/274Files/Stat274_Lecture5.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/comprehension-questions/exam-fm/fm-cq-179.md
---

Just after a coupon a bond's book value is \$1,000. The yield rate is 6% per period and each coupon is \$50. What is the book value just after the next coupon?

- A) \$950
- B) \$1,010
- C) \$1,060
- D) \$1,110

## Explanation

Over a coupon period the bond earns interest at the yield rate and then drops by the coupon, $\text{BV}_t = \text{BV}_{t-1}(1+i) - Fr$. Here $\text{BV}_t = 1{,}000 \times 1.06 - 50 = 1{,}010$.

**Why not the others**

- **A** subtracts the coupon without adding the interest earned.
- **C** adds the interest earned without subtracting the coupon.
- **D** adds both the interest and the coupon.
