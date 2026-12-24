---
id: "inv101-qfipm-2020f-q16"
exam: "Exam INV-101"
originally_exam: "Exam QFIPM"
topic: "Asset Allocation"
learning_objective: "Portfolio Construction, Management, and Assessment"
difficulty: hard
type: multi-part
year: 2020
session: Fall
wiki_link:
  - Concepts/Asset+Allocation
  - Concepts/Investment+Policy+Statement
  - Concepts/Portfolio+Rebalancing
points: 0
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:38840ffa2521237bfd8d89e4ae00867acec873b29fddeb3a6380f9858ed373cc
  sources:
    - "SOA, INV 101 Curated Past Exam Questions, question 8, pp. 79-82, sha256:eef88e7e54c48f1479665e7659216541b24c91f0a4521e0ab738f312c7d61ea7 — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-inv-101-questions.pdf"
    - "SOA, INV 101 Curated Past Exam Solutions, question 8, pp. 132-136, sha256:6cee3f1c2bcd1ddd9d379a1ae28c7eba056f5db471b057e0003d6881aeaf5b53 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-inv-101-solutions.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-inv-101/inv101-qfipm-2020f-q16.md
---

ABC Life's liability portfolio consists of traditional life products, universal life with secondary guarantees, and variable annuities with guaranteed riders.

## Part a

(i) Identify the common strategies under the two dimensions of ALM practice.

(ii) Determine which ALM strategies are the more appropriate for ABC Life.

### Explanation

(i)

1. Cashflow matching vs duration matching (or immunization)

2. Static approach vs dynamic approach

(ii)

1. Duration matching. Given that ABC Life has long term liabilities and is exposed to significant interest rate risk, the duration matching strategy is more appropriate for ABC Life.

2. Dynamic approach. The risks embedded in the ABC Life's liability products are too complex and significant in volume, dynamic rebalancing strategy is more appropriate for ABC Life.

### Examiner Report

The candidates performed average on this section. Most students gave adequate answers for one dimension: cashflow matching versus duration matching (or immunization), but many missed the second dimension of static versus dynamic.

## Part b

ABC Life's investment policy statement (IPS) requires an annual net real return of 5% on its investments. The average annual inflation rate is 2% and the annual investment cost is 1%.

Calculate the minimum gross return requirement under ABC Life's IPS.

### Explanation

GrossRet = (1 + NetRet) \* (1 + Inflation) \* (1 + Cost of Investment) – 1

= (1+5%) \* (1+2%) \* (1+1%) – 1

= 8.17%

### Examiner Report

The candidates performed well on this section. A few candidates failed to properly incorporate inflation or solved for the required return additively.

## Part c

ABC Life's IPS only permits investments in four asset classes: equities, bonds, mortgages, and real estate. The historical data for these four asset classes are given in Table 1 below.

| Asset Class | Mean Return | Standard Deviation | Correlation (Asset Class) Equity | Bond | Mortgage | Real Estate |
|---|---|---|---|---|---|---|
| Equity | 15% | 32% | 1 | -0.72 | 0.45 | 0.74 |
| Bond | 5% | 10% | | 1 | -0.23 | -0.86 |
| Mortgage | 10% | 12% | | | 1 | 0.23 |
| Real Estate | 12% | 28% | | | | 1 |

With the above data, your analyst used the Mean-Variance Approach to calculate five corner portfolios (as shown in Table 2 below) to construct the efficient frontier for portfolio optimization. No short-selling is allowed. The current risk-free rate is 3%.

| Corner Portfolio | Mean Return | Standard Deviation | Sharpe Ratio | Portfolio Weight (Asset Class) Equity | Bond | Mortgage | Real Estate |
|---|---|---|---|---|---|---|---|
| 1 | 15% | 32% | | 100% | 0% | 0% | 0% |
| 2 | 13% | A | B | 60% | 0 | 40% | 0 |
| 3 | 11% | 13% | 61.5% | 20% | 2% | 72% | 6% |
| 4 | C | 7% | 85.7% | 11% | 36% | 40% | 13% |
| 5 | 7% | 3.6% | 111.1% | 2% | 70% | 8% | 20% |

Calculate A, B, and C in Table 2.

### Explanation

A = StDev(CornerPort2)

= sqrt[(EquityWeight \* EquityVariance$)^{2}$ + (MortgageWeight \* MortgageVariance$)^{2}$ + 2 \* EquityWeight \* MortgageWeight \* EquityVolatility \* MortgageVolatility \* Correlation (Mortgage , Equity))

= sqrt( 60%${}^{2}$ \* 32%${}^{2}$) + (40%${}^{2}$ \* 12%${}^{2}$) + 2\*60%\*40%\*32%\*12%\*0.45

= 21.79%

B = SharpeRatio(CornerPort2)

= [Ret(CornerPort2) – RiskFree) / StDev(CornerPort2)

= (13% - 3%) / 21.79%

= 45.90%

C = Ret(CornerPort24)

= 11% \* EQRet + 36% \* BondRet + 40% \* MortageRet + 13% \*RealEstateRet

= .11\*.15+.36\*0.05+.40\*.10+.13\*.12

= 9.01%

### Examiner Report

The candidates performed well on this section. Those that did not do well failed to incorporate correlations and portfolio weightings to calculate A.

## Part d

Calculate using the Corner Portfolio Theorem the respective weight for equity and for bond in the efficient portfolio that will meet ABC Life's investment objective.

### Explanation

TargetRet = w\*Ret(CornerPort4) + (1-w)\*Ret(CornerPort5)

w = (TargetRet – Ret(CornerPort5))/(Ret(CornerPort4)- Ret(CornerPort5))

w = (8.17% - 7%) / (9% - 7%)

w = 58.5%

Target Equity Weight = CornerPort4w1\*w + CornerPort5w1\*(1-w)

= 11% \* 58.5% + 2% \* (1 – 58.5%)

= 7.27%

Target Bond Weight = CornerPort4w2\*w + CornerPort5w2\*(1-w)

= 36% \* 58.5% + 70% \* (1 - 58.5%)

### Examiner Report

The candidates performed well on this section. Those that did not do well did not solve for weights by interpolating between corner portfolios 4 and 5.

## Part e

ABC Life is considering two alternative approaches for portfolio optimization:

(i) Black-Litterman Approach

(ii) Experience-Based Approach

Critique the above alternative approaches for portfolio optimization.

### Explanation

**Black-Litterman Approach**

This approach reverse-engineers the expected returns implicit in the diversified market portfolio (or reverse optimization) and combines them with the investor's own views on expected returns in a systematic way that takes into account the investor's confidence in his or her views.

Black-Litterman Approach is more stable and diversified than Mean Variance Optimization, incorporates investor's view, and reduces estimation errors.

**Experience-Based Approach**

Most common experience-based approaches use tradition, experience and rules of thumb in making strategic asset allocation recommendations:

- 60/40 stock/bond asset allocation is appropriate or at least a starting point for an average investor's asset allocation.
- Allocation to bonds should increase with increasing risk aversion.
- Investors with longer time horizons should increase their allocation to stocks.
- A rule-of-thumb for the percentage allocation to equities is 100 minus the age of the investor
- This approach is more appropriate for investment managers serving individual clients.

### Examiner Report

The candidates performed average on this section. Most candidates provided a few characteristics of each approach. Most candidates failed to mention that the Black-Litterman approach is more stable and diversified than Mean Variance Optimization, and reduces estimation errors.
