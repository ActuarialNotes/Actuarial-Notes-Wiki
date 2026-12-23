---
id: "ila201u-ilalfmu-2023f-q1"
exam: "Exam ILA-201U"
originally_exam: "Exam ILALFMU"
topic: "Capital Management"
learning_objective: "Capital Management"
difficulty: hard
type: multi-part
year: 2023
session: Fall
wiki_link:
  - Concepts/Capital+Management
  - Concepts/Economic+Capital
  - Concepts/Risk+Diversification
points: 9
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:e0d92d9beca794f03a81acb1e75a7fb1e6d14ffd4fff0f1de866c11da6465760
  sources:
    - "SOA ILA 201U Curated Past Exam Questions, pp. 40-42, sha256:165de131024afcc426e38b4bb02ff3648f6fd1f34c48efd40dc627ffc35f4657 — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-ila-201u-questions.pdf"
    - "SOA ILA 201U Curated Past Exam Solutions, pp. 63-67, sha256:3f746970ef53565202457b9014c5f0866b92cc02da78922bafecc29f107de27c — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-ila-201u-solutions.pdf"
    - "SOA ILA 201U Syllabus, 2026-2027, learning objectives, sha256:daa04ce74955f3f9410aa18ae501d020420272b16de1fe550a788bf89c1d4e87 — https://www.soa.org/globalassets/assets/files/edu/2026/ila-201u/2026-2027-ila-201u-syllabus.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-ila-201u/ila201u-ilalfmu-2023f-q1.md
---

MGP is a financial firm that sells term life insurance, life annuities, mutual funds, and segregated funds. They are introducing a risk capital framework to assist their corporate decision making.

## Part a (1 point)

Critique the following statements regarding a risk capital framework:

A. All else being equal, a firm that invests predominantly in equities will require more risk capital than a firm that invests predominantly in fixed income securities.

B. As long as there are no changes in a firm's underlying gross assets, changes in any liabilities will have no impact on the amount of risk capital required.

### Explanation

A. All else being equal, a firm that invests predominantly in equities will require more risk capital than a firm that invests predominantly in fixed income securities.

True

Risk capital depends on the riskiness of the assets. The riskier the assets, the more risk capital.

B. As long as there are no changes in a firm's underlying gross assets, changes in any liabilities will have no impact on the amount of risk capital required.

False

Risk capital depends on the amount of net assets (gross assets less liabilities). Changes in either would impact risk capital.

### Examiner Report

Candidates generally did well on this part of the question. For statement A, candidates that answered 'partially true' received full credit if they provided appropriate justification (e.g., if some specific fixed income asset may have higher risk).

This question tested the candidates' understanding of risk capital frameworks. Candidates demonstrated an understanding of the basic concepts but did not demonstrate an in depth understanding.

## Part b (6 points)

You are given:

- Marginal risk capital is used to allocate risk capital across business units.
- The continuously compounded risk-free rate of interest is 3%.

Correlation of profits by business unit

| | Annuities | Mutual Funds | Seg Funds | Term Life |
|---|---|---|---|---|
| Annuities | 1.00 | | | |
| Mutual Funds | 0.25 | 1.00 | | |
| Seg Funds | 0.50 | 0.20 | 1.00 | |
| Term Life | 0.00 | 0.00 | 0.00 | 1.00 |

| Business Unit Group | Annual Volatility of profits | Liabilities at time 0 | Risk-free value of net assets at the end of the first year |
|---|---|---|---|
| Annuities (1) | 30.0% | 2,000 | 250 |
| Mutual Funds (2) | 40.0% | 1,000 | 200 |
| Seg Funds (3) | 25.0% | 3,000 | 500 |
| Term Life (4) | 20.0% | 8,000 | 500 |
| 1 & 2 & 3 | 22.2% | 6,000 | 950 |
| 1 & 2 & 4 | 16.2% | 11,000 | 950 |
| 1 & 3 & 4 | 15.2% | 13,000 | 1,250 |
| 2 & 3 & 4 | 15.3% | 12,000 | 1,200 |
| 1 & 2 & 3 & 4 | 14.8% | 14,000 | 1,450 |

(i) (2 points) Calculate the variance of business profits of a portfolio consisting of mutual funds and segregated funds.

(ii) (4 points) Calculate the proportion of unallocated risk capital for MGP at the end of the second year.

### Explanation

(i)

