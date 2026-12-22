---
id: "inv201-qfiqf-2020f-q7"
exam: "Exam INV-201"
originally_exam: "Exam QFIQF"
topic: "Volatility Smile"
learning_objective: "Valuation of Derivatives"
difficulty: hard
type: multi-part
year: 2020
session: Fall
wiki_link:
  - Concepts/Volatility+Smile
  - Concepts/Indexed+Annuity
  - Concepts/Replicating+Portfolio
  - Concepts/Call+Spread
  - Concepts/Stochastic+Volatility
points: 0
verification:
  status: unverified
  confidence: null
  last_checked: null
  last_checked_by: null
  content_hash: sha256:106049365cc78a140e9f7d20e5580fc00766a859956460e16eb47acd40e90664
  sources: []
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-inv-201/inv201-qfiqf-2020f-q7.md
---

**Question (Excel can be used to do the calculation):**

You are a pricing actuary of an insurance company.

Your company is considering offering an index annuity product where interest rate credited is max (0%, min (the index return of T&T 400, a cap)).

Currently you are considering offering an annual cap of 5%. The index annuity is renewable annually.

Your company is planning to replicate the index credit using options.

You asked a junior analyst on your team to collect the information to price the replicating portfolio. He has provided the following:

- Risk free interest rate is 3.0% per annum.
- Dividend rate is 0.0% per annum.
- The current T&T 400 level is 100.
- Based on the implied volatility (IV) for options of 1year maturity, he has fitted an implied volatility function IV(K) = 15% + (K-100) \*1.4%, where K is the strike level.
- Your company is budgeting 0.5% of the initial contract deposit for the replicating portfolio.

## Part a

(i) Explain volatility smiles.

### Explanation

(i) When plot the market implied volatility vs the strike price or in-the-moneyness of the options, we often observe implied volatility is non-constant as function of strikes, with lower implied volatility near the at-the-money (ATM) strike, and higher implied volatility for both lower and higher strikes.

### Examiner Report

This question was intended to measure candidates' understanding of equity derivative and volatility smile. Most candidates well understood the volatility smile but showed a lack of knowledge of the practical equity derivative application.

Most candidates performed well in part (a). The purpose of part (a) was to measure the understanding of volatility smile.

## Part b

Describe the most salient characteristics of the equity volatility smile.

### Explanation

Describe the most salient characteristics of the equity volatility smile. Commentary on Question:

Candidates demonstrated modest understanding in part (b).

- Its most notable character is the negative slope as a function of the strike.
- The negative slope is generally steeper for short expiration.
- Implied volatility and index returns are negatively correlated.
- Equity smile is often a smirk than a smile – increase and decrease in implied volatility are often asymmetric. skew is partially due to an asymmetry in the way equity index movement: large negative returns are much more frequent than large positive returns.
- There is also a demand component that contributes to smile, people are willing to pay additional premium for hedge of large movement.

## Part c

Identify the trades of the replicating portfolio.

### Explanation

By offering return of premium and a cap on T&T growth, the index annuity longs an at-the-money call and shorts an out-of-the-money call at 5 delta.

Assume no lapse or redemption before renewal, to hedge this liability, company should buy an at-the-money call and sell an out-the-money call at 105%, at inception.

### Examiner Report

Most candidates performed poorly in part (c). Some candidates showed a lack of understanding of replicating portfolio construction.

## Part d

For part (d), identify the formula used (with reference to the formula # in the Formula Sheet as provided.)

Calculate the price for the replicating portfolio and determine whether the budget is sufficient for the hedging, using the fitted implied volatility function IV(K) provided.

### Explanation

![Equation, as the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/inv201-qfiqf-2020f-q7-1.png)

For at-the-money call: S=100, K=100, r =3%, d=0%, t=1, σ=15% + (100-100) \*1.4%=15%

Plug into formula above, C(100) = 7.49

For Out-of-money call: S=100, K=105, r =3%, d=0%, t=1; σ=15% + (105-100) \*1.4%=22%

Plug into formula above, C(105) = 7.93

The hedge portfolio price = 7.49 – 7.93 = -0.44 &lt; 0.5

Yes, the budget is sufficient

### Examiner Report

The candidates who had a right approach in part (c) also performed well in part (d). However, many candidates made mistakes in calculation.

## Part e

Explain the reasonableness of the implied volatility function IV(K) in the context of smile arbitrage.

### Explanation

When a portfolio of options with non-negative (non-positive) payoff actually has a negative (positive) market price while using the volatility smile, the volatility smile is considered not arbitrage-free.

Since we are long an at-the-money call (paying \$5.80) and short an out-the-money call (receiving \$6.50), we are receiving \$0.7 by constructing this portfolio, while the portfolio will have a non-negative payoff (call spread).

Therefore, arbitrage exists, due to unreasonable volatility smile.

### Examiner Report

Most candidates performed poorly in part (e). Most candidates didn't approach the question from the arbitrage-free perspective.

## Part f

As an improvement to the current product offering, the product actuary would like to add a guarantee so that the index credit cap would be at least 3%. The cap is reset so that the total replication cost equals the 0.5% budget.

(i) Identify types of market conditions that would negatively affect the ability to manage the product with the added guarantee.

(ii) Suggest a modeling approach to better measure the risk.

### Explanation

(i) The embedded option in this index annuity is basically a call spread (long ATM call + short OTM call), with the new product design feature, the price of the portfolio is 0.5 = ATM call – OTM call, where we could back out the OTM call strike, however which is floored at 3%.

The possible challenge of such product design is budget is not enough to offer a cap of at least 3%, then the product has to be offered at a loss or below the expected profit level.

(ii) It is important for the pricing actuaries to understand the market condition where such risk exists.

This could be achieved by model the market condition: interest rate, equity level, equity volatility stochastically, especially equity volatility smile, as it drives the difference between ATM call and OTM call.

With, stochastically volatility models, volatility can change through time, are a function of time, index level, strike level.

Pros: automatically create a volatility smile – is appropriate for pricing exotic option, it could also match the term structure of the volatility.

Cons: cannot replicate European options, only can approximate. The calibration can be unstable, resulting in jumps in mark-to-market Profit/Loss; can be calibrated using vanilla option or exotic option, but not both at the same time.
