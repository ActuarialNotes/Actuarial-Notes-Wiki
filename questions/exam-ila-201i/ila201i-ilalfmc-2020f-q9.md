---
id: "ila201i-ilalfmc-2020f-q9"
exam: "Exam ILA-201I"
originally_exam: "Exam ILALFMC"
topic: "Valuation Principle"
learning_objective: "Capital Management"
difficulty: medium
type: multi-part
year: 2020
session: Fall
wiki_link:
  - Concepts/Valuation+Principle
points: 9
verification:
  status: unverified
  confidence: null
  last_checked: null
  last_checked_by: null
  content_hash: sha256:8d8a9f02fc79ab904a2eac059652d8a3715427e161ebd0008990ee1a60645267
  sources: []
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-ila-201i/ila201i-ilalfmc-2020f-q9.md
---

## Part a (2 points)

With respect to methods of valuing segregated fund policy liabilities:

(i) Explain why avoiding excessive and unnecessary pro-cyclicality is a desirable feature.

(ii) List five other desirable features.

### Explanation

Explain and calculate regulatory capital using various international frameworks

3(a), 3(b) The Candidate will be able to:

a) Analyze the impact of risk diversification, including considerations for modeling and offsets between mortality and longevity risk

## Part b (3 points)

With respect to hedging in the context of CALM valuations:

(i) (1 point) Describe the steps required for a first-principles application of CALM with a dynamic hedging program.

(ii) (2 points) Describe the risks and costs of hedging to reflect in valuation.

### Explanation

Understand the role and framework used by regulators and credit rating agencies for evaluating life insurance companies

(1a) The Candidate will be able to:

- Compare and apply methods for life and annuity product reserves
- Evaluate, calculate, and interpret liabilities
- Recommend and justify appropriate valuation assumptions

**Sources:**

2(a) ILA201-604-25: OSFI Guideline – Life Insurance Capital Adequacy Test

(LICAT), November 2024, Ch. 1-6 (excluding Sections 4.2-4.4)

3(a), 3(b) CIA Educational Note: Financial Condition Testing, Jan 2023 (Appendix

A only)

Report of the Task Force on Segregated Fund Liability and Capital Methodologies (Aug 2010) [Can-1-32]

CIA Educational Note: Reflection of Hedging in Segregated Fund Valuation – May 2012 [Can-1-13]

(a) (LO 2a) With respect to methods of valuing segregated fund policy liabilities:

(i) Explain why avoiding excessive and unnecessary pro-cyclicality is a desirable feature.

(ii) List five other desirable features.

(i) Pro-cyclicality is the idea that value of the guarantee increases when markets crash due to the increased in-the-moneyness and the fact that market volatility increases after a crash. This impacts the expected guarantee payoff and the cost of hedging. Segregated fund guarantees are often long duration and the unhedged liabilities are driven by long-term views on investment returns. Given the contracts are long-duration liabilities, it may not make sense to fully reflect short-term volatility that arises from market crashes, which is not expected to persist.

(ii) Desirable features of valuing segregated fund policy liabilities:

1. Practical

2. Economically sound

3. Comprehensive

4. Comparable

5. Results in an appropriate emergence of profits

6. Avoid excessive and unnecessary pro-cyclicality

(b) (LO 2a) With respect to hedging in the context of CALM valuations:

(i)

(ii)

(i) Steps for a first-principles approach to CALM dynamic hedging:

1. Generate real-world stochastic scenarios of market assumptions; investment returns and interest rates.

2. For each scenario,

a. Project liability cash flows over the term of the liabilities using actuarial assumptions that include MfADs,

b. At each time step, calculate the Greeks (those being hedged),

c. Using the information from step b, project the rebalancing of the hedge portfolio and the resulting hedge portfolio cash flows,

d. Perform a roll-forward CALM cash flow test to determine the amount of required assets which reduce to zero at the last liability cash flow, taking into account the cash flows from the hedge portfolio calculated in step c.

3. Calculate the CTE (60% to 80%) of the value of required assets.

(ii) The following are risks and costs associated of hedging that should be reflected in valuation:

