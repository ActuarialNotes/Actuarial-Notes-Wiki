---
id: "ret301-retfrc-2024s-q2"
exam: "Exam RET-301"
originally_exam: "Exam RETFRC"
topic: "Going-Concern Valuation"
learning_objective: "Methods"
difficulty: hard
type: multi-part
year: 2024
session: Spring
wiki_link:
  - Concepts/Going-Concern+Valuation
  - Concepts/Solvency+Valuation
  - Concepts/Hypothetical+Wind-Up+Valuation
  - Concepts/Funding+Rule
points: 30
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:14716392c1a37a3767dc3e0321b49a6b91a77412cd7601b7afe7fde4e4a89b3a
  sources:
    - "Exam RET 301 curated past exam questions, pp. 44-47, sha256:a4fd5994940b2841206e1678e4356d7de831812ae138a31a79b1b39ad516bd4a — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-ret-301-questions.pdf"
    - "Exam RET 301 curated past exam solutions, pp. 77-78, sha256:c5007e0bb0f2f3fbc314b39d0453accf352c1de7e3d58d6e89b2a037f0c1b26b — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-ret-301-solutions.pdf"
    - "Exam RET 301 curated past exam workbook, tabs FRC-Spring24-Q2, FRC-Spring24-Q2Ans, Liability Calculation, sha256:546d7f4bce6769d087c700752762ced7bb2c00306fc6c0fb83e1839603e8ece3 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-ret-301-excel.xlsx"
  open_findings: 1
  open_critical: 0
  log: .verify/questions/exam-ret-301/ret301-retfrc-2024s-q2.md
---

Your client sponsors a single employer contributory defined benefit pension plan registered in Ontario.

**Plan provisions:**

| | |
|---|---|
| Retirement benefit: | 2.00% of final 5-year average earnings multiplied by years of service |
| Member contributions: | 8% of earnings |
| Normal retirement age (NRA): | Age 65 |
| Earliest retirement age (ERA): | Age 55 |
| Unreduced retirement age (URA): | Age 55 and 30 years of service |
| Early retirement reduction: | 3% per year from earlier of URA and NRA |
| Termination benefits: | Pension deferred to NRA |
| Normal form of pension: | Life guaranteed for 5 years |
| Pre-retirement cost of living adjustments: | Deferred pensions are increased annually at 100% of CPI |
| Post-retirement cost of living adjustments: | Pensions in payment are increased annually at 100% of CPI |

You are given the following information as at January 1, 2023:

**Asset information:**

Market value of assets: \$1,875,870

**Membership information:**

| Member ID: | A | B | C | D |
|---|---|---|---|---|
| Member Status | Active | Active | Retired | Retired |
| Age (in years): | 49 | 60 | 66 | 70 |
| Earnings for 2018: | 63,000 | 96,000 | n/a | n/a |
| Earnings for 2019: | 65,000 | 97,000 | n/a | n/a |
| Earnings for 2020: | 67,000 | 105,000 | n/a | n/a |
| Earnings for 2021: | 70,000 | 110,000 | n/a | n/a |
| Earnings for 2022: | 75,000 | 120,000 | n/a | n/a |
| Years of service: | 15.0 | 8.0 | n/a | n/a |
| January 1, 2023 annual pension: | n/a | n/a | 42,000 | 36,000 |
| Age at retirement: | n/a | n/a | 60 | 65 |
| Form of pension: | n/a | n/a | Life guaranteed for 5 years | Life guaranteed for 5 years |

**Actuarial assumptions and methods:**

**Going concern assumptions:**

| | | |
|---|---|---|
| Discount rate: | 5.00% per year | |
| Inflation rate: | 2.00% per year | |
| Salary increase: | 4.00% per year | |
| Pre-retirement mortality: | None | |
| Actuarial cost method: | Projected Unit Credit, prorated on service | |
| Retirement age (actives): | Age | Rate per year |
| | URA: | 50% |
| | NRA: | 100% |
| Termination rates (all involuntary): | Age | Rate per year |
| | Under age 50: | 5.0% |
| | 50 and over: | 0.0% |
| Form of benefit elected: | 100% of members elect to receive an immediate or deferred pension from the plan | |
| Assets: | Market value of assets | |
| Explicit expense allowance for administrative expenses: | \$10,000 | |

**Information for calculation of the provision for adverse deviations (PfAD):**

Plan type (Closed): 5.00%

| | |
|---|---|
| PfAD asset mix component: | 4.00% |
| Benchmark discount rate (BDR): | 6.50% |

