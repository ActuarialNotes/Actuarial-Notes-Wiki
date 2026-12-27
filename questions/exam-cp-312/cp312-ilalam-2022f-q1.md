---
id: "cp312-ilalam-2022f-q1"
exam: "Exam CP-312"
originally_exam: "Exam ILALAM"
topic: "Nested Stochastic Model"
learning_objective: "Other types of Models for Financial Business"
difficulty: hard
type: multi-part
year: 2022
session: Fall
wiki_link:
  - Concepts/Nested+Stochastic+Model
  - Concepts/Model+Efficiency
  - Concepts/Economic+Scenario+Generator
points: 11
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:5e115b9525a0a201bb03488887ed05fbd2d49632a7c2d957b19813d07ad7e987
  sources:
    - "SOA, CP 312 curated past exam questions, PDF pp. 27–29, sha256:5af15c0e1198fa330fe314bc5c669e54b30dce5aeed74e2e8e138beb7ff139dc — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-cp-312-questions.pdf"
    - "SOA, CP 312 curated past exam solutions, PDF pp. 43–47, sha256:dd6974f1322d3433c20d48deaae9d8aaa57ff926c2c6b727ee7aba707db9fa7c — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-cp-312-solutions.pdf"
    - "SOA, CP 312 curated past exam workbook, tab F2022 ILA LAM 1(a)(i) Question, sha256:626ef294abd610819944d009b1a1307d96623ea0630f9b2523ff60d432760885 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-cp-312-excel.xlsx"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-cp-312/cp312-ilalam-2022f-q1.md
---

Company HLC offers a variable annuity and is considering stochastic model options to project equity returns.

You are given the following information for a European call option:

| Variable | Value |
|---|---|
| S(0), the current price of the underlying | 100 |
| K, the strike price of the option | 100 |
| T, the time until option maturity | 1 year |
| $\sigma$, the volatility of the underlying | 20.0% |
| d, the dividend rate of the underlying | 0% |

The following continuous-time Monte Carlo simulations were performed for the underlying stock price S(T), where $S(T)=S(0)\exp[(r-\sigma^2/2)\,T+\sigma\,\varepsilon\,T^{1/2}]$

| Simulation | $\varepsilon_{i}$ | $S_{i}$(1) |
|---|---|---|
| 1 | -1.7701 | 70.19 |
| 2 | -0.7908 | 85.37 |
| 3 | -0.3590 | 93.07 |
| 4 | 0.8190 | 117.80 |
| 5 | -0.5828 | 89.00 |
| 6 | 0.7156 | 115.39 |
| 7 | -0.3182 | 93.83 |
| 8 | 0.9314 | 120.48 |
| 9 | 1.2897 | 129.43 |
| 10 | 0.5930 | 112.59 |

## Part a (4 points)

With respect to the Monte Carlo simulation:

(i) Calculate the Monte Carlo estimate of the call option

(ii) Calculate the Monte Carlo sampling standard error of the estimated call option price

(iii) Evaluate the reasonableness of the estimated call option price

(iv) Explain why a company would want to use a variance reduction technique

### Explanation

(i)

S(0) = 100

K = 100

r = 2% (back-calculated using information provided)

$\sigma$ = 0.2

T = 1

To calculate r, use this formula

$S(T)=S(0)\exp[(r-\sigma^2/2)\,T+\sigma\,\varepsilon\,T^{1/2}]$

| | epsilon | S(T) | $c^{a}$ |
|---|---|---|---|
| 1 | -1.7701 | 70.19 | 0.00 |
| 2 | -0.7908 | 85.37 | 0.00 |
| 3 | -0.3590 | 93.07 | 0.00 |
| 4 | 0.8190 | 117.80 | 17.45 |
| 5 | -0.5828 | 89.00 | 0.00 |
| 6 | 0.7156 | 115.39 | 15.09 |
| 7 | -0.3182 | 93.83 | 0.00 |
| 8 | 0.9314 | 120.48 | 20.07 |
| 9 | 1.2897 | 129.43 | 28.85 |
| 10 | 0.5930 | 112.59 | 12.34 |

a – Calculation of present value of Call Payout (=exp(-r\*T)\*max(S(T)-K,0))

Estimated call price c = average of column c = 9.38

(ii)

