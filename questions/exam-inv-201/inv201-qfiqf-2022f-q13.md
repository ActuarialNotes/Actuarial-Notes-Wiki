---
id: "inv201-qfiqf-2022f-q13"
exam: "Exam INV-201"
originally_exam: "Exam QFIQF"
topic: "Option Greeks"
learning_objective: "Applications and Risks of Derivatives"
difficulty: hard
type: multi-part
year: 2022
session: Fall
wiki_link:
  - Concepts/Option+Greeks
  - Concepts/Replicating+Portfolio
  - Concepts/Delta+Hedging
  - Concepts/Call+Spread
  - Concepts/European+Option
points: 0
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:e4b7757dbe2463968dd6ca2db6c761501c07d25cc4276cad2006da02fcac6d0f
  sources:
    - "SOA INV 201 curated past questions, Fall 2022, Question 13, PDF pp. 64-66, sha256:97227e3b608cb4a5f7af5d0312b2c79b46acf9dc289b9d5827fd371ef8ad4f1a — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-inv-201-questions.pdf"
    - "SOA INV 201 curated past solutions, Fall 2022, Question 13, PDF pp. 135-138, sha256:5bdc8b93dea6a802bea631600426ca20ddb5aba46c9530fd38c3fe2475cce9e7 — https://www.soa.org/globalassets/assets/files/edu/2026/spring/solutions/2026-02-inv-201-solutions.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-inv-201/inv201-qfiqf-2022f-q13.md
---

Consider a one-year contingent claim on Stock XYZ, a non-dividend-paying stock. The payoff of the contingent claim in one year is as follows:

![Exhibit, as the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/inv201-qfiqf-2022f-q13-1.png)

## Part a

Construct a strategy to replicate the payoff of the contingent claim with only European options on Stock XYZ.

### Explanation

The strategy required to replicate the payoff of the contingent claim consists of the following positions:

- A long position in a 100-strike one-year European call
- A short position in a 120-strike one-year European call

### Examiner Report

Most candidates were able to identify the correct European call positions to replicate the contingent claim. Partial credit is granted for a correct but incomplete specification of parameters (long/short, strike, maturity) strategy.

## Part b

Assume that:

- The Black-Scholes framework applies.
- The continuously compounded risk-free interest rate is 0%.
- The price of Stock XYZ is 110.
- The implied volatility used for both valuation and hedging is 30%.

Compare and contrast realized volatility and implied volatility.

### Explanation

Implied volatility is a parameter that matches the model option price to the market price using the Black-Scholes Model equation. Implied volatility is derived from the present and expected future data.

Realized volatility is a statistic that measures the standard deviation of returns for a past period. Realized volatility is derived from the past/historical data.

### Examiner Report

Most candidates answered this question correctly and were able to provide the clear definition for the two types of volatilities.

## Part c

(i) Calculate the Delta of this contingent claim.

(ii) Explain why the Delta is positive.

### Explanation

The Delta of the contingent claim is calculated as the sum of the delta of the replicating strategy in which

![Equation, as the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/inv201-qfiqf-2022f-q13-2.png)

![Equation, as the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/inv201-qfiqf-2022f-q13-3.png)

Therefore, the Delta of the contingent claim is:

$\Delta_{\text{Claim}} = +\Delta_{\text{Call}(K=100)} - \Delta_{\text{Call}(K=120)}$

= +0.68 - 0.44432

= 0.23568 ≈ 0.24

The overall Delta of the contingent claim is positive because:

- A call option with a lower strike will always have a Delta that is equal to or higher than a call with a higher strike.
- Since the call option that is long has a higher Delta than the call option that is short, the resulting net Delta of the contingent claim is positive.

### Examiner Report

Most candidates understood that the Delta of the contingent claim was the sum of the Deltas of the long and short European call positions from part (a). Some candidates did not calculate the correct values of the delta for the long and short European call positions.

For the overall Delta of the contingent claim, it was important to understand the relationship of the Delta of the two European call positions and how that impacts the overall Delta of the contingent claim. Most candidates only noted one or the other.

## Part d

Regarding a long position in the contingent claims, your colleague made the following comments:

- Comment 1: As the price of the underlying stock moves away from the price range within the two strike prices, we expect the Delta of the contingent claim to converge to zero.
- Comment 2: The net Gamma exposure of the contingent claim is always positive.

Assess each of your colleague's comments above.

### Explanation

Comment 1 is correct.

This is because any further movement of the price of the underlying asset above the higher strike of 120 or below the low strike of 100 will not have any meaningful effect on the contingent claim payoff.

Comment 2 is incorrect.

The net Gamma exposure of the contingent claim will switch from positive to negative when the underlying price moves from the lower strike of 100 to the higher strike of 120. Conversely, the net Gamma exposure of the contingent claim will switch from negative to positive when the underlying price moves from the higher strike of 120 to the lower strike of 100.

### Examiner Report

For Comment 1, it could be successfully approached by either describing the Delta for the two European call options and the net impact of those two Deltas or describing the Delta of the contingent claim. Most candidates took the first approach.

For Comment 2, it is important to state when Gamma for the contingent claim goes from negative to positive and vice versa. Some candidates stated the Gamma could be negative without providing additional details.

## Part e

Your firm enters into a long position in 100 of contingent claims described above and immediately delta hedges the position using the underlying shares. You are given:

- Initially, the price of the stock is 110, the price of the 100-strike European call is 18.14, and the price of the 120-strike European call is 9.28.
- One day later, the price of the stock is 130, the price of the 100-strike European call is 33.56, and the price of the 120-strike European call is 20.40.

Assume your firm has not rebalanced the hedge and only whole shares can be bought or sold.

(i) Calculate the profit or loss at the end of the next day from Delta hedging.

(ii) Explain why the profit or loss is not zero from Delta hedging.

### Explanation

To Delta hedge the 100 contingent claims, the firm needs to short 24 shares. The answer of 24 shares is derived from 100 contingent claims x 0.24 (delta of the contingent claim).

The profit or loss from Delta hedging is then calculated as:

![Equation, as the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/inv201-qfiqf-2022f-q13-4.png)

The loss is not zero from Delta hedging in that:

- There is a large movement in the price of the underlying.
- The firm has only Delta hedged and did not hedge the other Greeks.

### Examiner Report

The Delta for hedging the contingent claim is the same as from part (c). Most candidates calculated the payoff of the contingent claim correctly. Some candidates did not calculate the final loss due to either not scaling the number of shares needed for delta hedging or not using the correct Delta.

Regarding why the loss is not zero from Delta hedging. Most candidates identified that the other Greeks were not hedged. Not many candidates identified that the large movement in the underlying contributes to the non-zero loss.
