---
id: "ret301-retfrc-2021s-q3"
exam: "Exam RET-301"
originally_exam: "Exam RETFRC"
topic: "Funding Rule"
learning_objective: "Regulations: Plan Funding"
difficulty: hard
type: multi-part
year: 2021
session: Spring
wiki_link:
  - Concepts/Funding+Rule
  - Concepts/Going-Concern+Valuation
points: 13
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:5c21eccc7850b12971df064a2f31b252c09401bab9df32d71b69a12ea9837b2f
  sources:
    - "Exam RET 301 curated past exam questions, pp. 84-86, sha256:a4fd5994940b2841206e1678e4356d7de831812ae138a31a79b1b39ad516bd4a — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-ret-301-questions.pdf"
    - "Exam RET 301 curated past exam solutions, pp. 128-133, sha256:c5007e0bb0f2f3fbc314b39d0453accf352c1de7e3d58d6e89b2a037f0c1b26b — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-ret-301-solutions.pdf"
    - "Exam RET 301 curated past exam workbook, tab FRC-Spring21-Q3, sha256:546d7f4bce6769d087c700752762ced7bb2c00306fc6c0fb83e1839603e8ece3 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-ret-301-excel.xlsx"
  open_findings: 1
  open_critical: 0
  log: .verify/questions/exam-ret-301/ret301-retfrc-2021s-q3.md
---

Your client sponsors a single-employer non-indexed closed defined benefit pension plan registered in Ontario. The plan is not a designated plan as defined under the Income Tax Act.

You are given the following valuation results as at December 31, 2020:

| Going concern assets (including buy-in annuity; excluding present value of special payments previously established in respect of any past service unfunded actuarial liability) | \$ 25,600,000 |
|---|---|
| Going concern liabilities (including buy-in annuity; excluding PfAD) | \$ 30,000,000 |
| Buy-in annuity value included in going concern assets and liabilities | \$ 10,000,000 |
| Going concern annual employer current service cost (excluding PfAD) | \$ 120,000 |
| Annual provision for administrative expenses | \$ 50,000 |
| Going concern discount rate (net of investment expenses; gross of administrative expenses) | 6.00% |
| Provision for adverse deviations ("PfAD") | 16.04% |
| Going concern annual special payments payable in 2021 from prior valuation | \$ 200,000 |
| Duration of going concern liabilities (excluding buy-in annuity) | 16 |
| Duration of total going concern current service cost | 20 |

| Solvency assets (including buy-in annuity before wind-up expenses) | \$ 31,400,000 |
|---|---|
| Solvency liabilities | \$ 38,800,000 |
| Buy-in annuity value included in solvency assets and liabilities | \$ 15,800,000 |
| Solvency annual special payment payable in 2021 from prior valuation | \$ 0 |
| Solvency blended discount rate (for calculation of special payments) | 3.2% |
| Provision for wind-up expenses | \$ 200,000 |

There are no allowable exclusions from the solvency liabilities (e.g. consent benefits).

## Part a (3 points)

Calculate the minimum required and maximum permissible employer contributions in 2021.

### Explanation

Present value of special payments previously established in respect of any past service unfunded actuarial liability on a going concern basis =

= 200,000 x (1 + 6%)^(-0.5) = 194,257

PfAD on going concern liabilities =

= 16.04% x (30,000,000 – 10,000,000) = 16.04% x 20,000,000 = 3,208,000 PfAD is not required to be applied on the buy-in annuity liability.

Going concern excess / (unfunded liability) =

= going concern assets + present value of special payments previously established in respect of any past service unfunded actuarial liability – going concern liabilities – PfAD

= 25,600,000 + 194,257 – 30,000,000 – 3,208,000

= (7,413,743)

Hypothetical wind-up excess / (deficit) =

= solvency assets (excluding present value of special payments; including buy-in annuity before wind-up expenses) – wind-up expenses – solvency liabilities =

= 31,400,000 – 200,000 – 38,800,000

= 31,200,000 – 38,800,000

= (7,600,000)

-There is a going concern unfunded liability: the \$200,000 going concern special payment is payable in 2021. Any new going concern special payments resulting from the \$7,413,743 unfunded liability are deferred by 1 year and payable from 2022.

-As there is a going concern unfunded liability, there is no excess surplus as defined under the Income Tax Act.

- As there is a going concern unfunded liability, there is no actuarial available surplus.

- Any solvency special payments payable, if any, are deferred by 1 year and not payable in 2021.

