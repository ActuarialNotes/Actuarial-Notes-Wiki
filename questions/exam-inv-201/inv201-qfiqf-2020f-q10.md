---
id: "inv201-qfiqf-2020f-q10"
exam: "Exam INV-201"
originally_exam: "Exam QFIQF"
topic: "Hedging"
learning_objective: "Applications and Risks of Derivatives"
difficulty: hard
type: multi-part
year: 2020
session: Fall
wiki_link:
  - Concepts/Hedging
  - Concepts/Equity-Linked+Insurance
  - Concepts/Interest+Rate+Risk
  - Concepts/Volatility
points: 2
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:90c609199b9d6347110c0ce4197604cba39da5a32673b733a6d9b4af46317182
  sources:
    - "SOA INV 201 curated past questions, Fall 2020, Question 10, PDF pp. 47-50, sha256:97227e3b608cb4a5f7af5d0312b2c79b46acf9dc289b9d5827fd371ef8ad4f1a — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-inv-201-questions.pdf"
    - "SOA INV 201 curated past solutions, Fall 2020, Question 10, PDF pp. 101-105, sha256:5bdc8b93dea6a802bea631600426ca20ddb5aba46c9530fd38c3fe2475cce9e7 — https://www.soa.org/globalassets/assets/files/edu/2026/spring/solutions/2026-02-inv-201-solutions.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-inv-201/inv201-qfiqf-2020f-q10.md
---

**Question (Excel can be used to do the calculation):**

You were asked to construct a self-financing delta-rho dynamic hedging strategy for a portfolio of variable annuities (VA) contracts. Assume that:

![As the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/inv201-qfiqf-2020f-q10-1.png)

![As the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/inv201-qfiqf-2020f-q10-2.png)

## Part a

Calculate the position in each of the three assets at time 0.

### Explanation

![As the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/inv201-qfiqf-2020f-q10-3.png)

### Examiner Report

This question is to test candidates' understanding on the features of guaranteed riders of a VA contract and hedging strategies against equity, interest rate and volatility risk.

A few candidates answered this question and very few of them successfully identify the position. Most candidates left this part as blank.

## Part b

Define the objective of the hedging strategy in terms of the insurer's hedged loss at maturity.

### Explanation

![As the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/inv201-qfiqf-2020f-q10-4.png)

### Examiner Report

More than half of candidates performed well in this question. The remaining candidates failed to correctly describe that the objective of a hedging strategy is to offset the insurer's unhedged loss at maturity with the terminal value of the hedging portfolio.

## Part c

Suppose that the hedge position is determined based on the Black-Scholes-Vasicek (BSV) model for parts (c) and (d).

State one problem with using the forward-looking approach to calibrate the stock volatility.

### Explanation

The problems of the approach include:

- VAs have long-term maturities, while forward-looking measures are extracted from shorter-term traded options (which may involve unsound extrapolation)
- Two models that are well calibrated to the implied volatility vanilla option surface may lead to very different prices and hedge ratios for exotic option
- Therefore, there is no guarantee that implied volatilities from traded vanilla options will consist in appropriate volatility inputs when hedging VAs with non-vanilla features, such as GMWBs

### Examiner Report

Only a few candidates successfully identified relevant problems that describe the difficulties of using the forward-looking approach to calibrate the stock volatility. Candidates should compare the differences in features between VA contracts and traded derivatives in market (outlined in the solution below).

## Part d

Next, 100,000 daily market scenarios were projected under each of the three different market models below (where the Brownian motions driving the interest rate and equity processes are independent of each other). These models are data-generating models used to simulate the impact of model risk on the insurer's hedged losses (where model risk refers to deviation between the data-generating model and insurer's hedging model).

| Model | Equity Model | Interest Rate Model |
|---|---|---|
| A | Black-Scholes | One-factor CIR |
| B | Black-Scholes | Three-factor CIR |
| C | Heston | Three-factor CIR |

The table below presents the Conditional Tail Expectation (CTE) 95% measure of the insurer's hedged loss at maturity under each market model. However, the names of the corresponding market models are not disclosed in the results below.

| Table | Model X | Model Y | Model Z |
|---|---|---|---|
| CTE 95% | 1.8 | 0.5 | 4.0 |

(i) Identify the sources of model risk in your hedging strategy under each of Models A, B, and C.

(ii) Identify the corresponding market model by matching Model X, Y, and Z to Model A, B, or C. Justify your answer.

### Explanation

(i)

Model A: difference in interest rate model (CIR vs Vasicek)

Model B: changes in the slope and curvature of term structure are not accounted for in the hedging strategy, but are reflected in the model

Model C: stochastic volatility and change in the slope and curvature of term structure are not accounted for in the hedging strategy, but are reflected in the model

(ii)

Model X: CTE 95% of 1.8 is for Model B.

Model Y: CTE 95% of 0.5 is for Model A.

Model Z: CTE 95% of 4 is for Model C.

Justification:

Since the insurer always uses the BSV model to establish its hedging, the three data-generating models give rise to varying degrees of model risk. Market model with higher level of deviation from the BSV model will get the less effective hedging results.

### Examiner Report

For candidates who answered this question, candidates performed well in part (i). They successfully identified the features of those three models. They also performed fairly in part (ii) but some of them didn't provide any justification on the matches, and some of them didn't correctly understand the relationship between the impact of model risk on the effectiveness of hedging strategies and the level of resulting CTE.

## Part e (1 point)

You asked your actuarial student to graph the insurer's hedged loss against the stock market volatility for each market model (i.e., Model A, B, C). In the report, you noticed the insurer's hedged loss is mostly centered at zero (without any trends) in all three models.

Explain whether you agree with the student's result.

### Explanation

Do not agree with the result.

Because this hedge does not protect against Vega risk, the hedged loss should not be mostly centered around zero for varying degrees of stock market volatility. The hedged loss should be centered at zero around the unconditional volatility with a trend line for varying degrees of stock market volatility.

### Examiner Report

Only a few candidates successfully identified the student is wrong. For some of those who disagreed with the students, they failed to provide appropriate justifications. Successful candidates noticed the hedge strategy didn't hedge market volatility and considered its impact on hedged loss.

## Part f (1 point)

You expect the interest rate will steadily rise throughout the term of the VA contracts.

(i) Explain how a delta-only hedging strategy would affect the insurer's hedged loss if your expectation becomes a reality.

(ii) Explain how a wrong expectation would affect the insurer's hedged loss after modifying the hedge strategy.

### Explanation

(i) If the interest rates rise steadily throughout the term of the VA contracts, the value of the guarantees offered by the insurer will decrease, resulting in a net gain for the insurer if rho risk is not hedged (i.e., delta-only strategy).

(ii) If interest rates turn out to be low and stable, a delta-rho hedge strategy can reduce the insurer's exposure to large hedging losses, as compared to delta-only hedge.

### Examiner Report

About a half of candidates performed well in this question. The remaining candidates failed to understand the impact of interest rate on the VA guaranteed riders
