---
id: "cas6i-sample-35"
exam: "Exam 6I"
topic: "IFRS 17"
learning_objective: "Financial Reporting"
difficulty: hard
type: multi-part
wiki_link:
  - Concepts/IFRS+17
  - Concepts/Risk+Adjustment+for+Non-Financial+Risk
  - Concepts/Liability+for+Incurred+Claims
  - Concepts/Duration
  - Concepts/Financial+Statement+Presentation
  - Concepts/Financial+Statements
points: 4.75
verification:
  status: verified
  confidence: medium
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:7285ee11352eefc0e3368864314d59d50280a412a269fc7d9a05bdb3af951972
  sources:
    - "CAS, IFRS 17 Sample Questions workbook, December 2024, question 9, https://www.casact.org/sites/default/files/2025-04/SampleQuestions_IFRS17_202412.xlsx (sha256:11063ad6d699aa53186969cd9e50a1e5c270b7a313c368a778c15e722288c934)"
    - "CIA educational note on the risk adjustment, June 2022, p.6, 22-24, 28, https://www.casact.org/sites/default/files/2023-05/6C_CIA_Educational_Note_IFRS_17_Risk_Adjustment_for_NonFinancial_Risk.pdf (sha256:aa87e24eae02972e88e769255682279dab70f020076df1fecc05e1823efd6ac8)"
    - "CIA educational note on discount rates and cash flows, October 17, 2025 edition, p.12-15, https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=628504&fid=628505 (sha256:ba5d55e4e3429fa74681b03719336d5e186a812856f0445a5c4f8438fec5c4dc)"
    - "CIA educational note on duration, August 10, 2023, p.5, https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=38858&fid=17251 (sha256:b8b49f0c35ec5af64b806fe4221ba32bf860035117b4fd36efd984eb36218f5a)"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-6i/cas6i-sample-35.md
---

An entity has recently entered the market and is selling policies for two lines of business (LOBs) :

- Line of business A provides coverage for commercial liability
- Line of business B provides coverage for personal residential policies
- Both lines of business operate in a common catastrophe-prone geographical area

The actuary has been asked by the Board of Directors to prepare the necessary information required for the selection of a risk adjustment for non-financial risk (RA) for the liability for incurred claims (LIC) of accident year 2023.

It has been decided by all relevant stakeholders that the selection of the 75th percentile would satisfy the requirements put forward by the entity's risk appetite statement, regardless of the measure used.

The actuary used appropriately skewed distributions to forecast the range of possible ultimate losses for accident year 2023.

The following simulated results for accident year 2023 are available. All amounts are in thousands of dollars (\$000s) and are undiscounted.

LOB A - Risk Adjustment at Selected Percentile, Undiversified:

|  | Monte-Carlo Simulations |  | Bootstrap Simulations |  |
|---|---|---|---|---|
| Percentile | VaR | CTE | VaR | CTE |
| 50 | -4,100 | 20,400 | -200 | 20,780 |
| 55 | 4,300 | 22,700 | 600 | 36,670 |
| 60 | 8,300 | 24,700 | 1,200 | 41,040 |
| 65 | 12,300 | 27,000 | 2,800 | 73,040 |
| 70 | 16,200 | 28,900 | 3,900 | 76,870 |
| 75 | 19,100 | 31,200 | 5,000 | 103,530 |
| 80 | 22,900 | 33,900 | 6,700 | 118,820 |
| 85 | 26,100 | 37,500 | 9,800 | 140,660 |
| 90 | 32,200 | 40,300 | 13,200 | 170,560 |
| 95 | 39,800 | 45,900 | 17,100 | 219,190 |

LOB B - Risk Adjustment at Selected Percentile, Undiversified:

|  | Monte-Carlo Simulations |  | Bootstrap Simulations |  |
|---|---|---|---|---|
| Percentile | VaR | CTE | VaR | CTE |
| 50 | 2,600 | 11,300 | -800 | 7,800 |
| 55 | 4,500 | 12,300 | 3,200 | 18,200 |
| 60 | 6,600 | 13,300 | 8,700 | 23,800 |
| 65 | 7,400 | 14,100 | 13,600 | 35,400 |
| 70 | 9,400 | 15,000 | 19,000 | 36,800 |
| 75 | 11,600 | 16,100 | 32,500 | 51,700 |
| 80 | 13,100 | 16,700 | 41,500 | 54,900 |
| 85 | 15,700 | 17,400 | 55,200 | 66,700 |
| 90 | 17,300 | 17,900 | 62,400 | 65,500 |
| 95 | 17,900 | 18,200 | 78,800 | 91,500 |

