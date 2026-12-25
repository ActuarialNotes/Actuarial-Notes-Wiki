---
id: "f1fie-an-010"
exam: "Exam F1FIE"
topic: "Foreign Exchange Market"
learning_objective: "Introduction to option pricing theory"
difficulty: hard
type: multi-part
bloom: evaluate
wiki_link:
  - Concepts/Foreign+Exchange+Market
points: 9
verification:
  status: unverified
  confidence: null
  last_checked: null
  last_checked_by: null
  content_hash: sha256:f382dcc7573fc0754187b7fbb917d59c3f3b936cc3b3555f2c34843fe6dd6017
  sources: []
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-f1fie/f1fie-an-010.md
---

A Canadian insurer must pay C\$10.2 million in 8 years. It has bought a foreign zero-coupon bond that pays 10 million foreign units on that date.

| | Canada | Foreign country |
| :--- | ---: | ---: |
| Expected inflation | 2.0% | 4.5% |
| 8-year zero-coupon yield, annual effective | 3.0% | 5.5% |

The spot rate is 1.2500 Canadian dollars per foreign unit. The investment manager says: "Purchasing power parity protects us, so there is no need to hedge the currency."

## Part a (3 points)

Calculate the exchange rate in 8 years implied by relative purchasing power parity, and the no-arbitrage forward rate for 8 years. Convert the bond's payment at each.

### Explanation

$$S_8 = 1.2500\left(\frac{1.020}{1.045}\right)^8 = 1.0299 \qquad F = 1.2500\left(\frac{1.030}{1.055}\right)^8 = 1.0318$$

The payment is worth C\$10.30 million at the first rate and C\$10.32 million at the second. Either is enough for the liability of C\$10.2 million.

## Part b (2 points)

Suppose the exchange rate in 8 years is 15% below the parity rate. Calculate the insurer's shortfall.

### Explanation

The rate is ${}0.85 \times 1.0299 = 0.8754$, and the payment is worth C\$8.75 million. The shortfall is ${}10.20 - 8.75 = \textbf{C\$1.45}$ **million**.

## Part c (4 points)

Assess the manager's statement, and recommend what the insurer should do.

### Explanation

**Assessment.** The statement mixes up a tendency and a guarantee.

- Purchasing power parity describes where the exchange rate tends to go. Rates can stay well away from it for years, because many goods and services aren't traded and the two countries' price indexes measure different baskets. The liability is due on one date.
- Even if parity held, it would protect the real value of the investment. The liability is a fixed number of Canadian dollars, so the insurer also needs actual inflation in both countries to match what was expected.
- The two calculations are close here because the yield gap is close to the inflation gap. That doesn't turn the forecast into a contract.

**Recommendation.** Sell the 10 million foreign units forward at 1.0318, or swap the payment into Canadian dollars. This fixes C\$10.32 million, which covers the liability whatever the exchange rate. The insurer should check that an 8-year contract is available at a fair price, and allow for the counterparty's credit risk and for collateral calls. If the contract is too costly, a Canadian bond is the simpler match.

Leaving the currency open can be justified only if the insurer has the capital and the appetite for the loss in part b.

Source: Lorig, *An Introduction to Financial Derivatives* ([lecture notes](https://arxiv.org/pdf/2611.01355)), Exercise 6.9, for the no-arbitrage forward rate. The figures and the assessment are the solution's own.
