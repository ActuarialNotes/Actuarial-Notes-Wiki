---
id: "f2ila-an-036"
exam: "Exam F2ILA"
topic: "Investment Strategy"
learning_objective: "Relationship between the product features, risks, assumptions, and modelling"
difficulty: hard
type: multi-part
bloom: evaluate
wiki_link:
  - Concepts/Investment+Strategy
  - Concepts/LICAT
points: 8
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-24
  last_checked_by: agent:validate-chk-f2ila
  content_hash: sha256:ef2cd882145619fd609da5fb57b84f37ef9b42e417132f9a50df42b0a7f681bb
  sources:
    - "OSFI, Life Insurance Capital Adequacy Test (2025), chapter 3, sections 3.1.2-3.1.4, sha256:4f678048d67f50eb46a8772182e23b6319c072a583fc15da55667f904d9e34f8 — https://www.osfi-bsif.gc.ca/en/guidance/guidance-library/life-insurance-capital-adequacy-test-2025-chapter-3-credit-risk-balance-sheet-items"
    - "OSFI, Life Insurance Capital Adequacy Test (2025), chapter 5, sections 5.1 and 5.2.1, sha256:cd285f2447a0334247b364bb2b17ef305fb4967535017ef63369f5988b7d691e — https://www.osfi-bsif.gc.ca/en/guidance/guidance-library/life-insurance-capital-adequacy-test-2025-chapter-5-market-risk"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-f2ila/f2ila-an-036.md
---

A Canadian life insurer is pricing a permanent policy with guaranteed premiums and benefits. The liabilities will be \$200 million and have a duration of 14. Three investment strategies are proposed. The yields are after expected defaults.

| Strategy | Assets | Expected yield | Duration |
| :--- | :--- | ---: | ---: |
| 1 | 100% Government of Canada bonds | 3.4% | 14 |
| 2 | 80% bonds rated A | 4.3% | 9 |
| | 20% Canadian listed equities | 7.0% | 0 |
| 3 | 60% bonds rated A | 4.3% | 14 |
| | 40% Government of Canada bonds | 3.4% | 14 |

The LICAT factors are 0% for Government of Canada bonds, 3.00% for bonds rated A with an effective maturity of 10 years or more, and 35% for these equities. All the bonds rated A are that long. As a simple measure of interest rate risk, use the loss if interest rates fall by 1 percentage point. Add the pieces of capital, without diversification. Capital costs 8% a year.

## Part a (1 point)

Calculate the capital that strategy 2 needs for credit and equity risk, in \$ millions to one decimal place.

### Answer
18.8

### Explanation

The bonds need ${}160 \times 3.00\% = 4.8$ and the equities ${}40 \times 35\% = 14.0$, which add to **18.8**.

## Part b (4 points)

Calculate the yearly gain of strategies 2 and 3 over strategy 1, after the cost of capital.

### Explanation

In \$ millions:

| | Strategy 2 | Strategy 3 |
| :--- | ---: | ---: |
| Expected yield | ${}0.8(4.3\%) + 0.2(7.0\%) = 4.84\%$ | ${}0.6(4.3\%) + 0.4(3.4\%) = 3.94\%$ |
| Extra return on 200 | 2.88 | 1.08 |
| Credit and equity capital | 18.8 | ${}120 \times 3.00\% = 3.6$ |
| Interest rate capital | 13.6 | 0 |
| Cost of capital at 8% | ${}0.08 \times 32.4 = 2.59$ | ${}0.08 \times 3.6 = 0.29$ |
| **Net gain** | **0.29** | **0.79** |

Interest rate capital for strategy 2: a fall of 1 point adds ${}200 \times 14 \times 1\% = 28.0$ to the liabilities and ${}160 \times 9 \times 1\% = 14.4$ to the bonds, a loss of 13.6. Strategies 1 and 3 match the duration of the liabilities, so they have none.

## Part c (3 points)

Recommend a strategy for this product. State how your answer could change if the policy were participating.

### Explanation

Points to make:

- Strategy 3 has the largest gain after capital, and matches the liabilities.
- Strategy 2 has the highest expected return, but it is mostly a reward for risk, and capital uses up nearly all of it.
- The premiums are guaranteed, so shareholders bear any shortfall.
- On participating business, dividends can absorb part of a loss and the capital requirement can be lower.

**Sample answer.** I recommend strategy 3. It earns \$0.79 million a year more than strategy 1 after the cost of capital, against \$0.29 million for strategy 2, and its duration matches the liabilities. Strategy 2 looks best only if capital is ignored. It has two risks that the insurer can't pass on, because the premiums and benefits are guaranteed. Equities may earn less than 7.0%, and a fall in interest rates raises the liabilities by almost twice as much as the bonds. Pricing on its 4.84% would take credit today for a reward that may not arrive.

The insurer should still check that it can buy enough long bonds rated A, that it isn't relying on a few issuers, and that the cash flows match as well as the duration.

If the policy were participating, the insurer could lower dividends after poor returns. LICAT gives credit for that, so equities would need less capital, and customers might want the higher expected return. Strategy 2 with longer bonds could then be reasonable, if the illustrations and the dividend policy explain that dividends would vary with it.

Source: OSFI, *Life Insurance Capital Adequacy Test (2025)*, [chapter 3](https://www.osfi-bsif.gc.ca/en/guidance/guidance-library/life-insurance-capital-adequacy-test-2025-chapter-3-credit-risk-balance-sheet-items), sections 3.1.2 to 3.1.4, and [chapter 5](https://www.osfi-bsif.gc.ca/en/guidance/guidance-library/life-insurance-capital-adequacy-test-2025-chapter-5-market-risk), sections 5.1 and 5.2.1. The yields and the measure of interest rate risk are the question's own.
