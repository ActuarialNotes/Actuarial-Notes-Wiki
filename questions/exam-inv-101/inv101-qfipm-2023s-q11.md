---
id: "inv101-qfipm-2023s-q11"
exam: "Exam INV-101"
originally_exam: "Exam QFIPM"
topic: "Asset Allocation"
learning_objective: "Portfolio Construction, Management, and Assessment"
difficulty: medium
type: multi-part
year: 2023
session: Spring
wiki_link:
  - Concepts/Asset+Allocation
  - Concepts/Real+Estate
  - Concepts/Institutional+Investor
points: 0
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:b244b79e34c48bc47d84b1471d5f61daf58bef1408270af5a0bb72ee00617911
  sources:
    - "SOA, INV 101 Curated Past Exam Questions, question 27, pp. 116-119, sha256:eef88e7e54c48f1479665e7659216541b24c91f0a4521e0ab738f312c7d61ea7 — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-inv-101-questions.pdf"
    - "SOA, INV 101 Curated Past Exam Solutions, question 27, pp. 194-196, sha256:6cee3f1c2bcd1ddd9d379a1ae28c7eba056f5db471b057e0003d6881aeaf5b53 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-inv-101-solutions.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-inv-101/inv101-qfipm-2023s-q11.md
---

CDF Fund, an education endowment fund of \$150 million that supports and funds teaching and research for ABC university is due for annual asset allocation review. The treasurer has prepared some capital information that will facilitate adjustment of the current year asset allocation.

ABC university has a return requirement of 6.77%. ABC does not want to borrow to purchase risky assets. No substantive relevant legal and regulatory factors or unique circumstances affect the asset allocation.

The risk objective is to accept lowest possible standard deviation of return and not greater than 8.0% while maximizing Sharpe Ratio.

The risk-free rate is 2%

|  | Return | Std Dev | US Equities | Asia Equities | Intermediate Bonds | Long Term Bonds | International Bonds | Real Estate | Sharpe ratio |
|---|---|---|---|---|---|---|---|---|---|
| 1 US Equities | 12.00% | 22.00% | 1 | 0.54 | 0.35 | 0.5 | 0.24 | 0.32 | 0.4545 |
| 2 Asia Equities | 9.50% | 18.00% | 0.54 | 1 | 0.04 | 0.28 | 0.36 | 0.13 | 0.4167 |
| 3 Intermediate Bonds | 4.25% | 6.00% | 0.35 | 0.04 | 1 | 0.85 | 0.48 | 0.11 | 0.3750 |
| 4 Long Term Bonds | 5.25% | 8.00% | 0.5 | 0.28 | 0.85 | 1 | 0.38 | -0.15 | 0.4063 |
| 5 International Bonds | 5.60% | 9.50% | 0.24 | 0.36 | 0.48 | 0.38 | 1 | 0.12 | 0.3789 |
| 6 Real Estate | 6.50% | 13.00% | 0.32 | 0.13 | 0.11 | -0.15 | 0.12 | 1 | 0.3462 |

8 corner portfolios have been provided which define the minimum-variance frontier.

| Corner Portfolio Number | 1 | 2 | 3 | 4 | 5 | 6 | Return | Std Dev | Sharp Ratio |
|---|---|---|---|---|---|---|---|---|---|
| 1 | 100.00% | 0.00% | 0.00% | 0.00% | 0.00% | 0.00% | 12.00% | 22.00% | 45.45% |
| 2 | 68.00% | 32.00% | 0.00% | 0.00% | 0.00% | 0.00% | 11.20% | 18.71% | 49.17% |

| 3 | 49.57% | 32.45% | 0.00% | 0.00% | 0.00% | 17.98% | 10.20% | 15.72% | 52.16% |
| 4 | 34.63% | 25.14% | 0.00% | 0.00% | 17.67% | 22.56% | 9.00% | 12.56% | 55.74% |
| 5 | 0.00% | 10.63% | 0.00% | 47.14% | 14.41% | 27.81% | 6.10% | 6.45% | 63.58% |
| 6 | 0.00% | 10.36% | 69.49% | 0.00% | 5.24% | 14.91% | 5.20% | 5.58% | 57.38% |
| 7 | 0.00% | 0.00% | 93.33% | 0.00% | 0.00% | 6.67% | 4.40% | 5.76% | 41.67% |
| 8 | 0.00% | 0.00% | 100.00% | 0.00% | 0.00% | 0.00% | 4.25% | 6.00% | 37.50% |