Minimum required employer contributions for 2021 =

= employer current service cost + PfAD on current service cost + provision for administrative expenses + PfAD on provision for administrative expenses + going concern special payments + solvency special payments

= 120,000 + 120,000 x 16.04% + 50,000 + 50,000 x 16.04% + 200,000 + 0

= 120,000 + 19,248 + 50,000 + 8,020 + 200,000

= 397,268

Maximum permissible employer contributions for 2021 =

= greater of going concern unfunded liability and hypothetical wind-up deficit + employer current service cost (provision for administrative expenses and PfAD) = max (7,413,743; 7,600,000) + 120,000 + 120,000 x 16.04% + 50,000 + 50,000 x 16.04%

= 7,600,000 + 120,000 + 19,248 + 50,000 + 8,020

= 7,797,268

### Examiner Report

Commentary listed underneath question component.

Candidates were required to correctly identify the derivation of the formulas for minimum required and maximum allowable employer contributions. Successful candidates provided sufficient numerical and written descriptions of their work.

## Part b (10 points)

You are given the following:

| Pension fund assets at December 31, 2021 excluding the value of the buy-in annuity | \$ 14,400,000 |
|---|---|
| Benefit payments for portion of liabilities not backed by the buy-in annuity in 2021 | \$ 200,000 |
| Benefit payments for portion of liabilities backed by the buy-in annuity in 2021 | \$ 600,000 |
| 2021 total going concern current service cost | \$ 150,000 |
| Solvency incremental cost excluding buy-in annuity in 2021 | \$ 250,000 |
| There are no liability gains or losses during the period | |
| All assumptions remain the same as at December 31, 2020 | |
| The going concern discount rate is net of passive investment expenses of: | 0.05% |

| | |
|---|---|
| The target asset allocation is the following: | |
| Fixed income assets | 45% |
| Non-fixed income assets | 55% |

**Non-Fixed Income component of the Provision for Adverse Deviations (PfAD):**

| % of Non-Fixed Income Assets | Closed Plans | Open Plans |
|---|---|---|
| 0% | 0% | 0% |
| 20% | 2% | 1% |
| 40% | 4% | 2% |
| 50% | 5% | 3% |
| 60% | 7% | 4% |
| 70% | 11% | 6% |
| 80% | 15% | 8% |
| 100% | 23% | 12% |

- Benchmark Yield of Government of Canada Long-Term Bonds (V39056) at December 31, 2021 is 2.00%
- The formula to determine the benchmark discount rate that is used in the determination of the PfAD is:

0.5%

+

Benchmark Yield of Government of Canada Long-Term Bonds

+

5% × allocation of non-fixed income

+

1.5% × allocation of fixed income

Calculate the minimum required and maximum permissible employer contributions for 2022, rolling forward liabilities and current service costs using extrapolation techniques.

### Explanation

Going concern annual special payments payable from 2022 to 2031 =

= going concern unfunded liability / 10-year amortization factor at 6.0% (with 1- year deferral)

= 7,413,743 / 7.15

= 1,036,887

Solvency assets (including present value of special payments) =

= solvency assets + present value of special payments previously established in respect of any past service unfunded actuarial liability on a solvency basis + going concern annual special payments payable from 2022 to 2031 x 5-year amortization factor at 3.2% (with 1-year deferral)

= 31,400,000 – 200,000 + 200,000 x (1 + 3.2%)^(-0.5) + 1,036,887 x 4.48

= 31,200,000 + 196,875 + 4,645,254

= 36,042,129

Reduced solvency excess / (deficit) =

= solvency assets (including present value of special payments) – 85% x solvency liabilities

= 36,042,129 – 85% x 38,800,000

= 3,062,129

-As there is a reduced solvency excess, there is no solvency special payments payable from the Dec. 31, 2020 valuation.

PfAD calculation:

[1 point] A = 5% since plan is closed

J = Target asset allocation for fixed income assets = 45%

K = Target asset allocation for non-fixed income assets = 55%

B = from table for closed plans = (5% + 7%) / 2 = 6%

D = best estimate discount rate = going concern discount rate + passive investment expenses

= 6.00% + 0.05% = 6.05%

H = CANSIM V39056 = 2.00% (given)

E = 0.5% + H + (1.5% x J) + (5% x K) = 0.5% + 2.00% + (1.5% x 45%) + (5% x

55%) = 5.925%

C = duration x max (0, D – E) = 16 x max (0, 6.05% - 5.925%) = 2.00%

