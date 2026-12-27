---
id: "f3pc-an-014"
exam: "Exam F3PC"
topic: "Foreign Exchange Risk"
learning_objective: "Risk measurement and assessment"
difficulty: medium
type: multi-part
bloom: apply
wiki_link:
  - Concepts/Foreign+Exchange+Risk
  - Concepts/Currency+Derivative
points: 7
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-chk-pc-new3
  content_hash: sha256:3a025550e76e81ed804a2e255e40fb41245f3e0d0b152d827e35b046166b9eb0
  sources:
    - "OSFI, Minimum Capital Test guideline (2026), section 5.2 (net open position), sha256:c9e2f9936a1a923ae85542d3be934bef36fa8f2aa45e80d11f70893d45596093 — https://www.osfi-bsif.gc.ca/en/guidance/guidance-library/minimum-capital-test-guideline-2026"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-f3pc/f3pc-an-014.md
---

A Canadian insurer holds US\$80 million of assets and has US\$110 million of claim liabilities. The exchange rate is C\$1.35 for one U.S. dollar.

## Part a (2 points)

Calculate the gain or loss in Canadian dollars if the rate moves to C\$1.45, and state which way the insurer is exposed.

### Explanation

The net open position is $80 - 110 = -30$, a short position of US\$30 million.

$$\Delta = -30(1.45 - 1.35) = -3.0$$

The insurer loses **C\$3.0 million**. It owes more U.S. dollars than it holds, so it loses when the U.S. dollar strengthens.

## Part b (3 points)

The insurer had bought US\$30 million forward at C\$1.36. Calculate its gain or loss on the forward and its overall result if the rate is C\$1.45 at delivery.

### Explanation

- Forward: $30(1.45 - 1.36) = 2.7$, a gain of C\$2.7 million.
- Position without the hedge: C\$3.0 million loss.
- Overall: a loss of **C\$0.3 million**.

The C\$0.3 million is the difference between the forward rate and today's rate, $30(1.36 - 1.35)$. The insurer would lose that amount at any exchange rate, because the hedge fixes the price.

## Part c (2 points)

Describe one new risk that the forward brings, and one way to reduce the exposure without a derivative.

### Explanation

**New risk** (either one): credit risk, because the counterparty may not pay when the forward has a gain, or liquidity risk, because the insurer may have to post collateral when the forward has a loss.

**Without a derivative:** move US\$30 million of Canadian assets into U.S. dollar assets, so that assets and liabilities in that currency match. Reinsuring the U.S. dollar claims with payment in U.S. dollars also works.
