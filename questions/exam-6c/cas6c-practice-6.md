---
id: "cas6c-practice-6"
exam: "Exam 6C"
topic: "Risk Adjustment for Non-Financial Risk"
learning_objective: "Canadian Financial Reporting, Solvency, and Professional Responsibility"
difficulty: hard
type: multi-part
wiki_link:
  - Concepts/Risk+Adjustment+for+Non-Financial+Risk
  - Concepts/Reinsurance+Contracts+Held
points: 3
verification:
  status: unverified
  confidence: null
  last_checked: null
  last_checked_by: null
  content_hash: sha256:763b9fb8891d0ed9d5e042821ebe620cf116b0ee733777d641537416e67518a3
  sources: []
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-6c/cas6c-practice-6.md
---

XYZ Insurance Company uses the quantile method to calculate its risk adjustment. The actuary assumes that the present value of future cash flows follows a lognormal distribution and has selected different confidence levels for gross (80th percentile) and net (70th percentile) positions.

The gross and net lognormal parameters are:

|  | μ | σ |
|---|---|---|
| Gross | 14.50 | 0.35 |
| Net | 14.20 | 0.20 |

Given:

| - Mean = | exp(μ + σ²/2) |
|---|---|
| - Median = | exp(μ) |
| - the percentile = | exp(μ + (zₓ × σ)) |
| - z₀.₈₀ = | 0.8416 |
| - z₀.₇₀ = | 0.5244 |

## Part a (1.25 points)

Calculate the ceded risk adjustment as the difference between gross and net risk adjustments

### Explanation

| Gross mean | 2107999.602 |
|---|---|
| Net mean | 1498537.215 |

| Gross 80th | 2661924.725 |
|---|---|
| Net 70th | 1631287.274 |

| Gross RA | 553925.1229 |
|---|---|
| Net RA | 132750.0598 |

Then according to the question ceded RA = Gross RA - Net RA 421175.0631

## Part b (0.25 points)

Define the risk adjustment for reinsurance contracts held

### Explanation

Risk Adjustment for reinsurance contract held is the amount an entity require for bearing the uncertainty about timing and amout of reinsurance cashflows for non financial risk

## Part c (0.5 points)

Describe how the cost of reinsurance can be used to determine the risk adjustment for reinsurance contracts held

### Explanation

The risk adjustment is directly related to the cost of reinsurnace as its essentially the compensation an entity requires to relieve themselves of the risk, we can select a higher percentile using different methods

## Part d (1 point)

Describe how the risk adjustment as a percentage of present value of future cash flows would differ between gross and ceded under:

i) A quota share treaty

ii) An excess of loss treaty covering losses above a fixed dollar threshold

### Explanation

i. the % would be the same between gross and ceded, since ceded would be a % of gross cash flow

ii. the risk adjustment % would be higher for the ceded compared to gross, since the excess of loss treaty would have higher volatility for the ceded portion

### Examiner Report

Reference: CIA IFRS 2 (Risk Adjustment)

Selection Criteria: Candidates did not perform well on this question. This is a great question that combines understanding of the Risk Adjustment concept with reinsurance concepts.

Full Credit Narrative:

Part a. of this question is fairly straightforward - the candidate just needs to understand what the risk adjustment represents in the context of a loss distribution.

Part b. is a straightforward definition, but parts c. and d. require more understanding of reinsurance risk transfer

Pitfalls/Mistakes:

1. Many candidates did not remember to deduct the mean from the 80th and 70th percentiles of the distributions to get the risk adjustments

2. Most candidates had some intuitive understanding of the answers for parts c. and d., but were unable to provide a clear enough explanation for full credit
