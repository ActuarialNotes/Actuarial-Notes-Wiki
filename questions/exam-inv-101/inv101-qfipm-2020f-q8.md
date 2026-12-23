---
id: "inv101-qfipm-2020f-q8"
exam: "Exam INV-101"
originally_exam: "Exam QFIPM"
topic: "Hedge Fund"
learning_objective: "Asset Classes"
difficulty: hard
type: multi-part
year: 2020
session: Fall
wiki_link:
  - Concepts/Hedge+Fund
  - Concepts/Alternative+Investment
  - Concepts/Performance+Measurement
points: 0
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:2ace81012d201d7b64271e3d1fe3d0c78a67a9e9e3c7086fff928098396ae7fa
  sources:
    - "SOA, INV 101 Curated Past Exam Questions, question 3, pp. 12-14, sha256:eef88e7e54c48f1479665e7659216541b24c91f0a4521e0ab738f312c7d61ea7 — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-inv-101-questions.pdf"
    - "SOA, INV 101 Curated Past Exam Solutions, question 3, pp. 16-19, sha256:6cee3f1c2bcd1ddd9d379a1ae28c7eba056f5db471b057e0003d6881aeaf5b53 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-inv-101-solutions.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-inv-101/inv101-qfipm-2020f-q8.md
---

You are the portfolio manager responsible for managing the investment portfolio for an insurance company, focusing on bonds and equities. Your chief risk officer (CRO) wants to diversify the portfolio by adding alternative investments. She is interested in two types of hedge fund investment: Hedged equity and Fund of funds.

## Part a

Describe:

(i) Key features of these two types of hedge fund investments

### Explanation

(i) Hedged equity attempts to look for market opportunities by identifying overvalued and undervalued equity securities. Portfolios are not structured to be market neutral and could be highly concentrated in one position. It is the largest of the various types of hedge fund investments.

Fund of funds is a fund that invests in a number of underlying hedge funds. Typically invest in 10-30 hedge funds thus more diversified, but also more expensive because it has to pay two layers of fees.

### Examiner Report

The candidates performed below average on this part. Some candidates were able to describe the key features of the two hedge fund types. Many candidates were able to explain what survivorship bias is, but only a few candidates were able to identify the potential concern of survivorship bias in these two hedge fund types.

## Part b

Your colleague proposes to use managed futures rather than hedge funds for the following reasons:

1. Unlike hedge funds, which are only available to accredited investors, managed futures are open to broader range of investors and hence are considered to be more liquid.

2. Compensation arrangements tend to be less expensive for managed futures than hedge funds.

3. Managed futures focus on broader macro equity and bond markets whereas hedge funds look for inefficiencies in micro levels of equity and bond markets, so managed futures are easier to trade.

4. Managed futures are very active in spot markets whereas hedge funds mostly trade in derivative markets for hedging purposes.

5. Managed futures are usually less regulated than hedge funds.

Critique your colleague's proposal and the reasons given.

### Explanation

1. Disagree - Both investments only open to accredited investors.

2. Disagree - Compensation arrangements are SIMILAR.

3. Agree - Hedge funds often trade in individual securities and concentrates on inefficiencies in micro stock and bond markets, whereas managed futures trade mainly market-based futures and options contracts on broader baskets of assets and look for return opportunities in macro stock and bond markets.

4. Disagree - Managed futures trade exclusively in derivative markets whereas hedge funds tend to be more active in spot markets while using futures markets for hedging.

5. Disagree - In some jurisdictions, managed futures have been more highly regulated than hedge funds

Managed futures are not more liquid, they are not less expensive, they are traded exclusively in derivative markets, and they are more regulated, so the colleague's proposal is inaccurate.

### Examiner Report

Candidates performed below average on this question. Candidates in general answered as expected for Statements 4 and 5. Some candidates only stated agree/disagree, or provided irrelevant explanations, and only partial credit was awarded. Candidates who provided correct explanations to each statement, but did not critique on colleague proposal at the end, also received most of the credit.

## Part c

Your CRO has drafted an investment objective for adding investments to the existing portfolio, which is to maximize the Sharpe ratio and expect to achieve consistent positive returns. She asked you to use the following information and provide her a recommendation:

|  | Portfolio A: Current Portfolio | Hedge Fund | Managed Futures | Portfolio B: 90% Portfolio A + 10% Hedge Fund | Portfolio C: 90% Portfolio A + 10% Managed Futures |
|---|---|---|---|---|---|
| Expected return | 6% | 12% | 9% |  |  |
| Std. dev. of return | 12% |  |  | 10% | 9% |
| Skewness of return | -1 |  |  | -0.9 | 0.3 |

- Risk-free interest rate is 3.6%;

Recommend a portfolio from the table above based on her drafted investment objective.

### Explanation

$R_{f}$ = 3.6%,

$\mathrm{SR}_{A}$ = (6-3.6)/12 = 0.2

$\mathrm{SR}_{B}$= ((0.9\*6+0.1\*12)-3.6)/10 = 0.3

$\mathrm{SR}_{C}$= ((0.9\*6+0.1\*9)-3.6)/9 = 0.3

Both Portfolio B and C have better Sharpe Ratio than the current portfolio. Alternative investment should be added to the current portfolio. $\mathrm{SR}_{B}$= $\mathrm{SR}_{C}$ Skewness is a measure of asymmetry in the distribution of returns. All else being equal, a positive value of skewness is desirable.

Portfolio C should be selected as $\mathrm{SR}_{B}$= $\mathrm{SR}_{C}$, but Portfolio C is positively skewed whereas Portfolio B is negatively skewed. As we aim to achieve consistent positive returns, positive skewness is desirable.

### Examiner Report

Candidates performed as expected on this part. Many candidates were able to calculate the Sharpe ratio for Portfolio B and C, but some candidates used an incorrect formula. Some candidates did not calculate portfolio A's Sharpe ratio to conclude B and C are better. Some candidates incorrectly interpreted skewness, or did not use this information, to conclude C is better than B.

## Part d

As part of the due diligence, you mention to your CRO that the Sharpe ratio may not be a good performance assessment measure as it has a number of limitations. One limitation is that the reported Sharpe ratio can be artificially increased without the investment delivering higher risk-adjusted returns.

Describe three ways that the Sharpe ratio can be gamed.

### Explanation

- Lengthening the measurement interval. This results in a lower estimate of volatility, which in turn improves the Sharpe ratio.
- Compounding the monthly returns but calculating the standard deviation from the monthly returns that are not compounded.
- Writing out-of-the-money puts and calls on a portfolio or adopting strategies that involve taking on some forms of catastrophe risk. This type of strategy can increase the return by collecting option premiums without paying off for years.
- Smoothing of returns: reducing return volatility by having infrequent marking to market of the portfolio assets or having pricing models that understate monthly gains or losses.
- Getting rid of extreme returns: entering into a total-return swap to pay the best and worst returns for the underlying benchmark index and receive fixed cash flow. This way the extreme returns are removed, and volatility is smoothed.

### Examiner Report

Candidates performed below average on this part. Many candidates stated the limitation of the Sharpe ratio, but did not explain how the Sharpe ratio can be artificially increased. Some candidates only provided the method (ex: buy put) but did not explain how it can increase the Sharpe ratio. Any three statements from below were required to receive full credit.
