---
id: "capstone-an-144"
exam: "Exam ACIA-CAPSTONE"
topic: "Yield Curve"
learning_objective: "A2. Financial mathematics"
difficulty: hard
type: multi-part
bloom: apply
wiki_link:
  - Concepts/Yield+Curve
  - Concepts/Spot+Rate
  - Concepts/Forward+Rate
  - Concepts/Cash+Flow
points: 10
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-25
  last_checked_by: agent:validate-v1
  content_hash: sha256:7ce6f79d54fe02de4e4e3bb1268a5a1348ffd5afffa3893f8ee2026c8287d448
  sources:
    - "Bean, Determinants of Interest Rates (SOA study note FM-26-17), sections 3.1 and 5, sha256:da8843eec15c93a271c0d75736343f17d32f71f4e80324c36b7da9a214940b90 — https://www.soa.org/globalassets/assets/Files/Edu/2017/fm-determinants-interest-rates.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-acia-capstone/capstone-an-144.md
---

Government bonds that pay annual coupons and trade at par have these yields:

| Term (years) | 1 | 2 | 3 |
| --- | ---: | ---: | ---: |
| Par yield | 3.0% | 3.4% | 3.7% |

## Part a (3 points)

Calculate the three-year spot rate, as a percentage to two decimal places.

### Answer

3.72

### Explanation

Each bond's price is 100, so the zero-coupon prices come out one at a time.

- One year: ${}P_1 = 100/103 = 0.970874$.
- Two years: ${}100 = 3.4P_1 + 103.4P_2$, so ${}P_2 = 0.935194$.
- Three years: ${}100 = 3.7(P_1 + P_2) + 103.7P_3$, so ${}P_3 = 0.896312$.
- The spot rate is ${}0.896312^{-1/3} - 1 = 0.03716$.

## Part b (2 points)

A block of claims is expected to pay \$40 million, \$60 million and \$500 million at the end of years 1, 2 and 3. Calculate its present value on this yield curve, in millions of dollars to one decimal place.

### Answer

543.1

### Explanation

${}40(0.970874) + 60(0.935194) + 500(0.896312) = 543.1$.

## Part c (2 points)

The block's present value falls to \$528.9 million if every spot rate rises by one percentage point, and to \$530.4 million if only the three-year spot rate does. Explain what this shows about the risk in the block.

### Explanation

**Sample answer**

- The two falls are ${}14.2$ and ${}12.7$ million, so about 90% of the block's sensitivity is to the three-year rate, where most of the money is paid.
- A change in the slope of the curve can cost almost as much as a parallel shift. An asset portfolio that matches only the total duration, for example with one-year and ten-year bonds, would still leave the block exposed if the three-year rate moved on its own.

## Part d (3 points)

Real market data are less tidy than the table. Explain how you would build a curve for terms of 1 to 30 years from the prices of traded government bonds.

### Explanation

**Sample answer**

- *Choose the bonds.* Use bonds of one issuer and currency that trade often, and leave out those with features such as call options. Include Treasury bills at the short end.
- *Work from short to long.* Use each bond in order of maturity to solve for the next discount factor, as in part a.
- *Fill the gaps.* Few bonds mature on whole years, and there are none at some terms. Interpolate between known points, or fit a smooth curve that prices all the bonds as closely as possible.
- *Check the result.* Reprice the bonds and look at the errors. Look at the forward rates too, because a curve that seems smooth can hide forward rates that jump or go negative.
- *Allow for market effects.* Very old issues trade less and their prices may be out of line, so give them less weight.

Source: Bean, [*Determinants of Interest Rates*](https://www.soa.org/globalassets/assets/Files/Edu/2017/fm-determinants-interest-rates.pdf) (Society of Actuaries study note FM-26-17, 2017), section 3.1 for rates by term and section 5 for government bonds. The figures and the judgments in part d are the solution's own.
