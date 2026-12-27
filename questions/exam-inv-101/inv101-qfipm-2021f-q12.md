---
id: "inv101-qfipm-2021f-q12"
exam: "Exam INV-101"
originally_exam: "Exam QFIPM"
topic: "Asset Allocation"
learning_objective: "Portfolio Construction, Management, and Assessment"
difficulty: medium
type: multi-part
year: 2021
session: Fall
wiki_link:
  - Concepts/Asset+Allocation
  - Concepts/Portfolio+Construction
points: 0
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:bafbe47b19318af4ffef4d160c964f27f68fcc1a5a122ef64a868b6ac2e7040e
  sources:
    - "SOA, INV 101 Curated Past Exam Questions, question 12, pp. 87-91, sha256:eef88e7e54c48f1479665e7659216541b24c91f0a4521e0ab738f312c7d61ea7 — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-inv-101-questions.pdf"
    - "SOA, INV 101 Curated Past Exam Solutions, question 12, pp. 145-149, sha256:6cee3f1c2bcd1ddd9d379a1ae28c7eba056f5db471b057e0003d6881aeaf5b53 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-inv-101-solutions.pdf"
  open_findings: 1
  open_critical: 0
  log: .verify/questions/exam-inv-101/inv101-qfipm-2021f-q12.md
---

You are an investment consultant who manages portfolios for high net worth individuals. Your manager is currently reviewing a client's portfolio with the client and has asked for your help.

You've reviewed the client's Investment Policy Statement (IPS) and note the following about the client:

- The client is a mean-variance theorist
- The client is currently invested in his global minimum-variance portfolio (MVP)
- The client is concerned about his current level of risk and wants to reduce it
- The client is wants to maximize expected return given his risk tolerance

(part a (iv) is no longer covered by the syllabus)

## Part a

Define the following:

(i) Efficient Portfolio

(ii) Global Minimum Variance Portfolio

(iii) Tangency Portfolio

### Explanation

(i) An efficient portfolio is one that makes efficient use of risk; that is, for any given level of risk (standard deviation), the portfolio that maximizes the return (mean)

(ii) Out of all the available efficient portfolios, it is the portfolio that minimizes risk (standard deviation)

(iii) A Tangency Portfolio is an efficient portfolio with the highest Sharpe Ratio

### Examiner Report

The candidates performed above average on this section. Many candidates accurately defined Efficient Portfolio and Global Minimum Variance Portfolio. A common mistake was mixing up the definitions of Tangency Portfolio and Capital Allocation Line.

## Part b

Details surrounding the client and relevant assumptions are shown below:

The client's efficient frontier:

![As the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/inv101-qfipm-2021f-q12-1.png)

Market assumptions and the client's portfolio mix:

| Asset Returns | Expected Return | Standard Deviation |
|---|---|---|
| Bond Portfolio | 4.00% | 5.00% |
| Equity Portfolio | 8.00% | 12.00% |
| Risk-free | 1.00% | 0.00% |

Correlation between Bonds and Equities: 25%

| Asset Mix | Current Asset Mix |
|---|---|
| Bond Portfolio | 92.8% |
| Equity Portfolio | 7.2% |

| Portfolio | Expected Return | Standard Deviation |
|---|---|---|
| Global Minimum Variance Portfolio (Current Portfolio) | 4.29% | X |
| Tangency Portfolio | 4.94% | 5.29% |

Calculate the standard deviation of the client's current portfolio. (Solve for X)

### Explanation

$$\sigma_P^2 = w_{Bond}^2\sigma_{Bond}^2 + w_{Equity}^2\sigma_{Equity}^2 + 2w_{Bond}w_{Equity}\sigma_{Bond}\sigma_{Equity}\rho$$

Where $w_{Bond} = 0.928$; $w_{Equity} = 0.072$; $\sigma_{Bond} = 0.05$; $\sigma_{Equity} = 0.12$; $\rho = 0.25$ (all provided as part of the question)

