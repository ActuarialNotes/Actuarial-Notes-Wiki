---
id: "inv101-qfipm-2024s-q6"
exam: "Exam INV-101"
originally_exam: "Exam QFIPM"
topic: "Asset Allocation"
learning_objective: "Portfolio Construction, Management, and Assessment"
difficulty: medium
type: multi-part
year: 2024
session: Spring
wiki_link:
  - Concepts/Asset+Allocation
  - Concepts/Portfolio+Construction
  - Concepts/Public+Equity
points: 0
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:ecd390f85880ed620668f38427e004a1eecda3e3f7dec4a778604f32f502a1f0
  sources:
    - "SOA, INV 101 Curated Past Exam Questions, question 34, pp. 132-134, sha256:eef88e7e54c48f1479665e7659216541b24c91f0a4521e0ab738f312c7d61ea7 — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-inv-101-questions.pdf"
    - "SOA, INV 101 Curated Past Exam Solutions, question 34, pp. 222-226, sha256:6cee3f1c2bcd1ddd9d379a1ae28c7eba056f5db471b057e0003d6881aeaf5b53 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-inv-101-solutions.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-inv-101/inv101-qfipm-2024s-q6.md
---

ATW insurance company has several asset classes supporting its individual life portfolio. ATW uses a strategic asset allocation (SAA) and the assets, which are all domestic, are rebalanced at the end of every year

| Asset Class | Target Allocation | Long-Term Expected Return |
|---|---|---|
| Cash Equivalent | 5% | 0.5% |
| Investment Grade Public Bonds | 40% | 4.0% |
| Private Placement Bond | 20% | 6.0% |
| Public Common Stock | 20% | 8.5% |
| Commercial Mortgage Loan | 10% | 6.5% |
| Real Estate | 5% | 6.0% |

ATW is considering a tactical asset allocation (TAA) for the individual life portfolio to enhance investment return. TAA is frequently based on the following 3 principles:

1) Market prices tell explicitly what returns are available.

2) Relative expected returns reflect relative risk perceptions.

3) Market is rational and mean reverting.

You are given the following facts:

- Public Common Stock: volatility ratio has been exceeding the equity risk premium for 2 years
- Investment Grade Public Bonds: total return has been 1% over the past 5 years

## Part a

(i) Explain principle 1) above

(ii) Explain how principle 1) can help derive the long-term return expectations for Public Common Stocks.

### Explanation

(i)

Market prices tell explicitly what returns are available. Cash yields reveal the immediate nominal return accorded short-term investors. Thus, at least for this and similar pure discount instruments, investors have objective knowledge of prospective returns.

Although prices yield less direct information about prospective return for other asset classes, we can at least make educated estimates. For example, we could use dividend yield plus growth rate to estimate the return to equities. Inevitably, reality will not quite match these expectations. Nevertheless, history suggests that simple objective measures provide a useful, objective guide to future rewards.

(ii)

Public common stock asset class has three components to return: income (dividend yield), growth in income (growth in real dividend), and changing in valuation levels (changes in the values that the market assigns to each dollar of income).

### Examiner Report

This question tested the candidates' understanding of how tactical asset allocation and efficient factor investing may be applied for a life insurance company.

Overall, candidates performed slightly below average in this question. Only a few candidates received most of the points for this question.

Most candidates did as expected and mentioned enough of the principle to earn credit by at least making a reference to use historical and/or market information to project potential returns. Candidates who received less than full credit either left the answer blank or didn't provide enough related content in their answers.

Candidates did poorly for this portion. Some candidates earned credit if the answer mentioned dividend yields, growth, and/or change in valuation. However, the majority of candidates misunderstood, and instead of defining the principle and applying it to long term returns of public stocks, their answer referred to the overweighted or underweighted allocation based on the two-year performance.

## Part b

Describe how principles 2) and 3) above may affect the tactical allocation of the Public Common Stocks and Investment Grade Public Bonds respectively.

### Explanation

When investors perceive more risk, they demand payment for assuming it. If expected equity returns are particularly high compared with bond expected returns, the market is clearly applying a substantial risk premium to stocks.

In the long term, the equity volatility ratio and equity premium measures tend to track one another. In the short term, they provide information when they diverge.

We are given that the equity volatility ratio has been rising faster than the equity risk premium for 2 years. It means we have a bullish indicator for the equity (increase equity holding) because investors expect to be compensated for higher risk.

If the TAA manager can identify departures from equilibrium in the relative pricing of asset classes, the manager may try to exploit them with knowledge that departures from equilibrium compress a proverbial spring that drives the system back towards balance.