**Solvency and hypothetical wind-up assumptions:**

| | |
|---|---|
| Solvency basis: | Solvency excludes indexation |
| Form of benefit settlement elected by member | |
| - Active and deferred members: | 100% elect lump sum |
| - Pensioners: | 100% annuity purchase |
| Basis for benefits assumed to be settled through a lump sum | |
| - Discount rate: | 4.1% per year for 10 years; 4.1% per year thereafter |
| - Inflation rate: | 1.9% per year for 10 years; 1.9% per year thereafter |
| Basis for benefits assumed to be settled through the purchase of an annuity | |
| - Discount rate: | 3.8% per year |
| - Inflation rate: | 2.1% per year |
| Plan termination expenses: | \$200,000 |
| Retirement age: | In accordance with Standards of Practice |

**Amortization schedules from previous valuation:**

| | Monthly amortization payment | Number of years remaining |
|---|---|---|
| Going concern | 5,000 | 7 |
| Solvency | 2,500 | 2 |

**Annuity Factors:**

[Provided in the Excel worksheet]

The SOA's workbook for this question is [here](https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-ret-301-excel.xlsx), tab *FRC-Spring24-Q2*.

## Part a (12 points)

Calculate the funded status of the plan on going concern, solvency and hypothetical wind-up bases as at January 1, 2023.

### Explanation

From the SOA's solutions workbook, tabs *FRC-Spring24-Q2Ans* and *Liability Calculation*:

| Going concern | |
|---|---|
| Assets | \$1,875,870 |
| GC liabilities | \$1,706,599 |
| PfAD | \$127,064 |
| Going concern excess (shortfall) | \$42,207 |

| | Wind-up | Solvency |
|---|---|---|
| Market value of assets | \$1,875,870 | \$1,875,870 |
| Wind-up expense | \$200,000 | \$200,000 |
| Assets less expense | \$1,675,870 | \$1,675,870 |
| Liability | \$1,869,272 | \$1,463,426 |
| Funding excess (shortfall) | -\$193,402 | \$212,444 |
| Funded ratio | 89.7% | 114.5% |

**Summary of liabilities**

| Going concern liability | Indexed | Unindexed |
|---|---|---|
| Actives | \$561,560 | \$457,858 |
| Pensioners | \$1,145,039 | \$953,964 |
| Total | \$1,706,599 | \$1,411,822 |
| Normal cost | \$53,346 | \$43,579 |

| | Wind-up liability | Solvency liability |
|---|---|---|
| Actives | \$563,545 | \$401,888 |
| Pensioners | \$1,305,726 | \$1,061,538 |
| Total | \$1,869,272 | \$1,463,426 |

PfAD: 5% (closed plan) + 4% (asset mix) + 0% (discount rate below BDR) = 9% of the unindexed liability = \$127,064

**Member A, going concern**

| Age | Decrement | Projected pension | Discount factor | Probability | Factor, indexed | AL, indexed | Factor, non-indexed | AL, non-indexed |
|---|---|---|---|---|---|---|---|---|
| 49 | Termination | \$20,400 | 1.0000 | 0.0500 | 10.2730 | \$10,478 | 6.1704 | \$6,294 |
| 64 | Retirement | \$37,522 | 0.4810 | 0.4750 | 16.5297 | \$141,711 | 13.4872 | \$115,627 |
| 65 | Retirement | \$39,023 | 0.4581 | 0.4750 | 16.0919 | \$136,643 | 13.2053 | \$112,132 |
| Total | | | | | | \$288,833 | | \$234,053 |

Member A normal cost: \$19,256 indexed, \$15,604 non-indexed.

**Member B, going concern**

Retirement at 65: \$21,631 × 0.7835 × 16.0919 = \$272,728 indexed; with factor 13.2053, \$223,805 non-indexed. Normal cost: \$34,091 indexed, \$27,976 non-indexed.

**Pensioners, going concern and wind-up**

| Member | Pension | GC factor, indexed | GC AL, indexed | GC factor, non-indexed | GC AL, non-indexed | Annuity factor, indexed | Wind-up AL | Annuity factor, non-indexed | Solvency AL |
|---|---|---|---|---|---|---|---|---|---|
| C | \$42,000 | 15.5565 | \$653,374 | 12.8306 | \$538,883 | 17.8772 | \$750,844 | 14.3604 | \$603,138 |
| D | \$36,000 | 13.6574 | \$491,665 | 11.5300 | \$415,081 | 15.4134 | \$554,883 | 12.7333 | \$458,399 |