| Business Unit Group | A: Annual Volatility of profits | B: Liabilities at time 0 | C: Risk-free value of net assets at the end of the first year | D: Assets at time 0 |
|---|---|---|---|---|
| Annities (1) | 30% | 2,000 | 250 | 2,242.61 |
| Mutual Funds (2) | 40% | 1,000 | 200 | 1,194.09 |
| Seg Funds (3) | 25% | 3,000 | 500 | 3,485.22 |
| Term Life (4) | 20% | 8,000 | 500 | 8,485.22 |
| 1 & 2 & 3 | 22.2% | 6,000 | 950 | 6,921.92 |
| 1 & 2 & 4 | 16.2% | 11,000 | 950 | 11,921.92 |
| 1 & 3 & 4 | 15.2% | 13,000 | 1,250 | 14,213.06 |
| 2 & 3 & 4 | 15.3% | 12,000 | 1,200 | 13,164.53 |
| 1 & 2 & 3 & 4 | 14.8% | 14,000 | 1,450 | 15,407.15 |

Where D = C/Exp(risk free rate)+B, and risk free rate is 3% as given – most candidates missed adding back B to get the assets at time 0

Solve for asset at time 0:

$$\text{Risk-Free Value of Net Assets}=(Assets_0-Liabilities_0)\times e^{rT}$$

Calculate the weights of a portfolio of only mutual and seg funds

$$\omega_i=Weight_i=\frac{Assets_{0,i}}{Assets_{0,portfolio}}$$

Calculate variance for a portfolio of mutual funds (2) and seg funds (3):

$$Variance=\sum_i\sum_j\omega_i\omega_j\rho_{i,j}\sigma_i\sigma_j$$

| i | j | a: p(i,j) | b: vol(i) | c: vol(j) | d: weight(i) | e: weight(j) | f: Product |
|---|---|---|---|---|---|---|---|
| 2 | 2 | 1 | 40% | 40% | 25.5% | 25.5% | 0.0104 |
| 2 | 3 | 0.2 | 40% | 25% | 25.5% | 74.5% | 0.0038 |
| 3 | 2 | 0.2 | 25% | 40% | 74.5% | 25.5% | 0.0038 |
| 3 | 3 | 1 | 25% | 25% | 74.5% | 74.5% | 0.0347 |
|  |  |  |  |  |  | Sum: | 5.3% |

Where f = a\*b\*c\*d\*e

(ii)

Solve for Assets at time zero for all business unit groups using formula from part i)

Calculate the Approximate Risk Capital for each business unit group. Volatilities as given, T = 2

$$\text{Approx. Risk Capital}=0.4\times Assets_0\times\sigma\times\sqrt{T}$$

Where T = 2

Calculate the Marginal Risk Capital for each business:

Marginal Risk capital for business unit i = Total RC - RC for the portfolio without business i.

Unallocated Risk Capital = Total Risk Capital - Sum of all Marginals

Proportion = Unallocated Risk Capital / Total Risk Capital

| Business Unit Group | Marginal Business | Annual Volatility of profits | Assets at time 0 | Approx. Risk Capital | Marginal Risk Capital |
|---|---|---|---|---|---|
| 1 & 2 & 3 | 4 | 22.2% | 6,921.92 | 869.27 | 420.64 |
| 1 & 2 & 4 | 3 | 16.2% | 11,921.92 | 1,092.54 | 197.37 |
| 1 & 3 & 4 | 2 | 15.2% | 14,213.06 | 1,222.10 | 67.81 |
| 2 & 3 & 4 | 1 | 15.3% | 13,164.53 | 1,139.39 | 150.52 |
| 1 & 2 & 3 & 4 |  | 14.8% | 15,407.15 | 1,289.91 |  |

Unallocated Risk Capital:

= 1289.91 – (420.64+ 197.37+67.81+150.52) = 453.57

Proportion:

453.57/1289.91 = 35%

### Examiner Report

Candidates generally did not do well on this part of the question. Candidates received partial credit for providing high level definition of total, unallocated, and marginal capital. Common errors included:

- Using net assets instead of total assets for the time 0 asset calculation
- Failing to reflect timing in the calculation of asset at time 0, and consequently getting the incorrect results for weighting
- Failing to include weighting in the calculation of variance
- Missing the square root in the calculation for approximate RC

## Part c (2 points)

MGP is considering expanding their business to include whole life insurance but is concerned about the impact on risk capital.

Recommend two criteria for MGP to use in making this decision.

### Explanation

- Entering a business will increase the overall risk capital of the firm. Need to calculate how much this increase is to know how much additional risk capital you need. (risk capital is a function of assets, new business = more assets = increase)
- New business may change the economic cost of risk capital for the firm, should understand those impacts.
- Should understand how correlated the profits of the new business are to current business. It is likely whole life insurance will be somewhat correlated with other insurance products. (correlation is a part of the risk capital formula)
- Should ensure the expected profits of the business are in excess of the risk capital & spread required.

### Examiner Report

A sample of valid criteria is provided below. Only two are required for full credit. Most candidates provided two valid criteria. The most common criteria given were the correlation aspect and the additional capital needed for introducing new line of business.
