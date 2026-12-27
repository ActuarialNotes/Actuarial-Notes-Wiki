---
id: "inv201-qfiqf-2023f-q7"
exam: "Exam INV-201"
originally_exam: "Exam QFIQF"
topic: "Volatility"
learning_objective: "Applications and Risks of Derivatives"
difficulty: medium
type: multi-part
year: 2023
session: Fall
wiki_link:
  - Concepts/Volatility
  - Concepts/Delta+Hedging
  - Concepts/Black-Scholes+Model
  - Concepts/Call+Option
points: 0
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:6e388ffe243f3d398bffed8d0d43bfd86a84df4ebb920c359f7890b68f5b7de7
  sources:
    - "SOA INV 201 curated past questions, Fall 2023, Question 7, PDF pp. 72-73, sha256:97227e3b608cb4a5f7af5d0312b2c79b46acf9dc289b9d5827fd371ef8ad4f1a — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-inv-201-questions.pdf"
    - "SOA INV 201 curated past solutions, Fall 2023, Question 7, PDF pp. 149-152, sha256:5bdc8b93dea6a802bea631600426ca20ddb5aba46c9530fd38c3fe2475cce9e7 — https://www.soa.org/globalassets/assets/files/edu/2026/spring/solutions/2026-02-inv-201-solutions.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-inv-201/inv201-qfiqf-2023f-q7.md
---

As an option trader, you look at how to make profit from volatility arbitrage. To manage your risk, you use the Black-Scholes based Delta hedge and rebalance your hedges daily.

For the volatility used for hedging, you consider one of the following two choices:

- Implied volatility
- Actual volatility

## Part a

List the pros and the cons of hedging with implied volatility and actual volatility.

### Explanation

Pros of hedging with implied volatility:

- No local fluctuations in profit and loss (continually making a profit)
- Only need to be on the right side of the trade to profit (buy when actual is going to be higher than implied and sell if lower)
- The number that goes into the delta is implied volatility, which is easy to observe
- The profit each day is deterministic

Cons of hedging with implied volatility:

- You don't know how much money you will make, only that it is positive. The present value of the total profit at expiration is path dependent

Pros of hedging with actual/realized volatility:

- Profit at expiration is known when hedging with actual volatility

Cons of hedging with actual/realized volatility:

- Subject to profit and loss fluctuations during the life of the option, which can be less appealing from a local risk management perspective

- Unlikely to be totally confident in your volatility forecast (the number put into the delta formula)

### Examiner Report

Candidates generally did well on this part of the question.

## Part b

Choose the most appropriate volatility for hedging under each of the following two constraints.

(i) Mark to model

(ii) Mark to market

### Explanation

Under the constraint of "Mark to model" where you are not concerned about the day-to-day fluctuations in the mark-to-market profit and loss, it is better to hedge with actual volatility if you are confident about estimating the actual volatilities. Its expected total profit is not far from the optimal payoff under hedging with implied vol and its standard deviation of final profit is zero.

Under the constraint of "Mark to Market" where you must worry about the short-term fluctuations of profit and loss, it is more appropriate to hedge with implied volatility under which you continuously make profit without much short-term fluctuation and annoyance from risk management despite the final profit is path dependent.

### Examiner Report

Candidates generally did well on this question.

## Part c

Assume the following:

- The risk-free interest rate is 0.
- The spot price of a non-dividend-paying stock XYZ is 100.
- While the implied volatility σ(implied) of the at-the-money 1-year call option on XYZ is 20%, you predict that the actual volatility σ(actual) of XYZ for the next year will be 30%.

Design a volatility arbitrage to make money assuming that your prediction is correct and that you hedge with actual volatility.

### Explanation

Because the predicted actual volatility is higher than the implied volatility, the call option is under-valued.

Thus, the volatility arbitrage strategy is to:

(a) Buy the call option

(b) Sell the stock XYZ by shares determined by the Delta N(d1) where d1 is calculated using actual volatility

(c) Invest the cash earning the risk-free rate or borrow paying the risk-free rate

The strategy needs to be executed and the delta hedge to be rebalanced as frequently as possible (e.g., daily)

### Examiner Report

Most candidates noted why you should buy the call option, but not all did (i.e., the call was undervalued since actual volatility is higher than implied). Most candidates correctly wrote to buy the call option and sell the stock, although not all mentioned that the number of shares is determined by delta (N(d1)). Many candidates missed the last piece of the volatility arbitrage strategy – to invest the cash earning the risk-free rate or borrow paying the risk-free rate – and many candidates missed the fact that the volatility arbitrage needs to be rebalanced frequently.

## Part d

Calculate the final profit from the arbitrage executed in part (c).

### Explanation

S=100, K=100, r=0%, T=1

σ(actual) = 30%; σ(implied) = 20%

![Exhibit, as the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/inv201-qfiqf-2023f-q7-1.png)

Plug in all the values, the Black-Scholes formula for the call option can be simplified because of r=0, d=0, T=1, and S/K=1

![Exhibit, as the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/inv201-qfiqf-2023f-q7-2.png)

### Examiner Report

Many candidates did well here.
