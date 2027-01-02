---
id: "fm-cq-209"
exam: "Financial Mathematics"
topic: "Callable Bond"
learning_objective: "Bonds"
difficulty: easy
type: multiple-choice
bloom: understand
wiki_link:
  - Concepts/Callable+Bond
answer: "A"
points: 1
verification:
  status: verified
  confidence: high
  last_checked: 2027-01-02
  last_checked_by: agent:validate-v1
  content_hash: sha256:10c034d353ee622b2a1dbb4516a3f33b856b1b7b082521553c2298fd9b1f8833
  sources:
    - "SOA Exam FM Sample Solutions, Q41, PDF p.12, and Q136, PDF p.37: the most a buyer will pay is the smallest price, sha256:076a1d2dc907b35831c761e49bd4f2541cbaa513f63ad9e635c68c70aec195f5 — https://www.soa.org/globalassets/assets/files/edu/2018/2018-10-exam-fm-sample-solutions.pdf"
    - "Hartman, Stat 274 Theory of Interest, Lecture 5: Bonds (Brigham Young University), pricing a callable bond, PDF p.35, sha256:de2549f317b673627e1aa6c895eabab46ef789bc91143118baf814b2706ffbfa — https://hartman.byu.edu/docs/274Files/Stat274_Lecture5.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/comprehension-questions/exam-fm/fm-cq-209.md
---

An investor wants to be sure of a yield of at least $i$ on a callable bond, and works out its price at that yield for each possible redemption date. Which of those prices is the most the investor can pay?

- A) The smallest of them
- B) The largest of them
- C) The average of them
- D) The one for the maturity date

## Explanation

The investor does not know when the bond will be redeemed, and so assumes the date that is worst for the investor. Paying the smallest price, $\min_m\left(Fr\,a_{\overline{m}|i} + C_m\,v^m\right)$, gives a yield of at least $i$ whichever date the issuer chooses.

**Why not the others**

- **B** gives a yield below $i$ if the bond is redeemed on any other date.
- **C** gives a yield below $i$ on every date whose price is under the average.
- **D** is one of the prices to test. It is the smallest only in some cases, such as a bond at a discount with one call price throughout.