PfAD = A +B + C = 5% + 6% + 2.00% = 13.00%

Rolled forward Dec. 31, 2021 results – Going Concern:

Annuity buy-in value included in going concern assets and liabilities =

= 10,000,000 x (1+6%) – 600,000 x (1+6%)^0.5

= 9,982,262

Going concern liabilities excluding annuity buy-in value and PfAD =

= (30,000,000 – 10,000,000 + 120,000) x (1+6%)^1 – 200,000 x (1+6%)^0.5

= 21,121,287

PfAD on going concern liabilities =

= 13%% x 21,121,287 = 2,745,767

(PfAD is not required to be applied on the buy-in annuity liability.)

Going concern liabilities including PfAD =

= Annuity buy-in value included in going concern liabilities + going concern liabilities excluding annuity buy-in value and PfAD + PfAD on going concern liabilities

= 21,121,287 + 9,982,262 + 2,745,767

= 33,849,316

Present value of special payments previously established in respect of any past service unfunded actuarial liability on a going concern basis =

= 1,036,887 x (1 + 6%)^(-0.5) = 1,007,114

Going concern assets (excluding present value of special payments previously established in respect of any past service unfunded actuarial liability) =

= Pension fund assets at December 31, 2021 excluding the value of the buy-in annuity + Annuity buy-in value included in going concern assets = 14,400,000 + 9,982,262

= 24,382,262

Going concern excess / (unfunded liability) =

= going concern assets + present value of special payments previously established in respect of any past service unfunded actuarial liability – going concern liabilities including PfAD

= 24,382,262 + 1,007,114 – 33,849,316

= (8,459,940)

-There is a going concern unfunded liability: the \$1,036,887 going concern special payment is payable in 2022. Any new going concern special payments resulting from the \$8,459,940 unfunded liability are deferred by 1 year and payable from 2023.

- As there is a going concern unfunded liability, there is no excess surplus as defined under the Income Tax Act.

- As there is a going concern unfunded liability, there is no actuarial available surplus.

Rolled forward Dec. 31, 2021 results – Hypothetical wind-up/solvency:

Annuity buy-in value included in solvency assets and liabilities =

= 15,800,000 x (1+3.2%)^1 – 600,000 x (1+3.2%)^0.5

= 15,696,076

Solvency liabilities excluding annuity buy-in value =

= (38,800,000 – 15,800,000 + 250,000) x (1+3.2%)^1 – 200,000 x (1+3.2%)^0.5

= 23,790,825

Solvency assets (excluding present value of special payments; including buy-in annuity before wind-up expenses) =

= Pension fund assets at December 31, 2021 excluding the value of the buy-in annuity + Annuity buy-in value included in solvency assets

= 14,400,000 + 15,696,076

= 30,096,076

Hypothetical wind-up excess / (deficit) =

= solvency assets (excluding present value of special payments; including buy-in annuity before wind-up expenses) – wind-up expenses – solvency liabilities =

= 30,096,076 – 200,000 – (Annuity buy-in value included in solvency liabilities + Solvency liabilities excluding annuity buy-in value)

= 29,896,076 – (15,696,076 + 23,790,825)

= 29,896,076 – 39,486,901

= (9,590,825)

- Any solvency special payments payable based on the Dec. 31, 2021 results, if any, are deferred by 1 year and not payable in 2022.

Minimum and maximum contributions for 2022:

Minimum required employer contributions for 2022 =

= employer current service cost + PfAD on current service cost + provision for administrative expenses + PfAD on provision for administrative expenses + going concern special payments + solvency special payments

= 150,000 + 150,000 x 13% + 50,000 + 50,000 x 13% + 1,036,887 + 0

= 150,000 + 19,500 + 50,000 + 6,500 + 1,036,887

= 1,262,887

Maximum permissible employer contributions for 2022 =

= greater of going concern unfunded liability and hypothetical wind-up deficit + employer current service cost (provision for administrative expenses and PfAD) = max (9,102,027; 9,590,825) + 150,000 + 150,000 x 13% + 50,000 + 50,000 x 13%

= 9,590,825 + 150,000 + 19,500 + 50,000 + 6,500

= 9,816,825

### Examiner Report

Candidates were required to show sufficient detail to show the numerous steps required to calculate 2022 minimum required and maximum permissible employer contributions. Partial marks were given to candidates that had documented the correct formulas, but made an error in the calculation of one of the question's components.
