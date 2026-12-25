---
id: "capstone-an-353"
exam: "Exam ACIA-CAPSTONE"
topic: "Asset Valuation Method"
learning_objective: "A3. Business, economics, and finance"
difficulty: medium
type: multi-part
bloom: apply
wiki_link:
  - Concepts/Asset+Valuation+Method
points: 6
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-25
  last_checked_by: agent:validate-chk-cap-c4b
  content_hash: sha256:2b174ab55655332b825f8c0f6f756e5eb896d39ec933d0629c5569b13e076e80
  sources:
    - "Actuarial Standards Board, ASOP No. 44, sections 3.2.1, 3.3 and 3.4.1, sha256:1a58b9159a1d9f556e6b03ac256b029f9691b6d5de697ace649ff5a371b5c299 — https://www.actuarialstandardsboard.org/asops/selection-use-asset-valuation-methods-pension-valuations/"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-acia-capstone/capstone-an-353.md
---

A pension plan's market value was \$60.0 million a year ago. During the year it received contributions of \$4 million and paid benefits of \$5 million, both at mid-year. The market value is now \$57.0 million. The actuary assumes a return of 5% a year.

The plan recognizes each year's investment gain or loss in equal parts over four years, starting with the year in which it arises. The gains of the previous two years were \$2.4 million (last year) and -\$1.2 million (the year before that).

## Part a (3 points)

Calculate this year's investment gain or loss, and the smoothed value of the assets.

### Answer
A loss of \$4.98 million; smoothed value \$59.83 million

### Explanation

In millions of dollars:

- The expected market value is ${}60(1.05) + (4 - 5)(1.05)^{1/2} = 61.975$.
- The gain is ${}57.0 - 61.975 = -4.975$, a loss.
- Three quarters of this year's loss, half of last year's gain and a quarter of the loss before it are still to be recognized: ${}0.75(-4.975) + 0.50(2.4) + 0.25(-1.2) = -2.831$.
- The smoothed value is ${}57.0 - (-2.831) = 59.83$.

## Part b (1 point)

The plan also requires the value to lie between 96% and 104% of market value. State the value it uses.

### Answer
\$59.28 million

### Explanation

The upper limit is ${}1.04 \times 57.0 = 59.28$, which is below 59.83. The limit applies, and \$0.55 million more of the loss is recognized now.

## Part c (2 points)

State whether a smoothed value suits each purpose, and explain: (i) setting the contributions to a plan that will continue; (ii) finding out whether the plan could pay all its benefits if it were wound up today.

### Explanation

- (i) It suits this purpose. Smoothing keeps one year's market fall or rise from moving the contribution sharply, and the loss is still recognized over the next few years.
- (ii) It doesn't suit this purpose. On a wind-up the assets would be sold, so the value needed is the market value less the costs of selling. The smoothed value counts \$2.28 million that the plan doesn't have.

Source: Actuarial Standards Board, *ASOP No. 44, Selection and Use of Asset Valuation Methods for Pension Valuations* (https://www.actuarialstandardsboard.org/asops/selection-use-asset-valuation-methods-pension-valuations/); Actuarial Notes, *Asset Valuation Method*.
