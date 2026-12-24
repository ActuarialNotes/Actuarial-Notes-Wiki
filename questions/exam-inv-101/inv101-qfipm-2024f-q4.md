---
id: "inv101-qfipm-2024f-q4"
exam: "Exam INV-101"
originally_exam: "Exam QFIPM"
topic: "Asset Allocation"
learning_objective: "Portfolio Construction, Management, and Assessment"
difficulty: medium
type: multi-part
year: 2024
session: Fall
wiki_link:
  - Concepts/Asset+Allocation
points: 0
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:b7820b77da65698fd6bce8cb794b8da6dde103ecb439911bb8d26b306b1e0954
  sources:
    - "SOA, INV 101 Curated Past Exam Questions, question 38, pp. 141-143, sha256:eef88e7e54c48f1479665e7659216541b24c91f0a4521e0ab738f312c7d61ea7 — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-inv-101-questions.pdf"
    - "SOA, INV 101 Curated Past Exam Solutions, question 38, pp. 242-245, sha256:6cee3f1c2bcd1ddd9d379a1ae28c7eba056f5db471b057e0003d6881aeaf5b53 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-inv-101-solutions.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-inv-101/inv101-qfipm-2024f-q4.md
---

Insurer XYZ is seeking to apply simulation techniques to evaluate asset allocations for its pension fund.

## Part a

List three considerations in which Monte Carlo simulation methods can help to confirm the quality of mean-variance or surplus optimization recommended allocations.

### Explanation

- MVO and surplus optimization is typically confined to a single period.
- Monte Carlo simulation is useful in defining the probability of funding shortfalls.

- Monte Carlo simulation is useful in defining the likelihood of breaching return thresholds.

- Monte Carlo simulation is useful in evaluating portfolio growth with or without distributions.

### Examiner Report

Candidates performed below average on this section. Candidates demonstrated broad understanding of Monte Carlo principles in analyzing probabilities for portfolio outcomes. Few candidates were able to explicitly reference the detailed listing of considerations provided in the source. Full credit was given if 3 out of the 4 points were listed.

## Part b

You are assisting in this simulation exercise and have elected to apply a three-step asset-liability management method as defined by Sharpe. The objective function is:

$U_{m}^{\mathrm{ALM}}$ = E($\mathrm{SR}_{m}$) – 0.5$R_{A}$$\sigma ^{2}$($\mathrm{SR}_{m}$)

Describe each expression within the above objective function.

### Explanation

- $U_{m}^{\mathrm{ALM}}$ is the surplus objective function's expected value for a particular asset mix m, for a particular asset investor with the specified risk aversion.
- $E(\mathrm{SR}_{m})$ is the expected surplus return for asset mix m, with surplus return defined as (Change in asset value – Change in liability value)/(Initial asset value).
- $\sigma^{2}(\mathrm{SR}_{m})$ is the variance of the surplus return for the asset mix m.
- $R_{A}$ is the investor risk aversion level.

### Examiner Report

Candidates performed above average on this section. Candidates were successful in describing each quantity in the equation in sufficient detail. Points were deducted for not fully defining each component that drives a given quantity, or describing the "m" subscript as referencing the market rather than the asset mix.

## Part c

The risk aversion of Insurer XYZ is 8.

You are asked to assess the following asset allocations for the portfolio:

| Asset Allocation | Expected Surplus Return | Standard Deviation of Surplus Return | $U_{m}^{\mathrm{ALM}}$ |
|---|---|---|---|
| Current Portfolio | 4% | 10% | 0 |
| Alternative Portfolio A | ? | 14% | |
| Alternative Portfolio B | 2% | ? | |

(i) Calculate the increase in expected surplus return required for Insurer XYZ to prefer Alternative Portfolio A over its current portfolio.

(ii) Calculate the decrease in standard deviation required for Insurer XYZ to prefer Alternative Portfolio B over its current portfolio.

### Explanation

We first determine the value from the objective function for the initial portfolio.

$U_{m}^{\mathrm{ALM}}$ = E($\mathrm{SR}_{m}$) – 0.005$R_{A}$$\sigma ^{2}$($\mathrm{SR}_{m}$)

$U_{c}^{\mathrm{ALM}}$ = 4 – 0.005(8)(10$)^{2}$ = 0

Our decision criteria is based on selecting a higher $U_{m}^{\mathrm{ALM}}$ value, so Insurer XYZ will only prefer Alternative Portfolio A if the value of $U_{A}^{\mathrm{ALM}}$ is greater than 0. So, for Portfolio A, we have:

$U_{A}^{\mathrm{ALM}}$ = E($\mathrm{SR}_{A}$) – 0.005(8)(14$)^{2}$ > 0, E($\mathrm{SR}_{A}$) > 7.84

This indicates that the needed increase in surplus expected return is 7.84 – 4 = 3.84% for A.

In order to prefer Alternative Portfolio B, we again need to have a value of $U_{B}^{\mathrm{ALM}}$ that is greater than 0. Thus our calculation is

$U_{B}^{\mathrm{ALM}}$ = 2 – 0.005(8)$\sigma ^{2}$($\mathrm{SR}_{B}$) > 0, σ($\mathrm{SR}_{B}$) &lt; 7.07

This indicates that the needed decrease in standard deviation is 7.07 – 10 = -2.93% for B.

### Examiner Report

Candidates performed brilliantly on this section. Almost all candidates used the given information within the objective function to determine the required change in surplus expected return or decrease in standard deviation. Some candidates did not explicitly state the required change amount.

## Part d

Following application of the objective function and the assessment of various portfolios, you are asked to assess the simulation results for a given asset allocation.

(i) Recommend statistical measures by which to judge the projected performance of the portfolio with respect to the funded ratio.

(ii) Propose a criterion that Insurer XYZ could utilize in determining the appropriateness of the portfolio.

### Explanation

i. Appropriate example measures may include the mean, median, or tail risk level suggested by the distribution of the projections.

ii. An example criterion should address a short or long-term time frame by which to judge the projected performance, such as:

- Median funded ratio after 20 years equals at least 100 percent.
- No more than a 10 percent probability of a funded ratio less than 90 percent in any one year.

### Examiner Report

Candidates performed below average on this section. Most candidates were able to recall appropriate statistical measures. Partial credit was given for reasonable suggestions for criteria. Candidates performed worse in part (ii). Most candidates were unable to state clear criterion that would determine a portfolio's success.
