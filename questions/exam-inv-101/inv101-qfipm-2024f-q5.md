---
id: "inv101-qfipm-2024f-q5"
exam: "Exam INV-101"
originally_exam: "Exam QFIPM"
topic: "Active Management"
learning_objective: "Portfolio Construction, Management, and Assessment"
difficulty: medium
type: multi-part
year: 2024
session: Fall
wiki_link:
  - Concepts/Active+Management
  - Concepts/Passive+Management
points: 0
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:e263d03653dbd72887f1fba8b8a37fadc0a8b6d9d0199b737daf3a4ee6f3f992
  sources:
    - "SOA, INV 101 Curated Past Exam Questions, question 39, pp. 143-146, sha256:eef88e7e54c48f1479665e7659216541b24c91f0a4521e0ab738f312c7d61ea7 — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-inv-101-questions.pdf"
    - "SOA, INV 101 Curated Past Exam Solutions, question 39, pp. 245-250, sha256:6cee3f1c2bcd1ddd9d379a1ae28c7eba056f5db471b057e0003d6881aeaf5b53 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-inv-101-solutions.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-inv-101/inv101-qfipm-2024f-q5.md
---

You were hired by a small life insurance company called ABC Life Insurance as an Investment Actuary. The Chief Investment Officer (CIO) told you that ABC has a small equity portfolio, based on exchanged-traded funds (ETFs).

## Part a

Describe the economically significant differences between conventional index mutual funds and ETF's.

### Explanation

Shareholder accounting at the fund level can be a significant expense for conventional mutual funds in some markets, but ETFs do not have fund level shareholder accounting.

Exchange-traded funds generally pay much higher index license fees than conventional funds.

Exchange-traded funds are often much more tax-efficient than conventional funds in many markets, including the United States.

Users of exchange-traded funds pay transaction costs including commissions to trade them, but for their ongoing shareholders, ETFs provide inherently better protection from the cost of providing liquidity to shareholders who are selling fund shares.

### Examiner Report

This question tests the different approaches and measurement of equity investment, in the context of mutual funds vs. ETFs, passive, semi-active vs. active investment approach, as well as the concept of attribution analysis of risk and return.

Most candidates performed below average on this section. A few candidates correctly mentioned the transaction costs including commissions to trade ETFs. However, most candidates did not state the shareholder accounting expense of mutual funds, as well as the higher index license fees and tax efficiency for ETFs in many markets.

## Part b

ABC Life has been maintaining a passive investment approach in its equity portfolio.

Explain the hidden danger in ABC's approach.

### Explanation

When too many investors rely on passive strategies, market efficiency suffers and opportunities for active managers emerge.

Passive Strategies Are Blind to Relative Value. When an index fund or ETF receives inflows, the fund essentially has no choice but to invest in stocks based on their index allocation at that moment, without any consideration of fundamentals, valuation, or anything else.

Broad over-valuation is an unintended consequence of large, uninterrupted inflows into ETFs and other passive index products.

Instead of blindly allocating to all stocks through a passive strategy, those looking to generate above market returns should be more selective in their investing process.

When an investment process makes no effort to differentiate winners from losers, and instead blindly allocates based on index weights, there is no diligence, no intelligent capital allocation, and eventually, no efficient market.

### Examiner Report

Most candidates performed below average on this section (b). Most candidates correctly mentioned the over-valuation and blind allocation to all stock. However, most candidates did not state the suffering of market efficiency and the lack of differentiating stock winners from losers.

## Part c

A year later, ABC's equity portfolio began to explore semi-active equity management. It evaluated 3 investment managers using Grinold and Kahn's Fundamental Law of Active Management, considering the Information Coefficient (IC) and Breadth to compute the Information Ratio (IR).

Manager A follows 200 stocks with annual forecasts; IC of each forecast is 0.03.

Manager B follows 100 stocks with annual forecasts, IC for each forecast is 0.04.

Manager C follows 300 stocks, with 200 independent forecasts (IC is 0.02 for each), while the remaining 100 are dependent forecast (IC is 0.03 for each).

Assess which manager gives the highest IR.

