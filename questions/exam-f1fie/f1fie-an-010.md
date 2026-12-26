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
  status: verified
  confidence: high
  last_checked: 2026-12-25
  last_checked_by: agent:validate-chk-f1fie-c
  content_hash: sha256:0c99d045433dc382f775b885d6dc764ed7e668c055ef4a54c1816a6e1b3696c2
  sources:
    - "An Introduction to Financial Derivatives: Open Lecture Notes, Exercise 3.7, p.71, and Exercise 6.9, p.122, sha256:49d8cd318c822708f3ae8ffd88f506c808622ae531c86465b844915e0b1b2cca — https://arxiv.org/pdf/2611.01355"
    - "IMF Staff Papers - Volume 50, Number 3, 2003 - An Unbiased Appraisal of Purchasing Power Parity by Paul Cashin and C. John McDermott (December 2003), abstract, p.321, note 2, p.322, and section II, sha256:45fa5a349bf0171a211b6d93516f395da709e0465ba757af820bc24f484145c6 — https://imf.org/external/pubs/ft/staffp/2003/03/pdf/cashin.pdf"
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

- Purchasing power parity describes where the exchange rate tends to go. Rates can stay well away from it for years. Earlier studies put the time for half of a gap to close at three to five years. One reason is that many goods and services aren't traded and the two countries' price indexes measure different baskets. The liability is due on one date.
- Even if parity held, it would protect the real value of the investment. The liability is a fixed number of Canadian dollars, so the insurer also needs actual inflation in both countries to match what was expected.
- The two calculations are close here because the yield gap is close to the inflation gap. That doesn't turn the forecast into a contract.

**Recommendation.** Sell the 10 million foreign units forward at 1.0318, or swap the payment into Canadian dollars. This fixes C\$10.32 million, which covers the liability whatever the exchange rate. The insurer should check that an 8-year contract is available at a fair price, and allow for the counterparty's credit risk and for collateral calls. If the contract is too costly, a Canadian bond is the simpler match.

Leaving the currency open can be justified only if the insurer has the capital and the appetite for the loss in part b.

Source: Lorig, *An Introduction to Financial Derivatives* ([lecture notes](https://arxiv.org/pdf/2611.01355)), Exercise 6.9, for the no-arbitrage forward rate; Cashin and McDermott, *An Unbiased Appraisal of Purchasing Power Parity* ([IMF Staff Papers, 2003](https://imf.org/external/pubs/ft/staffp/2003/03/pdf/cashin.pdf)), for how long gaps from parity last. The figures and the assessment are the solution's own.
