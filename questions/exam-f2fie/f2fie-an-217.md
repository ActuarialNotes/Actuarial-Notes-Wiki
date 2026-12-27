---
id: "f2fie-an-217"
exam: "Exam F2FIE"
topic: "Caplet Volatility"
learning_objective: "Advanced option pricing"
difficulty: hard
type: multiple-select
bloom: evaluate
wiki_link:
  - Concepts/Caplet+Volatility
answer: "B, C"
points: 2
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-25
  last_checked_by: agent:validate-v1
  content_hash: sha256:5317c7a4f2036e317bc12a5dbcebb16f70b071d9f463da491d03ed3f4566f61c
  sources:
    - "Bingham, interest rate lecture notes 3a, sha256:2461986911df571991ec17743d25f8e03fb97a3ffba892cec350d0604ce37694 — https://www.ma.ic.ac.uk/~bin06/ULL-Int/ullint3a.pdf"
    - "Haugh, Market Models, sha256:659cf486dc8fcd226c99d8f660388362cee0baa0e7f89728ebfe08a55d856a54 — http://www.columbia.edu/~mh2078/market_models.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-f2fie/f2fie-an-217.md
---

An analyst is fitting short-rate models to quoted caplet volatilities, which rise to a peak at about three years and then fall. Which of these statements are correct?

Select every option that applies.

- A) A Vasicek model with constant parameters, once shifted to fit the yield curve, will also match the hump at every maturity.
- B) Fitting to prices in dollars gives most influence to the caplets that cost the most, so short caplets may be fitted badly.
- C) Letting the volatility parameter vary with time can match every quote today but may imply odd volatilities at later dates.
- D) The volatility parameter of a one-factor normal model can be read directly from the quoted Black volatility of the shortest caplet.
- E) Flat volatilities can be used in place of spot volatilities, because the two are equal when the curve is humped.

## Explanation

**B** is correct. Squared dollar errors are largest for expensive caplets, which are usually the long ones. Errors in volatility or in percentages spread the weight.

**C** is correct. The extra freedom gives an exact fit, and the future volatility structure it implies may look like nothing seen in the market.

**Why not the others**

- **A** — The shift fits bond prices only. Two constants for volatility can't reproduce a hump at every maturity.
- **D** — One is in percentage points and the other is a proportion of the forward rate. They have to be compared through the caplet's price.
- **E** — The flat volatility of a cap mixes its caplets' volatilities, and the two are equal only when the spot volatilities are level.

Source: Bingham, [interest rate notes, chapter III](https://www.ma.ic.ac.uk/~bin06/ULL-Int/ullint3a.pdf), on fitting models to caps.