## Part a

Recommend a strategic asset allocation (asset class weights) for the CDF Fund that satisfies the return requirements and risk objectives.

### Explanation

A linear combination of the adjacent corner portfolios 4 and 5 will provide the minimum variance while satisfying the return requirement utilizing a 23.1% of portfolio 4 and 76.9% of portfolio 5.

w x 9% + (1-w) x 6.1% = 6.77%, w = 23.1% to portfolio 4, (1-w) = 76.9% to portfolio 5

These portfolio weightings satisfy the return requirement of 6.77%

Based on these weightings, the portfolio standard deviation is 7.86% using the approximation or 7.56% using an exact approach considering the correlation, which is less than the 8% requirement.

Has the highest expected Sharpe ratio among the efficient portfolios that meet the return objective. Although portfolio 6 has a higher Sharpe ratio, its return is below the target return.

> [!note] Editor's note
> Portfolio 5 has the highest Sharpe ratio, 63.58%. Portfolio 6 has 57.38%.

### Examiner Report

This question tests the candidate's knowledge of the use of corner portfolios in asset allocation and of asset allocation considerations for endowments, insurance companies, and banks.

Overall, candidates performed below average on this question. Many candidates did not provide comprehensive explanations, and, thus, only earned partial credit on each part. Most candidates did not demonstrate an understanding of the risk tolerance of an endowment fund.

Candidates performed as expected. While many candidates were able to correctly recommend allocations to portfolios 4 and 5, some did not provide numerical justifications on the expected return and standard deviation of the combined portfolios. Some candidates incorrectly calculated the portfolio weights or did not recommend portfolio weights altogether.

## Part b

The treasurer would prefer not to invest in real estate because real estate is highly illiquid, its return objective is below the target, has a high standard deviation above the target, and the Sharpe Ratio is low.

Explain why real estate should be included in the current portfolio.

### Explanation

Real estate has low correlation with the safe assets (bonds) and Asian equities, which makes it a very efficient diversifier of risk.

Having real estate in the portfolio maximizes the risk reduction objective while contributing to the minimum return requirement.

Real estate is in the medium risk corner portfolios.

### Examiner Report

Candidates performed as expected. Most candidates only explained that real estate has low correlation with fixed income, providing risk diversification. Very few candidates explained that real estate contributes to risk reduction and virtually no candidates mentioned that real estate is in the medium corner portfolios.

## Part c

Assume the fund changes its management strategy to maximize the mean-variance investor's utility $U_m = E(R_m) - 0.50R_A\sigma_m^2$, where expected return and standard deviation are in decimal form and 0.5 is a scaling factor.

Suppose the fund decides to restrict its choice in investing to portfolios 3 and 4.

Calculate the values of the parameter RA for which the fund would prefer portfolio 4 to portfolio 3.

### Explanation

$U_3 = E(R_3) - 0.50R_A\sigma_3^2 < E(R_4) - 0.50R_A\sigma_4^2 = U_4$

.1020 - .5\*$R_{A}$(.1572)^2&lt;.09 - .5\*$R_{A}$(.1256)^2

(.1020-.09)/(.5\*.1572^2-.5\*.1256^2)&lt; $R_{A}$

2.686&lt; $R_{A}$

### Examiner Report

Candidates performed below average. Some candidates only calculated the $R_{A}$ but did not specify when the fund would prefer portfolio 4 to portfolio 3.

## Part d

Explain whether choosing portfolio 4 over portfolio 3 would be consistent with the expected risk aversion of an endowment fund.

### Explanation

Portfolio 4 would be preferred over portfolio 3 at risk levels above 2.686, which would be consistent with the expected risk tolerance of an endowment fund.

Risk tolerance of an endowment fund is driven by a need to commit to set a spending limit each year. There is a high penalty for failing to hit the spending limit. Thus, the risk tolerance is fairly low as there is a high degree of certainty required to hit the targets.

Low risk aversion is characterized by a low risk level (1-2) and high risk aversion is characterized by (6-8)

### Examiner Report

Candidates performed poorly. Most candidates were not able to identify that endowment funds have a low risk tolerance.
