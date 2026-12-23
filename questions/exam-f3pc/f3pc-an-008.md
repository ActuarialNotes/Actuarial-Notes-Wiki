---
id: "f3pc-an-008"
exam: "Exam F3PC"
topic: "Liquidity Risk"
learning_objective: "Risk measurement and assessment"
difficulty: hard
type: multi-part
bloom: analyze
wiki_link:
  - Concepts/Liquidity+Risk
  - Concepts/Stress+Testing
points: 8
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-chk-pc-new3
  content_hash: sha256:a9eaf19b79fe2d2ed692def0bd4414b0b7f4238ffa8dee1c5c189c230fcf0d57
  sources:
    - "IAIS, Application Paper on Liquidity Risk Management (June 2020), sections 4 and 5, paragraphs 35-47, sha256:63cd8feb0380cad056562e70503ec1b1206d39c258ee7ca761b0044e82b487b9 — https://iais.org/uploads/2022/01/200629-Application-Paper-on-Liquidity-Risk-Management.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-f3pc/f3pc-an-008.md
---

An insurer tests its cash position for the month after a major hailstorm. Amounts are in $\$$ millions.

| Asset | Market value | Haircut |
| :--- | ---: | ---: |
| Cash | 25 | 0% |
| Government bonds | 150 | 5% |
| Corporate bonds | 80 | 15% |
| Public equities | 50 | 30% |
| Commercial mortgages | 95 | Cannot be sold in a month |

Of the government bonds, 30 are pledged as collateral. During the month the insurer must pay claims of 210 and expenses of 15. It expects 30 of premiums. Its reinsurer owes 60 for the storm but will pay only 20 within the month.

## Part a (3 points)

Calculate the ratio of stressed liquid assets to net cash outflow for the month.

### Explanation

**Net outflow:** $210 + 15 - 30 - 20 = 175$. Only the 20 of reinsurance that arrives within the month is counted.

**Stressed liquid assets:** the pledged bonds and the mortgages are left out.

$$25 + (150 - 30)(0.95) + 80(0.85) + 50(0.70) = 25 + 114 + 68 + 35 = 242$$

**Ratio:** $242 / 175 = 1.38$. The insurer meets the month's needs with $\$67$ million to spare.

## Part b (3 points)

In a more severe scenario, the reinsurer is downgraded and pays nothing in the month, a derivative counterparty calls for 25 of cash collateral, and the haircut on corporate bonds rises to 30%. Recalculate the ratio and comment.

### Explanation

**Net outflow:** $210 + 15 - 30 + 25 = 220$.

**Stressed liquid assets:** $25 + 114 + 80(0.70) + 35 = 25 + 114 + 56 + 35 = 230$.

**Ratio:** $230 / 220 = 1.05$.

The insurer still pays, but with only $\$10$ million to spare. A slightly larger storm, or one more day of delay in selling the bonds, would leave it short. Its total assets would still be well above its needs, so this is a problem of timing.

## Part c (2 points)

Recommend two actions, taken before any storm, that would improve the result in part b. Say which figure in the test each one changes.

### Explanation

Any two:

- **Move part of the corporate bonds or mortgages into government bonds or cash.** This lowers the haircuts and raises the stressed liquid assets.
- **Spread the reinsurance over more reinsurers, or agree on faster payment after a large loss.** This raises the reinsurance cash received in the month.
- **Reduce the derivatives, or set aside assets for collateral.** This lowers the collateral outflow.
- **Free the pledged bonds**, by replacing them with assets that would not be sold in a stress. This raises the liquid assets.

Relying on a bank credit line is a weaker answer. The IAIS calls it prudent to assume that such sources are unavailable in a stress.

Source: IAIS, *Application Paper on Liquidity Risk Management* (June 2020), sections 4 and 5.
