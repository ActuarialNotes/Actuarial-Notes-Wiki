---
id: "fm-an-252"
exam: "Financial Mathematics"
topic: "Callable Bond"
learning_objective: "Bonds"
difficulty: easy
type: multiple-choice
kind: comprehension
bloom: understand
wiki_link:
  - Concepts/Callable+Bond
answer: "A"
points: 1
verification:
  status: unverified
  confidence: null
  last_checked: null
  last_checked_by: null
  content_hash: sha256:9ba314e111c6154fec58035706795c5b49382c6e6164a4b35f563c30093d5181
  sources: []
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-fm/fm-an-252.md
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
