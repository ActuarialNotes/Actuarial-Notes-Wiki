---
id: "cas6i-sample-46"
exam: "Exam 6C"
topic: "Risk Adjustment for Non-Financial Risk"
learning_objective: "Canadian Financial Reporting, Solvency, and Professional Responsibility"
difficulty: hard
type: multi-part
wiki_link:
  - Concepts/Risk+Adjustment+for+Non-Financial+Risk
  - Concepts/Cost+of+Capital
  - Concepts/MCT
  - Concepts/Earthquake+Reserves
  - Concepts/Reinsurance+Contracts+Held
points: 3.75
verification:
  status: unverified
  confidence: null
  last_checked: null
  last_checked_by: null
  content_hash: sha256:99e6e9ad62f5e278065a6c2051ce1b153012e2e1b5c8a333a55b26afdd9580e0
  sources: []
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-6c/cas6i-sample-46.md
---

The following information is available for a federally regulated property and casualty insurance company as at December 31, 2023.

All amounts are in thousands of dollars (\$000s).

Capital required

| Underwriting risk | 45,000 |
|---|---|
| Reserve risk (excluding earthquake exposure) | 80,000 |
| Market risk | 25,000 |
| Operational risk | 32,000 |

Assume that there is no diversification credit.

| Year | 2023 | 2024 | 2025 | 2026 |
|---|---|---|---|---|
| Remaining future cash flows | 100% | 50% | 25% | 0% |

Assumed that future cash flows are paid at the end of the year.

| Maturity (years) | 1.0 | 2.0 | 3.0 | 4.0 |
|---|---|---|---|---|
| Selected discount curve | 5.00% | 4.90% | 4.80% | 4.65% |

- The company's after-tax target return on equity is 12.5%.
- The tax rate is 26%.
- The expected investment income on equity is 2% (on a pre tax basis).
- The company's operating target corresponds to a 200% Minimum Capital Test (MCT) ratio and this is used as the capital basis to calculate the risk adjustment.
- The cost of capital rate is calculated as the target return on equity less the rate that could be earned on surplus.

Earthquake exposure information

| Earthquake premium reserve | 3,750 |
|---|---|
| East Canada probable maximum loss (PML) 500 | 50,000 |
| West Canada PML 500 | 35,000 |
| Financial resources | 40,000 |

## Part a (0.5 points)

Briefly describe one advantage and one disadvantage of the cost of capital method.

### Explanation

CIA IFRS 17 Risk Adjustment for Non-Financial Risk for Property and Casualty Insurance Contracts page 24

0.25 for one advantage, and 0.25 for one disadvantage

Advantage:

1. being conceptually close to the definition of the RA

2. potentially allows allocation of the RA at a more granular level assuming a more granular allocation method for capital amounts

Disadvantage:

may be operationally complex, as the projection of capital requirements and its underwriting projection are an input to the RA calculation

## Part b (2.5 points)

Calculate the risk adjustment (RA) based on the cost of capital method.

### Explanation

OSFI MCT page 44

0.25 for country-wide PML 500

67,990

0.25 for earthquake reserve component

27,990

0.25 for earthquake reserves

39,675

CIA IFRS 17 Risk Adjustment for Non-Financial Risk for Property and Casualty Insurance Contracts page 24

.25 to include only the reserve risk and underwriting risk in the initial capital

164,675

CIA IFRS 17 Risk Adjustment for Non-Financial Risk for Property and Casualty Insurance Contracts - Excel File

Sheet Short_Tail around V60

Cost of Capital rate: 14.9%

| .25 for each line | -1 | -2 | -3 | -4 |
|---|---|---|---|---|
|  | 2023 | 2024 | 2025 | 2026 |
| BoY Capital | 219566 | 109783 | 54892 | 0 |
| Undiscounted CoC | 32698 | 16349 | 8174 | 0 |
| Discount factor | 0.9524 | 0.9088 | 0.8688 | 0.8338 |
| Discounted CoC | 31141 | 14857 | 7102 | 0 |

.25 for the risk adjustment

Risk adjustment: 53100

## Part c (0.75 points)

The company enters in a catastrophe reinsurance treaty with a reinsurer.

Describe how it would impact the company's RA and provide a method to calculate the RA for the reinsurance held.

### Explanation

CIA IFRS 17 Risk Adjustment for Non-Financial Risk for Property and Casualty Insurance Contracts page 16

Excerpt :

The risk adjustment for the reinsurance held can therefore conceptually be thought of as the difference in the risk position of the entity with (i.e., net position) and without (i.e., gross position) the reinsurance held. As a result, the risk adjustment for the reinsurance held could be determined based on the difference between these amounts.

Another possibility to determine the risk adjustment for reinsurance held is to consider the cost of reinsurance as an indicator of the entity's view of the compensation that would be required to keep (i.e., not reinsure) the risk. Under this view, the cost of reinsurance would be an estimate of the risk adjustment for the reinsurance held.

.25 to say the reinsurance will decrease the RA

CIA IFRS 17 Risk Adjustment for Non-Financial Risk for Property and Casualty Insurance Contracts page 16

.5 for one of the following methods

rationale : reinsurance held is the difference in the risk of the entity with or without reinsurance

to calculate : compute the difference between the gross and the net position

rationale : the cost of reinsurance could be seen as the transfer of risk

to calculate : compute the cost of reinsurance and diminish the risk adjustment by this amount

rationale : the reinsurance will be recognized as a financial resources for the earthquake exposure

to calculate : use the new earthquake reserve in the cost of capital method

CIA IFRS 17 Risk Adjustment for Non-Financial Risk for Property and Casualty Insurance Contracts page 27-29

Cost of capital using a required capital assumption selected at a higher percentile to capture the compensation required for upper layers of the treaty. Where the catastrophe modelling is performed seperately within the cost of capital method, assumptions may be selected to reflect higher return periods.

Use a target profit margin method: comparing annual reinsurance premiums to modeled claims by layer, taking into consideration friction costs and admin costs of reinsurers.

Note:

Quantile method may not generate a significant RA for a catastrophe treaty unless it is a working layer. Do not accept this method unless the candidate specify that it is for working layer.

Proportional scaling may not be accepted unless the candidate speicify that the ceded RA can consistently be expressed as a portion of the gross RA.