$$\sigma_P^2 = (0.928 \times 0.05)^2 + (0.072 \times 0.12)^2 + 2 \times (0.072 \times 0.12) \times (0.928 \times 0.05) \times 0.25$$

$$\sigma_P^2 = 0.00215296 + 0.00007465 + 0.000200448 = 0.00242806$$

$$\sigma_P = 4.928\%$$

### Examiner Report

The candidates performed brilliantly on this section. Most candidates earned full credit for their answers. Candidates received partial credit for providing the correct formulas, even though the standard deviation was not calculated correctly.

## Part c

During the review meeting with your manager and the client, your manager states:

"We need to reduce risk yet still maintain an efficient portfolio yielding the same return. This can be done by reducing the portfolio's standard deviation though investing in the risk-free asset is not an alternative to be considered. We should sell all the equity in the portfolio and replace it with bonds since bonds have a lower standard deviation than equity. Through this, we can reach our client's goal of maximizing return and minimizing risk in our portfolio design. "

(i) Explain why your manager is incorrect.

(ii) Assess possible impacts to your client's portfolio if your manager's recommendation is followed. (Hint: be sure to compare to your client's IPS notes and comment on the change in standard deviation and expected return.)

### Explanation

(i) As the portfolio is a Minimum Variance Portfolio, which is an efficient portfolio, which is part of the minimum variance frontier; any portfolio on this frontier, has the lowest level of risk for the given level of return. By definition, using the assets available, there is no portfolio that can reduce the variance. Any change to the portfolio will only increase the risk.

(ii) As bonds and equities already provide sufficient diversification, the risk is already minimized, while maximizing returns. As the MVP portfolio already represents the lowest risk, adding more bonds will only increase the standard deviation, while reducing the overall return. This is opposite of what the client wants.

### Examiner Report

The candidates performed as expected on this section. Candidates who performed well recognized that the portfolio was already on the minimum variance frontier, so no portfolio using the available assets could reduce the variance. A common mistake was to state that risk could be further reduced by introducing risk-free assets, even though the question was focused on changing bond and equity allocations in the current portfolio.

## Part d

(i) Describe how to use the capital allocation line to create a portfolio for your client with less risk (smaller standard deviation) but same expected return as his current portfolio (MVP).

(ii) Calculate the asset mix and standard deviation of the portfolio that has the same expected return as the client's current portfolio but smaller standard deviation.

### Explanation

(i) The capital allocation line represents the combination between the tangency portfolio and the risk-free asset. Using this line, proportions can be set between the Tangency Portfolio, to increase the return, and the risk-free asset, to reduce the risk, can be determined. The overall proportions would result in a portfolio that has the same expected returns as the current portfolio, with a lower level of risk.

(ii) Using the formula $r_P = X \cdot r_{TangencyPortfolio} + (1-X) \cdot r_f$, where X is the proportion of the Tangency Portfolio, and the remaining amount is the Risk-Free asset, solve for X.

$r_{TangencyPortfolio} = 4.92\%$; $r_f = 1\%$; $r_P = 4.29\%$

X = 83.5%

To calculate the Standard Deviation $\sigma_P$:

$$\sigma_P^2 = X^2\sigma_{TangencyPortfolio}^2 + (1-X)^2\sigma_{Risk\,Free\,Asset}^2 + 2X(1-X)\sigma_{TangencyPortfolio}\sigma_{Risk\,Free\,Asset}\rho$$

However, as $\sigma_{Risk\,Free\,Asset} = 0$, $\sigma_P^2 = X^2\sigma_{TangencyPortfolio}^2$

$$\sigma_P = (83.5\% \times 5.29\%) = 4.42\%$$

This is less than the Standard Deviation of 4.93% calculated in (b).

### Examiner Report

The candidates performed as expected on this section. Candidates who accurately defined the Capital Allocation Line in (a) generally performed well on (i). Candidates who calculated an incorrect value of X in (ii) received partial credit for providing the correct formulas and coming up with a standard deviation lower than the MVP portfolio.
