---
id: "fm-cq-213"
exam: "Financial Mathematics"
topic: "Non-Callable Bond"
learning_objective: "Bonds"
difficulty: easy
type: multiple-choice
bloom: understand
wiki_link:
  - Concepts/Non-Callable+Bond
answer: "A"
points: 1
verification:
  status: verified
  confidence: high
  last_checked: 2027-01-02
  last_checked_by: agent:validate-v1
  content_hash: sha256:0c7fa73e082766b24999c8be1e89115faa29b8d56ef1b62fe40fbefa2ec0697e
  sources:
    - "Hartman, Stat 274 Theory of Interest, Lecture 5: Bonds (Brigham Young University), pricing a callable bond, PDF p.35, sha256:de2549f317b673627e1aa6c895eabab46ef789bc91143118baf814b2706ffbfa — https://hartman.byu.edu/docs/274Files/Stat274_Lecture5.pdf"
    - "SOA Exam FM Sample Solutions, Q136, PDF p.37, sha256:076a1d2dc907b35831c761e49bd4f2541cbaa513f63ad9e635c68c70aec195f5 — https://www.soa.org/globalassets/assets/files/edu/2018/2018-10-exam-fm-sample-solutions.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/comprehension-questions/exam-fm/fm-cq-213.md
---

A bond selling at a premium is non-callable. A version of it that can be called at par is priced for the same minimum yield. How does the callable version's price compare?

- A) It is lower, priced to the earliest call date
- B) It is lower, priced to the latest call date
- C) It is the same, priced to the maturity date
- D) It is higher, priced to the earliest call date

## Explanation

At a premium the worst date for the investor is the earliest call date, and the price to that date is lower than the price to maturity.

**Why not the others**

- **B** picks the latest call date, which is not the worst one for a bond at a premium.
- **C** is the case of a bond at a discount, where both versions are priced to maturity.
- **D** has the right date and the wrong direction. Pricing a premium bond to an earlier date lowers its price.
