---
id: "ila201i-ilalfmc-2022s-q6"
exam: "Exam ILA-201I"
originally_exam: "Exam ILALFMC"
topic: "IFRS 17"
learning_objective: "International Financial Reporting Requirements"
difficulty: medium
type: multi-part
year: 2022
session: Spring
wiki_link:
  - Concepts/IFRS+17
points: 10
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:85adb5d97aec6b4eb3f0bbbe659ae351365e7d887df9eb1a4458d8044075ad0f
  sources:
    - "SOA, ILA 201-I curated past exam questions, PDF pp. 67–69, sha256:e3392b55d90377e255acd1dbfcd57bdcae019935edf7a7499f66c87aee0684d4 — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-ila-201i-questions.pdf"
    - "SOA, ILA 201-I curated past exam solutions, PDF pp. 121–124, sha256:87ff63d6c625116f400c5723d46c42ae0665fbd91af73b7d2131a631fd184cc4 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-ila-201i-solutions.pdf"
    - "SOA, ILA 201-I curated past exam workbook, tabs S22 Q6(d)(ii) Question, sha256:0c39c5e6b5ebc8297c3e4ca8414d43f1d4df1a32cc141ce46104d51d58e6cce4 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-ila-201i-excel.xlsx"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-ila-201i/ila201i-ilalfmc-2022s-q6.md
---

You are working on the implementation of IFRS 17 for the UL product at Star Life, a Canadian life insurance company. The liabilities for the UL product will be measured using the general measurement model (GMM).

## Part a (2 points)

(i) Explain the purpose of the Risk Adjustment (RA) within the GMM.

(ii) List three risks to be included in the RA

(iii) List three risks to be excluded in the RA

### Explanation

(i) The Risk adjustment is the compensation to the insurer for bearing uncertainty of timing and amount of cashflow obligations. It is only applied to non-financial risks and is determined at the entity level perspective.

(ii) Risks to include: Insurance Risk, Lapse Risk, Expense Risk

(iii) Risks to exclude: Operational Risk, Market Risk, Financial Risk.

### Examiner Report

This question tested the candidates' knowledge of IFRS 17.

Candidates generally did well on this part of the question. The most common mistake was to not specify the Risk Adjustment is for non-financial risks. Another common mistake was to say that the Risk Adjustment is an additional buffer for unexpected experience instead of recognizing it is compensation required by the insurer for bearing the risk. Full credit was received for listing a subtype of a risk instead of the risk. For example, Mortality Risk instead of Insurance Risk.

Candidates generally received full credit for part (ii) and part (iii).

## Part b (2 points)

Identify the considerations to use the current IFRS 4 MfADs as a starting point for calculating the IFRS 17 RA.

### Explanation

There are several considerations required when using the IFRS 4 MfADs as the starting point for the IFRS 17 Risk Adjustment including:

1) Ensure that the aggregate Risk Adjustment reflects the entity's requirements for bearing the risk uncertainty.

2) Ensure that diversification benefits are appropriately reflected.

3) IFRS 17 requires that the equivalent confidence level of the Risk Adjustment is disclosed. The IFRS 4 PfADs are converted into a confidence level.

4) Margins need to be split between gross and ceded contracts.

5) PfADs to be adjusted for pass-through features.

### Examiner Report

Candidates generally realized that a confidence level is required for IFRS 17 and that diversification benefits are to be considered. Few candidates provided that the Risk Adjustment needed to reflect the entity's requirements for bearing the risk, that margins need to be split between gross and ceded, or that adjustments are required for pass-through features.

## Part c (2 points)

Describe two techniques which can be used to set the RA under an aggregate approach.

### Explanation

The aggregated approach calculates the Risk Adjustment at the segment level and are reliant on the precision of the aggregate calculation. There are hybrid approach options that combine the unit of account and aggregate approach. MfADs will need to be recalibrated if aggregate Risk Adjustment is outside of the target range.

Two possible aggregate approaches are:

1) Cost of Capital Approach

a. Project Required Capital for non-financial risks for the duration of the policies

b. Multiply the required capital by the cost of capital rate to determine the compensation required in each future period.

c. Discount these amounts back to the valuation date to calculate the risk adjustment.

2) Quantile Technique

a. Generate a distribution for future cash flows

b. Determine the target confidence level that corresponds to the compensation required by the company

c. Risk adjustment is set to VaR or CTE at the selected target confidence level minus the mean of the PV of probability weighted cash-flows (CTE 0).

### Examiner Report

Most candidates received partial credit on this part of the question. Most candidates were able to name the two approaches, and at least partially describe how they work.

## Part d (4 points)

You are given the following information from a LICAT exercise:

- Present value of probability-weighted cash flows: 40,000
- Components of Base Solvency Buffer from LICAT:

| Credit Risks | 3,000 |
|---|---|
| Market Risks | |
| Interest Rates | 5,500 |
| Others | 3,500 |
| Insurance Risks | |
| Level | 10,000 |
| Trend | 8,000 |
| Volatility | 2,500 |
| Catastrophe | 2,000 |
| Operational Risks | 500 |
| Diversification Adjustment | 20% |

| Percentile | 75% | 85% | 95% |
|---|---|---|---|
| Standard Normal Value | 0.67449 | 1.036433 | 1.644854 |

(i) (1 point) Describe an approach for using LICAT results to quantify an equivalent confidence level for IFRS 17 reporting.

(ii) (3 points) Calculate the minimum risk adjustment for non-financial risk required to get a confidence level corresponding to the 75th percentile given the data above. Show all work.

### Explanation

(i) LICAT results can be used to quantify an equivalent confidence level for IFRS 17 reporting using the following steps:

a. Assume that the probability distribution for the probability-weighted cash-flows follow the normal distribution.

b. Treat the best estimate (BE) liability as the mean of the normal distribution

c. LICAT + BE liability can be used as the second point of the distribution, representing the 85th percentile. For insurance risks, level and trend risk could reasonably be assumed to represent a lifetime 85th percentile shock.

d. Calculate the Confidence Level z, by using the formula

z=(x-mean)/standarddeviation, where x = LICAT + BELiability

(ii) Mean = Mean of PV of probability weighted Cash-flows = 40,000

Level + Trend = 10,000 + 8,000 = 18,000

Adjust For Diversification = 18,000\*(1-20%)=14,400

Then X = 14,400+40,000=54,400

Since LICAT is calibrated to the 85th percentile:

1.036433=(54,400-40,000)/StandardDeviation

Rearranging, we get:

StandardDeviation=14,400/1.036433=13,894

Now that we have the standard deviation we can solve for the Risk Adjustment equal to the 75th percentile by multiplying the standard deviation by the Standard Normal Value for 75%:

13,894\*0.67449=9,371

The Risk adjustment reflecting the 75th percentile is 9,371.

### Examiner Report

Candidates generally struggled with describing an approach for using LICAT results to quantify an equivalent confidence level for IFRS 17 reporting. The calculation of minimum risk adjustment was generally done either very well or not at all well. A common error was to include the Volatility and Catastrophe risks even though they are one-year risks so should be excluded.
