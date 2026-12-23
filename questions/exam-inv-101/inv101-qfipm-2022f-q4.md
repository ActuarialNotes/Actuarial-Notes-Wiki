---
id: "inv101-qfipm-2022f-q4"
exam: "Exam INV-101"
originally_exam: "Exam QFIPM"
topic: "Alternative Investment"
learning_objective: "Portfolio Construction, Management, and Assessment"
difficulty: medium
type: multi-part
year: 2022
session: Fall
wiki_link:
  - Concepts/Alternative+Investment
  - Concepts/Institutional+Investor
  - Concepts/Real+Estate
points: 5.5
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:8521906da4cc8e1570144eece46a29fe5e644f4be53e23479c684a0d67ab8dd3
  sources:
    - "SOA, INV 101 Curated Past Exam Questions, question 47, pp. 157-160, sha256:eef88e7e54c48f1479665e7659216541b24c91f0a4521e0ab738f312c7d61ea7 — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-inv-101-questions.pdf"
    - "SOA, INV 101 Curated Past Exam Solutions, question 47, pp. 276-279, sha256:6cee3f1c2bcd1ddd9d379a1ae28c7eba056f5db471b057e0003d6881aeaf5b53 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-inv-101-solutions.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-inv-101/inv101-qfipm-2022f-q4.md
---

You have recently been hired by a pension plan to assist with designing and implementing a de-risking strategy for the plan. The plan is currently overfunded and uses an asset-only approach for managing the investment portfolio. A colleague has proposed moving to an asset liability management (ALM) approach to better manage the pension plan's overall risk.

(part a is no longer covered by the syllabus)

## Part b (2.5 points)

In order to help improve the risk-adjusted performance of the pension plan, the portfolio management team is investigating the use of the following three alternative assets classes:

- TIPS
- Real estate (direct ownership)
- Private equity

Based on their analysis, the current portfolio and proposed asset classes have the following return characteristics.

| | Current Portfolio | TIPS | Real Estate | Private Equity |
|---|---|---|---|---|
| Expected total return (annual) | 6% | 8% | 7% | 10% |
| Standard deviation (annual) | 10% | 20% | 18% | 30% |
| Correlation with current portfolio | 1 | 0.7 | 0.6 | 0.8 |
| Duration | 20 | 19 | N/A | N/A |

For each of the alternative asset classes:

(i) (1 point) Calculate the Sharpe ratio, assuming a 3% risk-free rate.

(ii) (1.5 points) Assess whether adding the asset class to the portfolio achieves a mean-variance improvement.

### Explanation

The definition of the Sharpe ratio is $Sharpe\ Ratio = \dfrac{E(R_p) - R_F}{\sigma_P}$, where $E(R_p)$ is the expected return on portfolio/asset, $\sigma_P$ is the standard deviation of the return on portfolio/asset, and $R_F$ is the risk free rate.

Based on the above definition, the Sharpe ratios for each asset class is:

| | Current Portfolio | TIPS | Real Estate | Private Equity |
|---|---|---|---|---|
| Expected total return (annual) | 6% | 8% | 7% | 10% |
| Standard deviation (annual) | 10% | 20% | 18% | 30% |
| Correlation with current portfolio | 1 | 0.7 | 0.6 | 0.8 |
| Duration | 20 | 19 | N/A | N/A |
| Sharpe Ratio | 0.300 | 0.250 | 0.222 | 0.233 |

A new asset class should be added to a portfolio when the following condition is met:

$$\frac{E(R_{New}) - R_F}{\sigma_{New}} > \frac{E(R_p) - R_F}{\sigma_P} \times Corr(R_{New}, R_P)$$

where $R_{New}$ is the returns on the new asset, $R_P$ is the return on the existing portfolio, and $Corr(R_{New}, R_P)$ is the correlation between the two series.

The TIPS asset class and real estate asset class meets the risk-adjusted returns requirement. Private equity does not meet the risk-adjusted return requirement.

### Examiner Report

The candidates performed above average on this section. Candidates calculated the Sharpe ratios for each portfolio correctly. Several candidates lost marks for either failing to state the criteria for including an asset class in a portfolio or incorrectly calculating the standard deviation of returns.

## Part c (2 points)

While the primary goal of the alternative assets would be to improve the risk-adjusted expected return of the portfolio, the portfolio management team is also considering the plan's key features. In particular:

- The pension benefits are indexed to inflation
- A large proportion of members are at or near retirement age
- Plan members have the option to take the cash value of their pension at termination or retirement

Evaluate how well each asset class addresses the above-mentioned concerns.

### Explanation

With a large number of plan members coming close to retirement, there is an increased liquidity concern due to the cash value option of the portfolio. Real estate (direct ownership) and private equity are highly illiquid assets, so investing in these asset classes may be risky. TIPS trade in a liquid market. As a result, TIPS satisfy the first risk criteria.

Indexed benefits grow with time – will need assets that are correlated with inflation to help manage inflation risk. All three asset classes are correlated with inflation rates, which would make them suitable.

### Examiner Report

The candidates performed brilliantly on this section. Most candidates correctly identified the underlying risks that management was concerned about, as well as provide adequate assessments on if each asset class meets those requirements. Candidates lost marks for incorrectly indicating that private equity and direct real estate investments are liquid assets. Another common mistake was candidates incorrectly stating that private equity returns are not correlated with inflation.

## Part d (1 point)

Recommend an asset class in which to invest.

### Explanation

Based on analysis in parts (b) and (c), the TIPS asset class successfully meets the criteria needed by the pension fund – risk-adjusted returns, liquidity, and correlation with inflation are all addressed. The real estate asset class does not have sufficient liquidity to support the pension plan, so it should be avoided. The private equity asset class does not have liquidity or risk-adjusted returns that are sufficient to meet the needs of the pension plan.

### Examiner Report

The candidates performed as expected on this section. Most candidates correctly identified that TIPS were the appropriate asset class to invest in. Candidates received points for describing alternate investment approaches such as derivatives to address the pension's risk concerns. Many candidates did not elaborate enough on why TIPS address the portfolio management team's concerns, as opposed to real estate and private equity.