**Member A (grow-in), wind-up and solvency**

| Age | Reduction factor | Pension | Factor, indexed | Wind-up AL | Factor, non-indexed | Solvency AL |
|---|---|---|---|---|---|---|
| 55 | 73% | \$14,892 | 19.9949 | \$297,763 | 13.8335 | \$206,009 |
| 56 | 76% | \$15,504 | 19.1967 | \$297,625 | 13.1089 | \$203,241 |
| 57 | 79% | \$16,116 | 18.4197 | \$296,851 | 12.4157 | \$200,091 |
| 58 | 82% | \$16,728 | 17.6632 | \$295,470 | 11.7523 | \$196,592 |
| 59 | 85% | \$17,340 | 16.9265 | \$293,506 | 11.1174 | \$192,776 |
| 60 | 88% | \$17,952 | 16.0731 | \$288,544 | 10.4138 | \$186,949 |
| 61 | 91% | \$18,564 | 15.3692 | \$285,314 | 9.8307 | \$182,497 |
| 62 | 94% | \$19,176 | 14.6820 | \$281,542 | 9.2717 | \$177,795 |
| 63 | 97% | \$19,788 | 14.0108 | \$277,246 | 8.7358 | \$172,864 |
| 64 | 100% | \$20,400 | 13.3556 | \$272,455 | 8.2222 | \$167,733 |
| 65 | 100% | \$20,400 | 12.7164 | \$259,414 | 7.7302 | \$157,697 |
| Optimal | | | | \$297,763 | | \$206,009 |
| EURA | | | | \$272,455 | | \$167,733 |
| CV (average) | | | | \$285,109 | | \$186,871 |

**Member B, wind-up and solvency**

| Age | Reduction factor | Pension | Factor, indexed | Wind-up AL | Factor, non-indexed | Solvency AL |
|---|---|---|---|---|---|---|
| 60 | 85% | \$14,362 | 20.0988 | \$288,651 | 15.9974 | \$229,748 |
| 61 | 88% | \$14,868 | 19.2136 | \$285,677 | 15.0974 | \$224,475 |
| 62 | 91% | \$15,375 | 18.3491 | \$282,123 | 14.2345 | \$218,860 |
| 63 | 94% | \$15,882 | 17.5044 | \$278,009 | 13.4070 | \$212,933 |
| 64 | 97% | \$16,389 | 16.6796 | \$273,364 | 12.6139 | \$206,730 |
| 65 | 100% | \$16,896 | 15.8748 | \$268,221 | 11.8541 | \$200,286 |
| Optimal | | | | \$288,651 | | \$229,748 |
| EURA | | | | \$268,221 | | \$200,286 |
| CV (average) | | | | \$278,436 | | \$215,017 |

### Examiner Report

Candidates performed relatively well on this question. One common mistake was the incorrect use of the appropriate annuity factor (wrong age or wrong rate). Some candidates calculated only the non-indexed liabilities.

## Part b (3 points)

Calculate the minimum required and maximum permissible contributions for 2023 based on the January 1, 2023 valuation.

### Explanation

From the SOA's solutions workbook, tab *FRC-Spring24-Q2Ans*:

Minimum required contributions for 2023: \$10,362

Maximum permissible contributions for 2023: \$245,970

| Minimum | |
|---|---|
| Total normal cost | \$53,346 |
| PfAD on non-indexed normal cost | \$3,922 |
| Total normal cost + PfAD | \$57,269 |
| Employee contributions | \$15,600 |
| Employer portion of normal cost | \$41,669 |
| Explicit expense allowance | \$10,000 |
| PfAD on explicit expense allowance | \$900 |
| Total expense allowance | \$10,900 |
| Total employer current service cost contributions | \$52,569 |
| Prior years' special payments | \$0 (not applicable as plan now in surplus position) |
| Min(GC surplus, excess over 105% of solvency) | \$42,207 |
| **Minimum funding requirements** | **\$10,362** |

| Maximum | |
|---|---|
| Employer normal cost | \$52,569 |
| Wind-up deficit | \$193,402 |
| **Total** | **\$245,970** |

### Examiner Report

Candidates did not calculate the minimum funding requirements correctly due to following reasons:

- Including the special payment
- Missing offset of employee contribution
- Applying PFAD on indexed normal cost
- Missing expense
- Missing offset of actuarial available surplus

## Part c (5 points)

You are provided with the following asset and demographic experience for the period from January 1, 2023 to December 31, 2023:

**2023 asset reconciliation (\$):**