We are given that Public Bonds' (Investment Grade) total return has been 1% over the past 5 years, which is below the long-term return of 4%. A reversion to the mean would indicate that we expect the Public Bonds to outperform the recent 5-year experience of 1%.

### Examiner Report

Candidates did as expected on this section. Most candidates understood the concepts of relative expected return reflecting risk perceptions as well as the idea that the market is rational and mean reverting. The candidates that received lower credit failed to correctly predict the overweighting of both stocks and bonds for future allocations.

## Part c

Within the Public Common Stocks asset class, you are asked to consider combining a current market portfolio with factor-replicating portfolios A and B, which replicate factors $F_{A}$ and $F_{B}$ respectively. Portfolio A has no exposure to factor $F_{B}$ and Portfolio B has no exposure to factor $F_{A}$. You have the following views on expected portfolio returns:

| Portfolio | Return in excess of the risk-free rate | Active Return in excess of the market return | Volatility | Active Risk |
|---|---|---|---|---|
| A | | 0.00% | | 4.00% |
| B | | 1.00% | | 2.50% |
| Market | 6.00% | | 15% | |

Returns for portfolio A and B have a correlation of -0.2 and are assumed to be uncorrelated to the market.

Using the generalized Treynor–Black result from the paper "Fundamental of Efficient Factor Investing" by Roger Clarke, Harindra de Silva & Steven Thorley:

(i) Calculate the Maximum possible factor Sharpe ratio for a portfolio composed of the above factors and the market portfolio.

(ii) Calculate the excess return over the risk-free rate of the maximum possible factor Sharpe Ratio portfolio.

### Explanation

(i)

The Sharpe ratio of the Market is 6% / 15% = 0.4 = Market return over the risk free rate / active risk for Information risks below

IR (A) = 0/.04 = 0.0 = Return in excess of market/ active risk of factor portfolio A

IR (B) = .01 / .025 = 0.4 = Return in excess of market/ active risk of factor portfolio B

The Treynor–Black rule is that the maximum possible unconstrained (i.e., long–short portfolio) Sharpe ratio squared = market portfolio Sharpe ratio squared + ( information ratio A squared + information ratio B squared) /( 1 + correlation of A and B):

Using Equation (12) from the reference, the maximum possible factor Sharpe ratio

= (0.4 ^2 + (0.0^2 +0.4^2)/(1+(-0.2)))^(1/2) = 0.6

(ii)

First calculate the weights of the portfolio:

Weight of a factor A is = Standard deviation of Market / (Sharpe ratio of Market \* (1- correlation of portfolios A and B ^2)) \* ((Information ratio A/Active risk A)- correlation AB \*(Information ratio B/Active Risk B))

Weight A = .15/(.4 \* (1- (-.2)^2))\* ((0/.04)-(-.2)\*.4/.025)) = 1.25

Weight B =.15/(.4 \* (1- (-.2)^2))\* ((.4/.025)-(-.2)\*.0/.04)) = 6.25

Weight Market portfolio = 1 – 1.25 – 6.25 = -6.5

Portfolio return = weight market portfolio \* market return over risk free + weight portfolio A \* market return over risk free + weight portfolio B \* market return over risk free

Market return portfolio A = market return over risk free + portfolio A return over market = 0.06 + 0.0 =.06

Market return portfolio B = market return over risk free + portfolio B return over market = 0.06 + 0.01 = .07

Total excess return of maximum possible factor Sharpe Ratio portfolio=-6.5\*.06+1.5\*.06+6.5\*.07 = 12.25%

> [!note] Editor's note
> In (i), the information ratios are divided by $1 - \rho^2 = 0.96$, not $1 + \rho$, which gives a Sharpe ratio of $\sqrt{0.16 + 0.16/0.96} = 0.57$. In (ii), the weight of A should divide both of its terms by A's active risk, 0.04. The SOA divides the second term by B's, 0.025. The weight of A is $\frac{0.15}{0.4 \times 0.96} \times \frac{0 + 0.2 \times 0.4}{0.04} = 0.78$, not 1.25, and the market's weight is then $1 - 0.78 - 6.25 = -6.03$. The last line prints 1.5 and 6.5 where 1.25 and 6.25 are meant. The excess return is 12.25% either way.

### Examiner Report

Candidates did above average on this portion. Most candidates calculated the Maximum Possible Sharpe ratio using the assumption of no correlation as a proxy, and some earned full credit if they used the full formula using the correlation factor. Only a few candidates received lower credit because they didn't complete the equation or left it blank.

Candidates did poorly on this portion. Candidates who earned higher credit used the full formula including the correlation factor. However, many earned a low mark because they didn't apply the formula, only wrote the concept of weights without a full understanding of the concept, or left it blank.
