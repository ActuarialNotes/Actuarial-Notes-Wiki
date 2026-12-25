---
id: "f2fie-an-020"
exam: "Exam F2FIE"
topic: "Portfolio Rebalancing"
learning_objective: "Asset allocation"
difficulty: medium
type: multi-part
bloom: evaluate
wiki_link:
  - Concepts/Portfolio+Rebalancing
  - Concepts/Asset+Allocation
points: 7
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-25
  last_checked_by: agent:validate-chk-f2fie-b
  content_hash: sha256:e8a0bf6ccd0e6400a08e533a52b24ddb990791d91d453ebf4f1f96b07efccce2
  sources:
    - "Finding Your Balance: Tradeoffs and Decisions in Portfolio Rebalancing | Dimensional, tolerance bands and trading cost, sha256:e7dfda56aed3d62cc73db1831ce90abe6741fc70b232bd9b6dd6ea9a7f5af1ba — https://www.dimensional.com/de-de/insights/finding-your-balance-tradeoffs-and-decisions-in-portfolio-rebalancing"
    - "Rebalancing your portfolio: How to rebalance | Vanguard, rebalancing at a threshold, sha256:fa9d180198e561c2f61ccc28d9c62f6366a0536e2c38b4364f03b405af5f5b4d — https://investor.vanguard.com/investor-resources-education/portfolio-management/rebalancing-your-portfolio"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-f2fie/f2fie-an-020.md
---

A pension fund of \$800 million has these targets: 55% equities, 35% bonds and 10% real estate. Its policy says that a class is rebalanced to its target when its weight is more than 4 percentage points away. Over the year equities return +18%, bonds -4% and real estate +6%. There are no other cash flows.

## Part a (2 points)

Calculate the three weights at the end of the year, and state which classes have triggered the rule.

### Answer

Equities 59.5%, bonds 30.8%, real estate 9.7%. Equities and bonds have triggered the rule.

### Explanation

| Class | Start | End | Weight | Difference |
| :--- | ---: | ---: | ---: | ---: |
| Equities | 440.0 | 519.2 | 59.5% | +4.5 |
| Bonds | 280.0 | 268.8 | 30.8% | -4.2 |
| Real estate | 80.0 | 84.8 | 9.7% | -0.3 |
| Total | 800.0 | 872.8 | 100% | |

## Part b (2 points)

Calculate the trades needed to bring all three classes to target, and explain a practical difficulty with one of them.

### Answer

Sell \$39.2 million of equities; buy \$36.7 million of bonds and \$2.5 million of real estate

### Explanation

The targets are ${}0.55(872.8) = 480.0$, ${}0.35(872.8) = 305.5$ and ${}0.10(872.8) = 87.3$.

Real estate can't be bought in small amounts at short notice. Buildings sell in large units, and a fund may accept money only at certain dates. Its year-end value is also an appraisal, so the measured shortfall is uncertain. Its weight is well inside the range, and the fund can put the \$2.5 million in bonds for now.

## Part c (3 points)

A trustee makes two proposals. First, wait, because equities have momentum. Second, widen the range for equities to 10 points, "so that this doesn't come up so often". Evaluate each proposal.

### Explanation

**Sample answer**

**Waiting.** This is a forecast that equities will keep rising, made after an 18% rise. It is a tactical decision and should be judged as one: who has the authority, within what limit, and against what benchmark? The fund already has more equity risk than its board chose. If the trend continues, rebalancing will give up some return, and that is the price of keeping the risk at the level in the policy.

**Widening.** A wider range can be right. It saves trading costs, and it suits a fund that tolerates more drift. The reason given isn't good enough, though. With 10 points, equities could reach 65% before any trade, which is a different policy. The range should come from the cost of trading, the volatility of each class and the board's tolerance for risk, and it should be set when no trade is pending.

**Recommendation:** rebalance now under the existing rule, and review the ranges at the next policy review. If trading costs are the concern, use futures to sell equity exposure cheaply, or direct new contributions to bonds.

**What earns credit:** waiting recognized as a market view; proper reasons for the width of a range; separation of the rule from today's trade; a recommendation.

Source: Dimensional, [*Finding Your Balance*](https://www.dimensional.com/de-de/insights/finding-your-balance-tradeoffs-and-decisions-in-portfolio-rebalancing), on tolerance bands and the cost of trading; Vanguard, [*Rebalancing your portfolio*](https://investor.vanguard.com/investor-resources-education/portfolio-management/rebalancing-your-portfolio), on rebalancing at a threshold. The figures and the advice on the two proposals are the solution's own.