### Explanation

*Solution by Actuarial Notes (not yet checked by a person). The SOA's solutions print no answer for this part.*

The fundamental law is $IR = IC \times \sqrt{\text{Breadth}}$, where breadth counts independent forecasts only.

| Manager | IC | Breadth | IR |
|---|---|---|---|
| A | 0.03 | 200 | 0.424 |
| B | 0.04 | 100 | 0.400 |
| C | 0.02 | 200 | 0.283 |

Manager C's 100 dependent forecasts add nothing. Manager A has the highest information ratio.

### Examiner Report

Most candidates performed above average on this part (c). Most candidates correctly calculated the IC for Manager A and B. However, a small number of candidates overlooked the dependent forecast (100 of the stocks) for Manager C, in which dependent stocks' IC should contribute nothing to the Manager's IC.

## Part d

The investment team at ABC Life is considering alternatives to its passive approach.

Describe possible limitations of the semi-active stock selection approach.

### Explanation

The first is that any technique (Factor or Smart-beta) that generates positive alpha may become obsolete as other investors try to exploit it.

A successful enhanced indexer is always innovating.

Also, quantitative and mathematical models derived from analysis of historical returns and prices may be invalid in the future.

Markets undergo secular changes, lessening the effectiveness of the past as a guide to the future.

Markets also occasionally undergo shocks that, at least temporarily, render forecasting or risk models ineffective.

### Examiner Report

Most candidates performed below average on this section (d). Most candidates correctly mentioned techniques that generate positive alpha may become obsolete over time. However, most candidates did not mention the other points noted below.

## Part e

Manager X is a US value-oriented portfolio manager. You are given the following:

15% = Manager X's portfolio return

10% = S&P 500 Index return

14% = S&P 500 Value Index return

5% = The active risk taken by the Manager X, based on her investment strategy.

4% = The misfit risk that arises from the Manager X's unintentional deviation from her investment strategy or benchmark.

Calculate

(i) Total active risk of Manager X

(ii) IR of Manager X

### Explanation

(e) (i) Active Risk

Active Risk = SQRT(True Active Risk^2 + Misfit Risk^2)

Active Risk = SQRT(0.05^2 + 0.04^2)

Active Risk = SQRT(0.0025 + 0.0016)

Active Risk = SQRT(0.0041) = 0.064031242..

So the Total Active Risk of Manager X is 6.403%

(ii) Information Ratio (IR)

The Information Ratio (IR) measures a portfolio manager's true risk-adjusted return by dividing the portfolio's true active return (portfolio return minus benchmark return) by the active risk.

Since Manager X is a value-oriented manager, the S&P 500 Value Index (14%) is a better benchmark than the S&P 500 Index (10%).

True Active Return = Portfolio Return – S&P 500 Value Benchmark Return

True Active Return = 15% - 14% = 1%

Now, we can calculate the true Information Ratio (IR) of Manager X:

IR = True Active Return / True Active Risk

IR = 1% / 6.403%

IR = 0.156 = 15.6%

> [!note] Editor's note
> In (ii), the information ratio divides by the true active risk of 5%, not the total of 6.403%, as the answer's own formula and the examiner's comment say. It is $1\% / 5\% = 0.20$.

### Examiner Report

Most candidates performed above average on this section (3). Most candidates correctly calculated the active risk and active return. However, a few candidates did not use the formula of IR correctly, which is the ratio True Active Return / True Active Risk.

## Part f

Explain how the distinction between "true" and "misfit" can be used in portfolio construction optimization.

### Explanation

By disaggregating each of the active risk and return into two components, it is possible to create optimal solutions that maximize total active return at every level of total active risk, and that also for the optimal level of ''misfit'' risk.

Although it may seem that no ''misfit'' risk is desired, a nonzero amount of "misfit" risk may actually be optimal, because a high level of ''true'' active return may more than compensate for a given level of ''misfit'' risk.

### Examiner Report

Most candidates performed poorly on this section (f). Most candidates stated the definitions of "true" and "misfit" risk and return without explaining the connection between the two in the context of portfolio construction optimization.