Entity - Risk Adjustment at Selected Percentile, Diversified:

|  | Monte-Carlo Simulations |  | Bootstrap Simulations |  |
|---|---|---|---|---|
| Percentile | VaR | CTE | VaR | CTE |
| 50 | -1,200 | 25,400 | -1,700 | 27,800 |
| 55 | 7,000 | 28,000 | 3,400 | 44,100 |
| 60 | 12,000 | 30,400 | 7,500 | 56,200 |
| 65 | 15,700 | 32,900 | 10,500 | 71,900 |
| 70 | 20,500 | 35,100 | 14,700 | 79,000 |
| 75 | 24,500 | 37,600 | 19,300 | 94,200 |
| 80 | 28,900 | 40,500 | 23,800 | 103,700 |
| 85 | 33,500 | 43,900 | 29,300 | 123,500 |
| 90 | 39,600 | 46,600 | 37,000 | 139,700 |
| 95 | 46,100 | 51,300 | 47,500 | 167,900 |

| Accident year 2023 best estimate of undiscounted future cash flows for LOB A | 350,000 | Accident year 2023 best estimate of undiscounted future cash flows for LOB B | 400,000 | Accident year 2023 best estimate of undiscounted future cash flows for the entity | 750,000 |
|---|---|---|---|---|---|

## Part a (0.5 points)

Define the RA.

### Explanation

CIA Risk Adjustment (IFRS 2) p.6

An entity shall adjust the estimate of the present value of the future cash flows to reflect the compensation that the entity requires for bearing the uncertainty about the amount and timing of the cash flows that arises from non-financial risk

Gave 0.25 marks per keyword, up to 0.5 marks total:

compensation

bearing uncertainty

amount and timing of cashflows

non-financial risk

## Part b (0.75 points)

Select a RA for the entity. Justify your selection based on the appropriateness of the modelling approaches for this entity.

### Explanation

CIA Risk Adjustment (IFRS 2) p.22-24

0.25 for selection of RA and 0.50 point for justification.

Selection: 37,600 Note: Other selections can be appropriate. The candidate should select the 75th percentile.

Arguments for using Monte Carlo:

Excerpt from text p. 22 – Bootstrap: However, it may be a poor approximation for small samples and it relies heavily on the fact that each sampled variable is independent from another.

Given the entity has just entered the business, low volume of data would likely provide poor approximation if bootstrap methodology is used. Monte Carlo simulations are more appropriate.

Given the two lines of business are correlated due to their common geographical exposure to catastrophe, bootstrap would produce poor approximation as it assumes samples variables are independent. Monte-Carlo simulations are more appropriate.

Arguments for using Bootstrap:

May be appropriate if appropriately corrects for data volume in each line of business.

May be appropriate if suitable proxy data was used to derive the historical LDFs that are re-sampled in the bootstrap method.

Arguments for CTE:

Excerpt from text p. 23: CTE: to address skewness, a suitably skewed probability distribution and/or CTE technique may be applied.

Arguments for VAR:

The entity selected the 75th percentile – which would be consistent with the use of a VAR approach.

Other answers may be accepted.

Accepted to give 0.25 justification marks for discussing why the entity-wide RA was selected as opposed to individual RAs.

## Part c (0.75 points)

Allocate the RA selected in part b. above to the two LOBs and discuss the appropriateness of the allocation based on the LOBs characteristics.

### Explanation

CIA Risk Adjustment (IFRS 2) p.42

0.25 for allocated amounts

|  | Undiv CTE 75% | Wgt Alloc | Allocated RA |
|---|---|---|---|
| LOB A | 31,200 | 65.96% | 24,802 |
| LOB B | 16,100 | 34.04% | 12,798 |
| Total | 47,300 | 100.00% | 37,600 |

0.25 for each items

Excerpt from text p.6 - 5 criterias to be considered

IFRS 17.B91 states that the RA would have the following characteristics:

(a) risks with low frequency and high severity will result in higher risk adjustments for non-financial risk than risks with high frequency and low severity;

(b) for similar risks, contracts with a longer duration will result in higher risk adjustments for non-financial risk than contracts with a shorter duration;

LOB A has a lower frequency and higher severity than LOB B. LOB A would have an higher RA. This matches allocated results.

LOB A has a longer duration than LOB B. LOB B would have an higher RA. This matches allocated results.

> [!warning] Errors in this answer
>
> *Found by Actuarial Notes (not yet checked by a person). The answer above is printed as the CAS published it.*
>
> The answer says LOB B would have the higher risk adjustment because LOB A has the longer duration. The longer duration is LOB A's, so the higher risk adjustment is too.

