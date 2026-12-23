---
id: "inv101-qfipm-2024f-q8"
exam: "Exam INV-101"
originally_exam: "Exam QFIPM"
topic: "Investment Benchmark"
learning_objective: "Portfolio Construction, Management, and Assessment"
difficulty: medium
type: multi-part
year: 2024
session: Fall
wiki_link:
  - Concepts/Investment+Benchmark
  - Concepts/Performance+Measurement
  - Concepts/Hedge+Fund
  - Concepts/Portfolio+Construction
points: 0
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:1cca77909379daf3735eb3d7d50c96d3efa471e390c38be11d475c97d484958c
  sources:
    - "SOA, INV 101 Curated Past Exam Questions, question 41, pp. 147-148, sha256:eef88e7e54c48f1479665e7659216541b24c91f0a4521e0ab738f312c7d61ea7 — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-inv-101-questions.pdf"
    - "SOA, INV 101 Curated Past Exam Solutions, question 41, pp. 253-257, sha256:6cee3f1c2bcd1ddd9d379a1ae28c7eba056f5db471b057e0003d6881aeaf5b53 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-inv-101-solutions.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-inv-101/inv101-qfipm-2024f-q8.md
---

Your manager, in creating a new asset portfolio, has decided which asset classes to include and which to exclude from the portfolio.

## Part a

Describe three additional steps in designing this new investment portfolio.

### Explanation

Design of a portfolio involves at least three additional steps:

- Decide upon the normal, or long-term, weights for each of the asset classes allowed in the portfolio
- Strategically altering the investment mix weights away from normal in an attempt to capture excess returns from short-term fluctuations in asset class prices (market timing)
- Select individual securities within an asset class to achieve superior returns relative to that asset class (security selection).

### Examiner Report

This question tests performance valuation and benchmark selection.

The candidates performed as expected on this section. Most were able to describe additional steps to portfolio design. Many candidates did not receive credit for describing steps to select asset classes even though the problem had indicated that asset classes were already chosen.

## Part b

Critique the benchmarks below in measuring portfolio performance.

(i) Investment style index

(ii) Factor model

### Explanation

Investment style index

Pros

- Well known
- Easy to understand: Benchmark corresponds to the manager's investment style
- Widely available: Common style indices already exist for reference

Cons
- Some style indexes contain weightings in certain securities and economic sectors that are much larger than what many managers consider prudent.
- The definition of investment style implied in the benchmark may be ambiguous or inconsistent with the investment process of the manager being evaluated.
- Differing definitions of investment style at times can produce rather extreme return differentials.

Factor model

Pros

- Captures the systematic sources of return that affect an account's performance
- Helps managers and fund sponsors better understand a manager's investment style

Cons

- Not always intuitive to the fund sponsor and particularly to the investment managers
- Ambiguous. We can build multiple benchmarks with the same factor exposures, but each can earn different returns.
- The composition of a factor-based benchmark is not specified with respect to the constituent securities and their weights, we cannot verify all the validity criteria (the benchmark may not be investable, for example).

### Examiner Report

Candidates performed as expected in this section. Some candidates received full credit for listing both pros and cons to each benchmark. Some candidates received partial credit for only listing cons.

## Part c

A fund has the following cash flows and quarterly simple returns.

| Quarter | Cash flow | Quarterly simple Return |
|---|---|---|
| 0 | 1000 | |
| 1 | 0 | 0.06 |
| 2 | 500 | -0.03 |
| 3 | 0 | 0.05 |
| 4 | 0 | 0.02 |

Calculate both the time-weighted rate of return (TWR) and the money-weighted rate of return (MWR) over the year.

### Explanation

*Solution by Actuarial Notes (not yet checked by a person). The SOA's solutions point to an Excel file it doesn't publish.*

TWR $= 1.06 \times 0.97 \times 1.05 \times 1.02 - 1 = 10.12\%$.

The MWR depends on when in quarter 2 the 500 is paid. Either assumption was accepted.

| 500 paid at | Value at the end of quarter 4 | Quarterly rate $r$ | MWR for the year |
|---|---|---|---|
| End of quarter 2 | $(1{,}000 \times 1.06 \times 0.97 + 500) \times 1.05 \times 1.02 = 1{,}636.70$ | 2.64% | 10.99% |
| Start of quarter 2 | $(1{,}000 \times 1.06 + 500) \times 0.97 \times 1.05 \times 1.02 = 1{,}620.64$ | 2.13% | 8.80% |

The quarterly rate solves $1{,}000(1+r)^4 + 500(1+r)^2 = 1{,}636.70$ in the first case and $1{,}000(1+r)^4 + 500(1+r)^3 = 1{,}620.64$ in the second.

### Examiner Report

Candidates performed above average in this section. Most candidates received partial credit for correctly calculating the portfolio values and time-weighted rate. Some candidates did not annualize the rate after deriving the quarterly return. As the problem did not specify whether cash flows occurred at the beginning or end of the quarter, answers using either assumption were accepted.

## Part d

A hedge fund is holding substantial short positions in certain assets.

Explain the challenges in determining the rate of return in a long/short hedge fund.

### Explanation

In theory, the net assets of a long-short portfolio could be zero; the value of the portfolio's long positions equal the value of the portfolio's short positions. In this case, the beginning market value would be zero and the account's rate of return would be either positive infinity or negative infinity. In the real world of long-short investing, an account will typically have a positive net asset value due to various margin and administrative requirements. However, as the net asset value gets smaller and approaches zero, the account's return will become nonsensically extreme (large positive or large negative).

### Examiner Report

Candidates performed below average in this section. Many candidates received partial credit for indicating that long and short positions interfere with the account value and return calculation. A common error was describing items that were not relevant to rate of return or not explaining how their points connect to the return calculation.

## Part e

Describe the difficulty in creating benchmarks for hedge funds and recommend a solution.

### Explanation

A wide variety of active investment strategies fall under the category of hedge funds. Some hedge fund managers have very clearly definable investment universes composed of highly liquid, daily priced securities. Other hedge fund managers, such as macro hedge fund managers, take rapidly changing long-short leveraged positions in an array of asset categories ranging from equities to commodities, which present significant benchmark-building challenges.

Solutions to create benchmarks:

- Construct separate long and short benchmarks, then combine in appropriate proportions to create a valid benchmark. This requires the historical returns and holdings of the manager's long and short portfolios.
- Use the Sharpe ratio or information ratio. This is a measure of excess returns over a risk-free return relative to the volatility of returns. It can be calculated without reference to the manager's underlying investment universe. Typically, a hedge fund's Sharpe ratio is compared to that of a universe of other hedge funds that have investment mandates assumed to resemble those of the hedge fund under evaluation.

### Examiner Report

Candidates performed above average in this section. Most candidates received full credit for describing an issue and proposing an appropriate solution. Some candidates did not adequately explain how their items would be an issue in benchmarking or did not provide a reasonable solution.
