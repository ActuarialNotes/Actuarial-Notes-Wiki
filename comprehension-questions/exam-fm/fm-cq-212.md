---
id: "fm-cq-212"
exam: "Financial Mathematics"
topic: "Non-Callable Bond"
learning_objective: "Bonds"
difficulty: easy
type: multiple-choice
bloom: understand
wiki_link:
  - Concepts/Non-Callable+Bond
answer: "D"
points: 1
verification:
  status: verified
  confidence: high
  last_checked: 2027-01-02
  last_checked_by: agent:validate-v1
  content_hash: sha256:deaca138f6834cef34f73ee2d65de3842c0aac4d4a34bdf11066d7cd9625b649
  sources:
    - "Hartman, Stat 274 Theory of Interest, Lecture 5: Bonds (Brigham Young University), pricing a callable bond, PDF p.35, sha256:de2549f317b673627e1aa6c895eabab46ef789bc91143118baf814b2706ffbfa — https://hartman.byu.edu/docs/274Files/Stat274_Lecture5.pdf"
    - "SOA Exam FM Sample Solutions, Q42, PDF p.13: at a discount the latest date is worst, sha256:076a1d2dc907b35831c761e49bd4f2541cbaa513f63ad9e635c68c70aec195f5 — https://www.soa.org/globalassets/assets/files/edu/2018/2018-10-exam-fm-sample-solutions.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/comprehension-questions/exam-fm/fm-cq-212.md
---

A bond is at a discount, and a callable version of it can be called at the same redemption value. For the same minimum yield, how do the two prices compare?

- A) The callable version costs more
- B) The callable version costs less
- C) It depends on the number of call dates
- D) The two versions cost the same

## Explanation

At a discount the worst redemption date for the investor is the maturity date, so the callable bond is priced to maturity. That is the non-callable bond's price.

**Why not the others**

- **A** has the investor paying more for a bond the issuer can end. The callable price is the smallest over the redemption dates, and maturity is one of them.
- **B** is the case of a bond at a premium.
- **C** makes the number of dates matter. Only the worst date does, and here it is maturity.
