---
id: "fm-cq-210"
exam: "Financial Mathematics"
topic: "Callable Bond"
learning_objective: "Bonds"
difficulty: easy
type: multiple-choice
bloom: understand
wiki_link:
  - Concepts/Callable+Bond
answer: "D"
points: 1
verification:
  status: verified
  confidence: high
  last_checked: 2027-01-02
  last_checked_by: agent:validate-v1
  content_hash: sha256:4af8348f49869c4c2e0f3a8fa96efe705aae89fb1a2269cc0cdc0d978b869741
  sources:
    - "SOA Exam FM Sample Solutions, Q42, PDF p.13: at a discount the latest date is worst, sha256:076a1d2dc907b35831c761e49bd4f2541cbaa513f63ad9e635c68c70aec195f5 — https://www.soa.org/globalassets/assets/files/edu/2018/2018-10-exam-fm-sample-solutions.pdf"
    - "Hartman, Stat 274 Theory of Interest, Lecture 5: Bonds (Brigham Young University), pricing a callable bond, PDF p.35, sha256:de2549f317b673627e1aa6c895eabab46ef789bc91143118baf814b2706ffbfa — https://hartman.byu.edu/docs/274Files/Stat274_Lecture5.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/comprehension-questions/exam-fm/fm-cq-210.md
---

A bond at a discount can be called on any of several dates, always at its redemption value. Which redemption date gives the investor the smallest price?

- A) The earliest call date
- B) The last call date before maturity
- C) The call date midway through
- D) The maturity date

## Explanation

At a discount, $Fr < Ci$, the price falls as redemption is put off, so the latest date, maturity, gives the smallest price. The discount is gained as late as possible.

**Why not the others**

- **A** is the worst date for a bond at a premium, whose price rises as redemption is put off.
- **B** stops one date short. Maturity is a possible redemption date too, and it is later.
- **C** cannot be the worst date. With one call price the price moves one way, so the smallest is at an end.
