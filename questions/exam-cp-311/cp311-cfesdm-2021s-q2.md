---
id: "cp311-cfesdm-2021s-q2"
exam: "Exam CP-311"
originally_exam: "Exam CFESDM"
topic: "Management Science"
learning_objective: "Decision Modeling and Optimization"
difficulty: medium
type: multi-part
year: 2021
session: Spring
wiki_link:
  - Concepts/Management+Science
  - Concepts/Linear+Optimization
points: 12
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:4db4008a04ec5b05b20c549c1f98ba32e455d57033e9dc7f760e78af12b4f420
  sources:
    - "SOA, CP 311 Curated Past Exam Questions, p. 66, sha256:fea92d911a4f1c5a91865eaf72c9c2a0215a3edbb4c17f7a27f5991e9c116402 — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-cp-311-questions.pdf"
    - "SOA, CP 311 Curated Past Exam Solutions, pp. 106-109 of the file, sha256:b1f5e105659cf4f39462b3320053a1dfb793f932d4b3a2edfbceffe45728308f — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-cp-311-solutions.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-cp-311/cp311-cfesdm-2021s-q2.md
---

Case Study Spring 2021

The SOA has taken this sitting's case study off its site. Its [current one](https://www.soa.org/globalassets/assets/files/edu/2026/cp-311/2026-fall-cp-311-case-study.pdf) covers the same companies, but its figures may differ.

## Part a (1.5 points)

Explain the difference between management science models and active management in the investment management industry with respect to each of the following:

(i) Selection of assets

(ii) Consideration of risks

### Explanation

(i) Active management uses specific special advisors with expertise in its own area of practice to pick assets. This is subject to bias. Management science uses available data to construct a portfolio based on all available constraints and objective function.

(ii) The active management advisors might perceive risk differently than the broader market while management science will use available public data. Management science can also look more broadly at how different risk can be mitigated and diversified with different types of assets.

### Examiner Report

Commentary listed underneath question component.

Candidates either scored very well or very poorly on this question. When candidates did not score well, they provided general differences that were not related to selection of assets or consideration of risks.

## Part b (3 points)

Information on Darwin Life can be found in Section 7 of the Case Study.

Describe two techniques of management science Darwin Life can use to assist with its business operations, specifically as it pertains to managing investments. Justify your answer.

### Explanation

Analysis of Financial Data – Darwin Life can reduce cost by taking advantage of the computerization and automation of financial data. Nonlinear optimization allows Darwin Life to use the metric available underlying each asset to best fit an investment portfolio that will fit its investment and risk needs. The benefit of relying on data and nonlinear optimization can allow Darwin Life to adjust its portfolio quickly achieve its needs.

Forecasting Future Performance of Assets – Darwin can benefit using data to more accurately model future asset scenarios. This can also allow Darwin to quickly react to market conditions and predict capital ratios based on available information.

Construction and management of Efficient Portfolios – Darwin's goal is to construct a portfolio that can back the liabilities while also minimizing asset management cost associated with managing the assets. Management science allows the construction of an efficient portfolio where the Sharpe ratio can be minimized which satisfy Darwin's goal.

> [!note] Editor's note
> The Sharpe ratio should be maximized, not minimized.

### Examiner Report

Candidates generally performed poorly on this question. Many candidates did not mention management science techniques in their answers. In addition to the techniques listed below, candidates were given points if they mentioned either a) the use of trading strategies to minimize trading costs, or b) the evaluation of financial assets such as options and other derivative securities.

## Part c (7.5 points)

Darwin is considering making a change to its investment strategy. Funds would be invested in Bonds, Mortgages, and Alternatives.

| Asset | Expected Rate of Return | Variance | Risk Rating | Avg Duration |
|---|---|---|---|---|
| Bonds | 2.0% | 0.25% | 2 | 12 |
| Mortgages | 7.0% | 9.0% | 4 | 5 |
| Alternatives | 16.0% | 25.0% | 8 | 2 |