1. Basis risk: Basis risk arises from the imperfect alignment between hedging instruments and fund returns underlying segregated fund guarantees. Hedging programs typically use derivative instruments which derive their value from market indices, while the segregated fund products offer managed fund investment options whose goal is often to outperform some benchmark. Hedging instruments do not replicate the element of active management and may also fail to exactly replicate the indices they are tracking.

2. Liquidity risk: Non-commission-type costs associated with transactions required to rebalance the portfolio.

3. Transaction costs and commissions: Hedging programs can have significant amounts of trading which generate transaction costs.

4. Counterparty risk: Additional credit risk associated with derivatives specifically related to the hedging program.

5. Volatility risk: Dynamic hedging strategies such as delta hedging eliminate market/delta risk but introduce volatility/vega risk. In volatile markets, the cost of rebalancing the portfolio can increase substantially.

6. Risks intentionally not hedged: For practicality/materiality purposes, insurers may choose not to hedge certain risks, such as gamma risk

7. Risks not explicitly modelled: Would need to be included in the valuation in some fashion.

8. Discrete vs continuous rebalancing: In practice, dynamic hedging strategies are designed such that they rebalance at discrete intervals, which is different than theoretical strategies based upon continuous rebalancing. Less frequent rebalancing in modelling versus in practice would imply conservatism in the valuation.

9. Operational risk: Hedging programs can introduce new operational risk due to their complexity.

### Examiner Report

This question tested the candidates' knowledge of the valuation of segregated fund guarantees.

For part (i) candidates were expected to define pro-cyclicality and describe why it is undesirable in valuation. In general, candidates did not relate long duration liabilities to short term market variability nor explain why a market crash may result in increased guarantees and increase in hedging costs.

For part (ii) full credit was received if candidates explained features without listing the actual names.

Candidates generally did well on part (i). For part (ii), most candidates did not describe enough risks and costs required for full credit.

## Part c (4 points)

NewCo Life recently introduced their first segregated fund product with guarantees. NewCo will dynamically hedge most, but not all, aspects of the liability.

For valuation, NewCo is considering using either the Adapted Risk Neutral Method or the Hedge Cost Method as an approximation to the First Principles Stochastic-on-Stochastic Method.

(i) (1 point) List the pros and cons of both approximation methods.

(ii) (3 points) Recommend an approximation method. Justify your answer.

### Explanation

a. Adapted Risk Neutral Method

i. Pros:

1. Does not require a stochastic-on-stochastic projection

2. Does not require development of proxy functions

ii. Cons:

1. Lack of convergence to CALM when only partial hedging is employed

2. Amount of hedges held is not explicitly calculated

b. Hedge Cost Method:

i. Pros:

1. No stochastic inner loop required

2. Useful when analyzing CTE(0)

ii. Cons:

1. Produces a distribution of outcomes that is significantly different from the true outcomes

2. Amount of hedges held is not explicitly calculated

(ii)

I recommend NewCo use the Adaptive Risk Neutral (ARN) method.

ARN can be appropriate when material hedging is performed against a risk neutral liability. HCM uses real world scenarios where adverse scenarios will be those with poor investment returns, similar to a no-hedge scenario. Since NewCo is hedging most of the risks for this product, ARN is an appropriate approximation.

ARN may require adaptations for aspects of the risk neutral liability not being hedged. HCM requires assumptions to be developed for hedge costs and hedging program benefits. The number of assumptions / adaptations needed is less under ARN. This is beneficial since NewCo does not have experience with the product nor corresponding hedging program.

Neither ARN nor HCM require SOS calculations. From computational efficiency, the two methods are relatively equivalent.

ARN provides good alignment with asset / liability movement and reduces income volatility. HCM produces a distribution of outcomes that is significantly different from true outcomes. With HCM, emergence of profit and tracking of hedge error is not expected to follow actual patterns. ARN better meets the objective of reducing income volatility than HCM.

The actuary should use caution when using HCM over a long period of time. Similar caution not stated for the ARN method.

### Examiner Report

For part (i), most candidates were able to list the pros and cons of both the Adapted Risk Neutral (ARN) method and the Hedge Cost (HC) Method. In part (ii) candidates were expected to choose and provide sufficient rationale between ARN and HC. Candidates were given credit for recommending the HC method if appropriate justification was provided. Some candidates chose another method, and received appropriate credit based on rationale.
