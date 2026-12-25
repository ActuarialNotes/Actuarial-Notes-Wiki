---
id: "f2ret-an-223"
exam: "Exam F2RET"
topic: "Portfolio Management Process"
learning_objective: "Investments and asset allocation"
difficulty: medium
type: multi-part
bloom: apply
wiki_link:
  - Concepts/Portfolio+Management+Process
  - Concepts/Portfolio+Rebalancing
  - Concepts/Investment+Policy+Statement
points: 10
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-25
  last_checked_by: agent:validate-chk3
  content_hash: sha256:62ad2b1ae5729609db7c5535b7e85d1c428afbff78c41cd24d62f71be4c76a34
  sources:
    - "CFA Institute, The Portfolio Management Process and the Investment Policy Statement (2018), section 5.3.1, sha256:3c84dc9476ef1bf2c95879ca1a94302587d8887668444a06130ed77304821907 — https://www.cfainstitute.org/-/media/documents/article/refresher-readings-free/rr-2018-l2v6r47.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-f2ret/f2ret-an-223.md
---

A defined benefit plan starts the year with \$600 million, invested at the policy weights in its investment policy statement (IPS).

| Asset class | Policy weight | Permitted range | Return this year |
|:--|--:|:--|--:|
| Equities | 50% | 45% to 55% | 18% |
| Long bonds | 40% | 35% to 45% | -6% |
| Infrastructure | 10% | 7% to 13% | 4% |

On the last day of the year the plan pays \$24 million of benefits, net of contributions. The IPS requires the weights to be checked just before that payment. If any weight is outside its range, the portfolio must be returned to the policy weights once the payment is made.

## Part a (3 points)

Show that rebalancing is required.

### Explanation

**Sample answer**

| Asset class | Start | End | Weight |
|:--|--:|--:|--:|
| Equities | 300.0 | 354.0 | 55.1% |
| Long bonds | 240.0 | 225.6 | 35.1% |
| Infrastructure | 60.0 | 62.4 | 9.7% |
| Total | 600.0 | 642.0 | 100.0% |

Amounts are in millions of dollars. Equities are just above their 55% limit, so the plan must rebalance. Bonds are just inside their range.

## Part b (3 points)

Calculate the trades that pay the benefits and return the portfolio to its policy weights.

### Explanation

**Sample answer**

- The total after the payment is ${}642 - 24 = \$618$ million. The targets are 50%, 40% and 10% of that: \$309.0, \$247.2 and \$61.8 million.
- Sell ${}354.0 - 309.0 = \$45.0$ million of equities.
- Buy ${}247.2 - 225.6 = \$21.6$ million of long bonds.
- Sell ${}62.4 - 61.8 = \$0.6$ million of infrastructure.
- The sales raise \$45.6 million, which pays for the bonds and the \$24 million of benefits.

## Part c (2 points)

The staff suggest a cheaper rule: pay the benefits by selling equities only, then check the ranges. What would the weights be, and what is one argument for and one against the rule?

### Explanation

**Sample answer**

- Equities are ${}(354 - 24)/618 = 53.4\%$, long bonds 36.5% and infrastructure 10.1%. All are inside their ranges, so no other trade is needed.
- **For:** it uses a payment the plan has to make anyway, so it trades less. It also avoids selling infrastructure, which is slow and costly to sell.
- **Against:** the plan stays overweight in equities and underweight in the long bonds that match its liabilities. Another good year for equities would soon breach the range again.

## Part d (2 points)

In the next year the employer closes the plan to new members, and the staff want to move the policy weight of equities to 35%. Which stage of the portfolio management process does this belong to, and who should decide it?

### Explanation

**Sample answer**

- It belongs to planning. The plan's circumstances have changed, because its liabilities will mature and its horizon will shorten. The IPS and the strategic asset allocation have to be reviewed.
- The administrator, or the committee it has given the task to, should decide it. The staff can recommend it. They may return the weights to policy, but a new policy weight isn't rebalancing.

Source: CFA Institute, [The Portfolio Management Process and the Investment Policy Statement](https://www.cfainstitute.org/-/media/documents/article/refresher-readings-free/rr-2018-l2v6r47.pdf) (2018), section 5.3.1, for monitoring, rebalancing and changes in circumstances. The comparison in part c is reasoning from the figures.
