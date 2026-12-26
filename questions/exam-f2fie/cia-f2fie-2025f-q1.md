---
id: "cia-f2fie-2025f-q1"
exam: "Exam F2FIE"
topic: "Mean-Variance Optimization"
learning_objective: "Asset allocation"
difficulty: medium
type: multi-part
year: 2025
session: Fall
wiki_link:
  - Concepts/Mean-Variance+Optimization
  - Concepts/Asset+Allocation
  - Concepts/Investment+Policy+Statement
  - Concepts/Risk+Diversification
points: 5
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-25
  last_checked_by: agent:validate-chk-f2fie-b
  content_hash: sha256:eb7e7f64fb0d5e5845929a66ed8389ac377dc58360ab075b0052d724dd90c7f8
  sources:
    - "CIA, Exam F2FIE, Fall 2025: exam paper p.2-3; sample solutions p.5; sample solutions workbook, sha256:f1c3f0c544d147c2e64ca20247bf091aa5833eb51084bac81ec8f069178e2afb — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=837781&fid=837782"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-f2fie/cia-f2fie-2025f-q1.md
---

PQR Bank (PQR) is reviewing its existing investment portfolio to better align with its long-term financial goals and risk management policies. The current investment portfolio consists of two asset classes (Assets 3 and 4), which collectively deliver an expected portfolio return of 8.0% and exhibit a standard deviation (volatility) of 9.25%. These performance metrics reflect the objective of PQR to balance growth with risk exposure in a dynamic market environment.

The liabilities of PQR require an annual spending rate of 4.6%, which must be supported sustainably by investment returns. Given prevailing economic conditions, the expected annual inflation rate is 2.0%, which necessitates preserving the real purchasing power of the fund. Additionally, the portfolio incurs management expense fees totalling 1.5% per year. The risk-free rate is currently stable at 3.0%.

Investment objectives

- Return objective: The principal aim is to preserve the purchasing power of the fund after accounting for inflation and expenses, while achieving a Sharpe ratio above 0.55 and an optimal risk-return portfolio.
- Risk objective: To limit portfolio volatility to under 9.5%, ensuring controlled exposure to market fluctuations consistent with PQR's risk tolerance.

Using detailed data on the four asset classes, eight corner portfolios have been constructed and mapped onto a mean-variance efficient frontier to identify optimal risk-return trade-offs.

![Exhibit, as the CIA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/cia-f2fie-2025f-q1-1.png)

| Portfolio | Portfolio return | Portfolio standard deviation | Weights Asset 1 | Asset 2 | Asset 3 | Asset 4 |
|---|---|---|---|---|---|---|
| Portfolio 1 | 7.00% | 10.02% | 0.00% | 0.49% | 42.22% | 57.29% |
| Portfolio 2 | 8.00% | 8.48% | 0.00% | 14.51% | 40.10% | 45.40% |
| Portfolio 3 | 9.00% | 7.85% | 9.92% | 15.37% | 37.78% | 36.93% |
| Portfolio 4 | 10.00% | 8.13% | 20.18% | 15.79% | 35.46% | 28.57% |
| Portfolio 5 | 11.00% | 9.25% | 30.44% | 16.21% | 33.13% | 20.22% |
| Portfolio 6 | 12.00% | 10.96% | 40.69% | 16.63% | 30.81% | 11.87% |
| Portfolio 7 | 13.00% | 13.03% | 50.95% | 17.04% | 28.49% | 3.52% |
| Portfolio 8 | 14.00% | 15.32% | 62.13% | 17.05% | 20.82% | 0.00% |

In a recent strategic review meeting, the senior management raised a concern regarding the heavy concentration in Assets 3 and 4 in the current portfolio. They stressed the importance of incorporating all four asset classes to enhance diversification, reduce concentration risk and optimize the risk-return trade-offs. This exercise in portfolio optimization aims to refine the asset mix so that PQR can meet both its investment return expectations and risk management standards in a balanced and sustainable manner.

## Part a (2 points)

Evaluate the current portfolio based on the investment objectives. Please use the textbox in Brightspace to provide your answer.

### Explanation