| | |
|---|---|
| January 1, 2023 market value of assets: | 1,875,870 |
| Employer contributions: | 240,000 |
| Member contributions: | 12,300 |
| Pension paid: | (78,000) |
| Administration fees: | (25,000) |
| Investment income: | (600,000) |
| December 31, 2023 market value of assets: | 1,425,170 |

**Demographic experience in 2023:**

- Member A received a salary increase of 5.00%
- Member B received a salary increase of 4.00%
- Member D died on December 15, 2023
- Cost of living adjustment for pensions in pay of 7% effective January 1, 2024

The going concern assumptions for the January 1, 2024 valuation remain unchanged from the prior valuation.

Calculate the funded status on a going concern basis as at January 1, 2024.

### Explanation

From the SOA's solutions workbook, tabs *FRC-Spring24-Q2Ans* and *Liability Calculation*:

| Going concern at January 1, 2024 | |
|---|---|
| Assets | \$1,425,170 |
| GC liabilities | \$1,331,801 |
| PfAD | \$98,835 |
| Funding excess (shortfall) | -\$5,466 |

**Working**

| Going concern liability | Indexed | Unindexed |
|---|---|---|
| Actives | \$653,480 | \$535,467 |
| Pensioners | \$678,321 | \$562,701 |
| Total | \$1,331,801 | \$1,098,169 |
| Normal cost | \$56,503 | \$44,919 |

PfAD = 9% of the unindexed liability = \$98,835

**Going concern liabilities by member**

| Member | AL, indexed | AL, non-indexed |
|---|---|---|
| A | \$331,321 | \$271,098 |
| B | \$322,159 | \$264,370 |
| C (pension \$44,940) | \$678,321 | \$562,701 |
| D | \$0 | \$0 |

Member died and has no guarantee period left.

### Examiner Report

Candidates performed relatively well on this question. One common mistake was the incorrect use of the appropriate annuity factor (wrong age or wrong rate). Some candidates calculated only the non-indexed liabilities.

## Part d (8 points)

Calculate the actuarial gains and losses by source for the period between January 1, 2023 and December 31, 2023.

### Explanation

From the SOA's solutions workbook, tab *FRC-Spring24-Q2Ans*:

| Actuarial gains and losses | |
|---|---|
| Funding excess (shortfall) at January 1, 2023 | \$42,207 |
| Interest on the excess/deficit | \$2,111 |
| Special payments to fund the deficit with interest | \$0 |
| Expected funding excess (shortfall) at January 1, 2024 after PfAD | \$44,318 |
| **Experience gains (losses)** | |
| Investment return | -\$697,481 |
| Salary | -\$3,155 |
| Indexation | -\$31,697 |
| Mortality | \$475,741 |
| Termination | -\$4,672 |
| Expense experience | -\$15,370 |
| PfAD | \$39,523 |
| Contributions | \$187,327 |
| Total experience gains (losses) | -\$49,784 |
| **Funding excess (shortfall) at January 1, 2024** | -\$5,466 |

**Working**

| PfAD | |
|---|---|
| PfAD at the beginning of the year | \$127,064 |
| Interest on PfAD | \$6,353 |
| Expected PfAD | \$133,417 |
| Actual PfAD | \$98,835 |
| Difference | \$34,582 |
| PfAD contributions with interest | \$4,941 |
| **Gain from PfAD** | \$39,523 |

| Expenses | |
|---|---|
| Expense allowance contributions with interest | \$10,247 |
| Actual expense with interest | -\$25,617 |
| Gain (loss) on expenses | -\$15,370 |

### Examiner Report

Candidates performed relatively well on this question. Most candidates received points for the demographic and expense gains/losses however the gain/loss due to PFAD was incorrect in most cases.

## Part e (2 points)

The plan remains in a solvency surplus at January 1, 2024 and your client decides to file the January 1, 2024 valuation.

Explain why your client may have decided to file the January 1, 2024 valuation.

### Explanation

From the SOA's solutions workbook, tab *FRC-Spring24-Q2Ans*:

- Must determine whether company is required to file:
  - Regulator allows tri-annual filing so can choose not to file assuming that one valuation has been filed in the past three years.
- Filing will increase contribution requirements therefore must consider employer's ability to absorb a contribution increase:
  - Impact on operating cash flow
  - Size of pension plan with respect to company
  - Opportunity cost
  - Consider funding policy

### Examiner Report

This question was poorly answered as candidates limited their comments to the financial situation of the plan (which they got points for) but did not consider other factors.