## Part d (1.5 points)

At the end of 2023, the actuary estimates the best estimate of undiscounted future cash flows for LOB B for accident year 2023 to be: 900,000

Additionally, the actuary has derived the following assumptions for LOB B for accident year 2023 :

The cumulative accident year payment pattern and yield curve to be used as at year-end 2023 are as follow:

| Year | 2024 | 2025 | 2026 | 2027 |
|---|---|---|---|---|
| Expected future cash flows | 40% | 65% | 85% | 100% |

Discount curve information

| Maturity (Years) | 0.5 | 1.5 | 2.5 | 3.5 |
|---|---|---|---|---|
| Discount curve | 2.40% | 2.50% | 2.60% | 2.80% |

- Claims payments are assumed to occur in the middle of each year.
- The company keeps the RA margin the same as a percentage of undiscounted future cash flows.

Complete the 2023 statement of financial position for the LIC of LOB B for accident year 2023, assuming there are no other fulfilment cash flows.

Assume there is no accumulated other comprehensive income.

Statement of Financial Position - Liability for Incurred Claims

| Future cash flows | A |
|---|---|
| Effect of discounting | B |
| Risk adjustment | C |
| Total | D |

### Explanation

CIA Risk Adjustment (IFRS 2) p.27 for proportional scaling

CIA Discount Rates exhibit for incremental pattern and present value calculation

CIA Discount Rates exhibit for Statement of Financial Position

0.25 for comprehension of conversion to percentage margin/proportionnal application

0.25 for correct answer

| Convert margin to % | 3.20% |
|---|---|
| RA LOB B 2023 | 28,796 |

0.25 for incremental pattern calculation

| Year | 2024 | 2025 | 2026 | 2027 |
|---|---|---|---|---|
|  | 40% | 65% | 85% | 100% |
| Incremental | 40% | 25% | 20% | 15% |

0.25 for PV FCF

| Timing | 0.5 | 1.5 | 2.5 | 3.5 | Total |
|---|---|---|---|---|---|
| Disc Rate | 2.40% | 2.50% | 2.60% | 2.80% |  |
| Disc Factor | 0.9882 | 0.9636 | 0.9378 | 0.9079 |  |
| FCF | 360,000 | 225,000 | 180,000 | 135,000 | 900,000 |
| PV FCF | 355,756 | 216,819 | 168,812 | 122,563 | 863,950 |
| PV RA | 11,383 | 6,937 | 5,401 | 3,921 | 27,643 |

0.25 for BEL and effect of discounting split

0.25 for discounted RA

| Future cash flows | 900,000 |
|---|---|
| Effect of discounting | -36,050 |
| Risk adjustment | 27,643 |
| Total | 891,593 |

Note: Other answers were accepted for the calculation of the RA as the Ed Note doesn't specify clearly if RA should be applied on a discounted or undiscounted basis.

## Part e (1.25 points)

Assuming all figures provided to be at fair value, calculate the effective duration of the total LIC calculated in part d. above, using a parallel shock to the yield curve of ±: 0.25%

### Explanation

CIA Duration p.4 for effective duration

CIA Discount Rates exhibit for present value calculation

0.25 for correct application of parallel shift to the curve

| Maturity | 0.5 | 1.5 | 2.5 | 3.5 |
|---|---|---|---|---|
| Yield | 2.40% | 2.50% | 2.60% | 2.80% |
| Yield (+) | 2.65% | 2.75% | 2.85% | 3.05% |
| Yield (-) | 2.15% | 2.25% | 2.35% | 2.55% |

0.25 for each of the present value with increase/decrease in curve (total of 0.50 points for this step)

No point for PV calculation based on original curve as can be recycled from d)

| Timing | 0.5 | 1.5 | 2.5 | 3.5 | Total |
|---|---|---|---|---|---|
| FCF Undisc | 360,000 | 225,000 | 180,000 | 135,000 | 900,000 |

|  |  |  |  |  | PV FCF | PV RA | PV LIC |
|---|---|---|---|---|---|---|---|
| PV Base | 355,756 | 216,819 | 168,812 | 122,563 | 863,950 | 27,643 | 891,593 |
| PV(+) | 355,323 | 216,028 | 167,788 | 121,525 | 860,664 | 27,538 | 888,202 |
| PV(-) | 356,191 | 217,614 | 169,845 | 123,612 | 867,262 | 27,749 | 895,011 |

0.25 for effective duration formula

0.25 for effective duration correct calculation

Effective D = (PV(-) - PV(+))/(2\*Shock\*PV)

Effective D: 1.53