*Answers are provided as submitted by participants, unedited and in their original language. Some answers may contain inaccurate calculations or content.* (CIA, sample solutions)

The required return for our portfolio is equal to 8.29% (as 8.29% is how we preserve the real purchasing power of the fund (which is equal to (1+ annual spending rate)\*(1+ inflation rate)\*(1+management fee)). The expected return is only 8% and therefore it does not meet this criteria. The sharpe ratio of the fund is equal to (expected return minus risk free rate)/volatility, which is (8%-3%)/9.25%=0.541. Therefore, the sharpe ratio requirement of 0.55 has not been met. The goal is to have a volatility under 9.5%, which is met (as we have a volatility of 9.25%). Now, if we wanted to end up on the efficient frontier, then we know that our portfolio would have to be a linear combination of the 2 adjacent corner portfolios. However, seeing the composition of all our corner portfolios, it is clear that a portfolio comprised of asset classes 3 and 4 is not a linear combination of any 2 corner portfolios, and so a portfolio comprised of asset classes 3 and 4 will not lie on the efficient frontier, so we have not created an optimal risk-return portfolio. In fact, we can even see that one of our corner portfolios has a higher expected return for the same level of risk (which is corner portfolio 5), which makes it even more clear that we have not created an optimal risk-return portfolio. Therefore, this portfolio comprised of assets 3 and 4 is not appropriate for our objectives (as the only requirement that was met was having a volatility lower than 9.5%).

## Part b (1 point)

Determine which corner portfolio is the tangency portfolio. Please use the "F2FIE Q1b" tab in the Excel answer sheet to provide your answer.

### Explanation

*Answers are provided as submitted by participants, unedited and in their original language. Some answers may contain inaccurate calculations or content.* (CIA, sample solutions)

Risk-Free Rate: 3%

|  |  | Portfolio SD | Sharpe Ratio |  |  |
|---|---|---|---|---|---|
| Portfolio | Portfolio Return |  |  |  |  |
| Portfolio 1 | 7.00% | 10.02% | 39.92% |  | 39.92% |
| Portfolio 2 | 8.00% | 8.48% | 58.96% |  | 58.96% |
| Portfolio 3 | 9.00% | 7.85% | 76.43% |  | 76.43% |
| Portfolio 4 | 10.00% | 8.13% | 86.10% |  | 86.10% |
| Portfolio 5 | 11.00% | 9.25% | 86.49% | < Highest Sharpe Ratio | 86.49% |
| Portfolio 6 | 12.00% | 10.96% | 82.12% |  | 82.12% |
| Portfolio 7 | 13.00% | 13.03% | 76.75% |  | 76.75% |
| Portfolio 8 | 14.00% | 15.32% | 71.80% |  | 71.80% |

1.0829238

0.0829238

0.5405405405

The tangency portfolio should be corner portfolio 5 because it has the highest Sharpe ratio.

## Part c (2 points)

Determine whether PQR should choose this tangency portfolio based on the investment objectives and the senior management's concern. Please use the textbox in Brightspace to provide your answer.

### Explanation

*Answers are provided as submitted by participants, unedited and in their original language. Some answers may contain inaccurate calculations or content.* (CIA, sample solutions)

Yes, I think PQR should choose the tangency portfolio as their new portfolio and here are the reasons. It has the highest Sarpe ratio out of all the suggested portfolios, which means better performance (excess return per unit of risk) and it is above the Sharpe ratio of 0.55 stated in return objective. It allows to maintain the purchasing power because return after fees (expenses of 1.5%) is 9.5% and it is above the required 7.74% (computed above). Also, its volatility of 9.25% is in fact below 9.50%, ensuring controlled exposure to market fluctuations. To add to that, it has a diversified asset allocation with no asset classes weight above 35% and all above 15%.

> [!warning] Errors in this answer
>
> *Found by Actuarial Notes (not yet checked by a person). The answer above is printed as the CIA published it.*
>
> - The required return isn't 7.74%. Part (a) found 8.29% before fees. After fees the portfolio has to earn (1.046)(1.02) - 1 = 6.69%, and that is the figure to compare with 9.5%. The conclusion is still right.