Sample Error = Standard Deviation of column c / SQRT (Sample Size)

= 10.7480 / SQRT (10)

= 3.40

(iii)

Black-Scholes Model = N($d_{1}$) St– N($d_{2}$) $\mathrm{Ke}^{-rt}$, where $d_{1}=[\ln(S(t)/K)+(r+\sigma^2/2)\,t]/(\sigma\sqrt{t})$ and $d_{2}=d_{1}-\sigma\sqrt{t}$

Black-Scholes call = 8.92

The calculated Monte Carlo (MC) price should converge to the Black-Scholes price at a sufficient N. One way to assess the reasonableness of the results is to compare the MC price with the Black-Scholes call price. The Black-Scholes price is 8.92. Comparing with the Black-Scholes price, the MC price of 9.38 seems reasonable. This can further be improved by increasing the number of Monte Carlo simulations.

(iv)

Monte Carlo usually requires a large number of iterations to achieve a certain degree of accuracy. This can be very computationally intensive. Variance reduction techniques can greatly reduce computing time while increase the accuracy of the estimate

### Examiner Report

Candidates generally did well in this question. Stronger candidates were able to identify the appropriate source material and applied them correctly in the context of the questions.

Candidates did well in part (i) with the correct calculations for the Monte Carlo estimate of the call option. Only a handful of candidates were able to calculate the standard error correctly in part (ii). Candidates generally did well in parts (iii) and (iv)

## Part b (4 points)

Your company would like to explore the use of a nested stochastic model to project equity returns.

(i) Explain how a nested stochastic model could be implemented

(ii) Discuss the advantages and disadvantages of two possible methods that could be used to manage the run-time of the model

### Explanation

(i)

In a stochastic model, projections are derived from values projected over time using a set of randomly generated economic scenarios.

A nested stochastic introduces another layer of economic scenarios when it is needed to stochastically derive a variable. Common terms are the inner and outer scenarios when the inner paths are embedded on each other scenario. The point in time at which the inner paths begin is defined as a node.

(ii)

The following is a list of reasonable responses. And credit is awarded for other reasonable responses.

Reduce number of model points by grouping individual policies into model cells.

It may be difficult to achieve high levels of compression. Repeated testing of compression is an ongoing process that must be managed with care.

Reduce the number of inner paths

Focusing on the tail of the distribution allows for efficiency when a CTE measure is used. This could lead to loss of important data outside of the tail region. We must use careful actuarial judgement here because the selected paths may not be the same across all nodes.

Reduce the number of nodes and Reduce the number of outer scenarios are other reasonable answers

Others include examples of variance reduction methods and grid processing.

### Examiner Report

Most candidates were able to provide some high level overview of the nested stochastic model in part (i), and were able to identify two methods to improve run-time in part (ii)

## Part c (3 points)

Critique the following statements:

A. For the underlying index, the volatility parameter is an average of 65 years of data; therefore, the credibility of such a long sample period means it is reasonable to set $\sigma$ to 20% for all nodes in the model.

B. The relation between interest rates and equity returns has been proven beyond statistical doubt. Consequently, in reserve calculations the expected return on equities should exceed the risk-free rate by an expected risk premium at every time step in every scenario.

C. Stock prices are distributed normally and therefore the company can use the stock price volatility as a parameter in a stochastic model.

### Explanation

A.

Regardless of calibration period, models using a single value of a volatility do not fit historical market prices well. The fitting of actual market prices using the Normal distribution results in an "implied volatility surface", which is an array of different values depending on strike price and tenor.

B.

The first sentence is false. The relationship has NOT been proven beyond statistical doubt. The lack of statistical proof does not mean such a relationship does not exist. For real-world scenarios, equity returns will exceed the risk-free rates by a risk premiums, whereas all assets under risk-neutral scenarios would earn the risk-free rates.

C.

Stock returns are assumed to be normally distributed and NOT stock prices. If stock prices where normally distributed, there would be negative stock prices. Even though it is assumed returns are normally distributed, in practice, there is a much fatter tail and stronger central peak. Often a single volatility parameter is used in modelling stock however it is more appropriate to use an implied volatility.

### Examiner Report

Responses for this section vary. Only a handful of candidates were able to obtain full credits for identifying all the mistakes in the statements and provide reasons to back up their critiques.
