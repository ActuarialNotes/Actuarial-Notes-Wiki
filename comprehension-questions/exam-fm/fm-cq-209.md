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