| Correlation | Bonds | Mortgages | Alternatives |
|---|---|---|---|
| Bonds | 1 | 0.5 | -0.5 |
| Mortgages | 0.5 | 1 | -0.25 |
| Alternatives | -0.5 | -0.25 | 1 |

- Risk-free rate of return is 0.0%.
- Darwin's duration mismatch tolerance is 1.5 years. The duration of the underlying liabilities is 7.
- The risk rating of the portfolio must be no more than 3.5.
- Darwin must expect to earn a rate of return of at least 5%.

You have been asked to maximize the Sharpe ratio of the asset portfolio using only nonlinear optimization.

![Equation, as the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/cp311-cfesdm-2021s-q2-1.png)

where...

- $R_{a}$ is the rate of return of the portfolio.
- $R_{b}$ is the risk-free rate of return.
- $\sigma _{a}$ is the standard deviation of the portfolio rate of return in excess of the risk-free rate of return.

(i) (2 points) State the objective function.

(ii) (2.5 points) State all of the unique constraints necessary to implement the above investment strategy.

(iii) (2 points) Compare and contrast linear optimization and nonlinear optimization as approaches for maximizing the Sharpe ratio.

(iv) (1 point) Propose an approach that uses the results of both linear optimization and nonlinear optimization to maximize the Sharpe ratio. Justify your answer.

### Explanation

(i) Minimize either the volatility, or the Sharpe ratio.

- σ = sqrt (Var (Port\_return) = sqrt(A^2 \* var(A\_return) + B^2 \* var(B\_return) + M^2 \* var(M\_return) + AB\*Cov(A\_return, B\_return) + AC\* Cov(A\_return, C\_return) + BM\* Cov(B\_return, M\_return))

  σ = sqrt (A^2 \* 0.25 + B^2 \* 0.0025 + M^2 \* 0.09 + AB \* -0.5 \* 0.05 \* 0.5 + AM \* -0.35 \* 0.3 \* 0.5 + BM \* 0.5 \* 0.3 \* 0.05.

  σ = sqrt (A^2 \* 0.25 + B^2 \* 0.0025 + M^2 \* 0.09 + AB \* -0.5 \* 0.05 \* 0.5 + AM \* -0.25 \* 0.3 \* 0.5 + BM \* 0.5 \* 0.3 \* 0.05.
- Sharpe ratio = (0.02B + 0.07M + 0.16A - 0) / σ

(ii)

- Return: 2%B + 7%M + 16%A >= 5%
- Fractions: B + M + A = 1.0
- Rating: 2B + 4M + 8A &lt;= 3.5
- Duration: 12B + 5M + 2A &lt;= 8.5
- Duration 12B + 5M + 2A >= 5.5
- Nonnegativity: B, M, A > 0

(iii) Both approaches are subject to the same constraints, which mean they both have the same feasible region. One could use linear optimization to maximize the portfolio return or non-linear optimization to minimize the volatility or to maximize the Sharpe ratio.

Non-linear optimization may find a local maximum which is not necessarily a global maximum.

(iv) Use linear optimization to maximize the numerator and use non-linear optimization to minimize the denominator. Linear optimization will find the optimal rate of return, nonlinear will find the optimal standard deviation. The Sharpe ratio will be maximized with the asset mix that is on the "edge" connecting these two points. Candidates were expected to apply logic similar to finding an integer solution: find the "best" answer, and then move around the neighborhood to find the answer that fits the business limitations.

> [!note] Editor's note
> In (i), the volatility is minimized or the Sharpe ratio is maximized. Each covariance term in the variance should be doubled, as in 2AB × Cov(A, B). The line with a correlation of -0.35 is a slip for -0.25, which the next line uses, and AC should be AM.

### Examiner Report

For part (i), two answers were accepted. Either choosing sigma as an objective function, or choosing the entire Sharpe ratio as an objective function. Maximizing the expected return was not accepted, as it doesn't require non-linear optimization.
