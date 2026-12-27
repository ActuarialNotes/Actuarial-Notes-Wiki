---
id: "cia-acia-capstone-2025s-q5"
exam: "Exam ACIA-CAPSTONE"
topic: "Multiple Decrement Model"
learning_objective: "A4. Actuarial mathematics"
difficulty: hard
type: multi-part
year: 2025
session: Spring
wiki_link:
  - Concepts/Multiple+Decrement+Model
  - Concepts/Pension+Plan
  - Concepts/Actuarial+Accrued+Liability
  - Concepts/Service+Table
  - Concepts/Actuarial+Assumptions
points: 25
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-25
  last_checked_by: agent:validate-chk-6u-us2
  content_hash: sha256:3cb559c084036c3888efb23928cc7f2a21cea5d454aaa6ba52f31f8313864791
  sources:
    - "CIA, ACIA Capstone Exam, May 2025, specialized long-term part, sha256:b31d0da6d7f5d0ec29e715dd148b1ff011fc67d9c0ff8d124b013f6cd6dacab6 — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=623666&fid=623663"
    - "CIA, ACIA Capstone Exam, May 2025, sample solutions (zip of a PDF and three workbooks), sha256:6e3770d92ce6103278044e4f75a8f2d1479bfd80bcfe539140f2290b41f81c4a — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=638620&fid=638622"
    - "CIA, sample solutions workbook, sha256:2f1899b79a6994eabca6db6d1636b706f9ffac8ad119f55a0f50194d81150086 — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=638620&fid=638622#member=Specialized%20Long-term%20Sample%20Solutions.xlsx"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-acia-capstone/cia-acia-capstone-2025s-q5.md
---

*Specialized Long-term Question 1*

You work for an actuarial consulting firm. One of your clients, ShortCutz Inc., operates in the (fictional) country of Landovia. ShortCutz Inc. offers a defined benefit pension plan to its employees.

The plan provisions are as follows:

- Retirement benefit: Monthly pension starting any time between age 60 and 65, in the amount of \$150 times the years of service. There is no reduction for early retirement before age 65.
- Withdrawal benefit: A lump-sum payment made at the date of withdrawal, equal to the actuarial present value of the accrued monthly pension deferred to age 65. The lump sum is calculated using a 3% interest rate as prescribed by pension legislation in Landovia.
- Pre-retirement death benefit: A lump-sum payment made at the date of death, equal to the actuarial present value of the accrued monthly pension deferred to age 65, also calculated using a 3% interest rate.

An Excel spreadsheet calculating the accrued liability under the unit credit method is provided, containing the following worksheets:

- LTQ1 Setup: Provides plan member data, the interest rate assumptions and independent decrement rates for deaths, withdrawals and retirements.
- LTQ1 Service table: Contains the service table for a single-decrement model with retirements only. Retirements are assumed to occur at exact ages 60 and 65, and midyear through ages between 60 and 65. Pre-retirement deaths and withdrawals are not taken into account.
- LTQ1 Valuation: Contains calculation of the actuarial liability for each member using the single-decrement service table (i.e., taking into account only the retirement decrement before age 65 and ignoring pre-retirement deaths and withdrawals).
- LTQ1 Annuity factors: Contains relevant annuity factors (payable monthly) based on both the valuation interest rate (5.25%) and the interest rate used to calculate lump-sum payments on death and withdrawal (3%).
- LTQ1 Summary: Shows the total liability for the plan.

Whole life annuity factors, at 5.25%

Payable monthly, in advance

| Age | Factor |
|---|---|
| 60 | 13.4563 |
| 60.5 | 13.3400 |
| 61.5 | 13.0999 |
| 62.5 | 12.8504 |
| 63.5 | 12.5912 |
| 64.5 | 12.3219 |
| 65 | 12.1829 |

Whole life annuity factors, at 3%, for calculating lump sum withdrawal and death benefits

Payable monthly, in advance

| Age | Factor |
|---|---|
| 65 | 15.0173 |

| Without pre-retirement withdrawal or death |  |  |  |
|---|---|---|---|
| Age (x) | qx*(r) | lx | dx (r) |
| 45.5 | 0% | 100,000 | 0 |
| 46.5 | 0% | 100,000 | 0 |
| 47.5 | 0% | 100,000 | 0 |
| 48.5 | 0% | 100,000 | 0 |
| 49.5 | 0% | 100,000 | 0 |
| 50.5 | 0% | 100,000 | 0 |
| 51.5 | 0% | 100,000 | 0 |
| 52.5 | 0% | 100,000 | 0 |
| 53.5 | 0% | 100,000 | 0 |
| 54.5 | 0% | 100,000 | 0 |
| 55.5 | 0% | 100,000 | 0 |
| 56.5 | 0% | 100,000 | 0 |
| 57.5 | 0% | 100,000 | 0 |
| 58.5 | 0% | 100,000 | 0 |
| 59.5 | 0% | 100,000 | 0 |
| 60 | 50% | 100,000 | 50,000 |
| 60.5 | 10% | 50,000 | 5,000 |
| 61.5 | 10% | 45,000 | 4,500 |
| 62.5 | 10% | 40,500 | 4,050 |
| 63.5 | 10% | 36,450 | 3,645 |
| 64.5 | 10% | 32,805 | 3,281 |
| 65 | 100% | 29,525 | 29,525 |

| Plan provisions |  |  |
|---|---|---|
| Pension accrual rate | 150.00 | per month, for each year of service |
| Unreduced retirement age | 60 |  |
| Form of pension at retirement | Single life |  |

| Membership at valuation date |  |  |
|---|---|---|
| ID # | Age | Service |
| 1 | 45 | 10 |
| 2 | 50 | 22 |

| Assumptions |  |
|---|---|
| Valuation interest rate | 5.25% |
| Prescribed interest rate used for calculating lump sum withdrawal and death benefit | 3.00% |

| Independent decrement rates |  |  |  |
|---|---|---|---|
| Age | Death | Withdrawal | Retirement |
| 45.5 | 0.190% | 2% | 0% |
| 46.5 | 0.205% | 2% | 0% |
| 47.5 | 0.219% | 2% | 0% |
| 48.5 | 0.234% | 2% | 0% |
| 49.5 | 0.250% | 2% | 0% |
| 50.5 | 0.266% | 2% | 0% |
| 51.5 | 0.285% | 2% | 0% |
| 52.5 | 0.307% | 2% | 0% |
| 53.5 | 0.333% | 2% | 0% |
| 54.5 | 0.365% | 2% | 0% |
| 55.5 | 0.403% | 0% | 0% |
| 56.5 | 0.448% | 0% | 0% |
| 57.5 | 0.495% | 0% | 0% |
| 58.5 | 0.542% | 0% | 0% |
| 59.5 | 0.587% | 0% | 0% |
| 60 | n/a | n/a | 50% |
| 60.5 | 0.628% | 0% | 10% |
| 61.5 | 0.666% | 0% | 10% |
| 62.5 | 0.720% | 0% | 10% |
| 63.5 | 0.743% | 0% | 10% |
| 64.5 | 0.790% | 0% | 10% |
| 65 | n/a | n/a | 100% |

| Member #1 (see other member below) |  |
|---|---|
| Age at valuation date | 45 |
| Credited service | 10 |
| Actuarial liability | 99,189 |

|  |  | Retirement benefit |  | EPV | 99,189 | Withdrawal benefit | EPV | 0 | Death benefit | EPV | 0 |
|---|---|---|---|---|---|---|---|---|---|---|---|
| Age at decrement | Accrued monthly pension | Assumed probability of retirement | Annuity factor (monthly payments, in advance) | Discount to valuation date | PV of retirement benefit |  |  |  |  |  |  |
| 45.5 | 1,500 | 0.00000 | 0.0000 | 0.9747 | 0.00 |  |  |  |  |  |  |
| 46.5 | 1,500 | 0.00000 | 0.0000 | 0.9261 | 0.00 |  |  |  |  |  |  |
| 47.5 | 1,500 | 0.00000 | 0.0000 | 0.8799 | 0.00 |  |  |  |  |  |  |
| 48.5 | 1,500 | 0.00000 | 0.0000 | 0.8360 | 0.00 |  |  |  |  |  |  |
| 49.5 | 1,500 | 0.00000 | 0.0000 | 0.7943 | 0.00 |  |  |  |  |  |  |
| 50.5 | 1,500 | 0.00000 | 0.0000 | 0.7547 | 0.00 |  |  |  |  |  |  |
| 51.5 | 1,500 | 0.00000 | 0.0000 | 0.7171 | 0.00 |  |  |  |  |  |  |
| 52.5 | 1,500 | 0.00000 | 0.0000 | 0.6813 | 0.00 |  |  |  |  |  |  |
| 53.5 | 1,500 | 0.00000 | 0.0000 | 0.6473 | 0.00 |  |  |  |  |  |  |
| 54.5 | 1,500 | 0.00000 | 0.0000 | 0.6150 | 0.00 |  |  |  |  |  |  |
| 55.5 | 1,500 | 0.00000 | 0.0000 | 0.5843 | 0.00 |  |  |  |  |  |  |
| 56.5 | 1,500 | 0.00000 | 0.0000 | 0.5552 | 0.00 |  |  |  |  |  |  |
| 57.5 | 1,500 | 0.00000 | 0.0000 | 0.5275 | 0.00 |  |  |  |  |  |  |
| 58.5 | 1,500 | 0.00000 | 0.0000 | 0.5012 | 0.00 |  |  |  |  |  |  |
| 59.5 | 1,500 | 0.00000 | 0.0000 | 0.4762 | 0.00 |  |  |  |  |  |  |
| 60 | 1,500 | 50% | 13.4563 | 0.4642 | 112,425.81 |  |  |  |  |  |  |
| 60.5 | 1,500 | 5% | 13.3400 | 0.4524 | 108,639.06 |  |  |  |  |  |  |
| 61.5 | 1,500 | 5% | 13.0999 | 0.4299 | 101,361.90 |  |  |  |  |  |  |
| 62.5 | 1,500 | 4% | 12.8504 | 0.4084 | 94,472.12 |  |  |  |  |  |  |
| 63.5 | 1,500 | 4% | 12.5912 | 0.3881 | 87,948.69 |  |  |  |  |  |  |
| 64.5 | 1,500 | 3% | 12.3219 | 0.3687 | 81,775.03 |  |  |  |  |  |  |
| 65 | 1,500 | 30% | 12.1829 | 0.3594 | 78,809.79 |  |  |  |  |  |  |

| Member #2 |  |
|---|---|
| Age at valuation date | 50 |
| Credited service | 22 |
| Actuarial liability | 281,836 |

|  |  | Retirement benefit |  | EPV | 281,836 | Withdrawal benefit | EPV | 0 | Death benefit | EPV | 0 |
|---|---|---|---|---|---|---|---|---|---|---|---|
| Age | Accrued monthly pension | Assumed probability of retirement | Annuity factor (monthly payments, in advance) | Discount to valuation date | PV of retirement benefit |  |  |  |  |  |  |
| 50.5 | 3,300 | 0.00000 | 0.0000 | 0.9747 | 0.00 |  |  |  |  |  |  |
| 51.5 | 3,300 | 0.00000 | 0.0000 | 0.9261 | 0.00 |  |  |  |  |  |  |
| 52.5 | 3,300 | 0.00000 | 0.0000 | 0.8799 | 0.00 |  |  |  |  |  |  |
| 53.5 | 3,300 | 0.00000 | 0.0000 | 0.8360 | 0.00 |  |  |  |  |  |  |
| 54.5 | 3,300 | 0.00000 | 0.0000 | 0.7943 | 0.00 |  |  |  |  |  |  |
| 55.5 | 3,300 | 0.00000 | 0.0000 | 0.7547 | 0.00 |  |  |  |  |  |  |
| 56.5 | 3,300 | 0.00000 | 0.0000 | 0.7171 | 0.00 |  |  |  |  |  |  |
| 57.5 | 3,300 | 0.00000 | 0.0000 | 0.6813 | 0.00 |  |  |  |  |  |  |
| 58.5 | 3,300 | 0.00000 | 0.0000 | 0.6473 | 0.00 |  |  |  |  |  |  |
| 59.5 | 3,300 | 0.00000 | 0.0000 | 0.6150 | 0.00 |  |  |  |  |  |  |
| 60 | 3,300 | 50% | 13.4563 | 0.5995 | 319,447.31 |  |  |  |  |  |  |
| 60.5 | 3,300 | 5% | 13.3400 | 0.5843 | 308,687.60 |  |  |  |  |  |  |
| 61.5 | 3,300 | 5% | 13.0999 | 0.5552 | 288,010.25 |  |  |  |  |  |  |
| 62.5 | 3,300 | 4% | 12.8504 | 0.5275 | 268,433.59 |  |  |  |  |  |  |
| 63.5 | 3,300 | 4% | 12.5912 | 0.5012 | 249,897.87 |  |  |  |  |  |  |
| 64.5 | 3,300 | 3% | 12.3219 | 0.4762 | 232,356.01 |  |  |  |  |  |  |
| 65 | 3,300 | 30% | 12.1829 | 0.4642 | 223,930.57 |  |  |  |  |  |  |

## Part a (5 points)

Complete a new service table in worksheet "LTQ1 Service table 2" that includes deaths and withdrawals before age 60, in addition to retirements. Assume deaths and withdrawals occur midyear. Assume uniform distribution of decrements (UDD) in the multiple decrement table.

### Explanation

No solutions deemed sufficient were available.

*Solution by Actuarial Notes (not yet checked by a person). The CIA published no answer to this part. Its figures are computed from the question's own data, not typed.*

The setup gives independent rates, $q_x'^{(j)}$, which are for each decrement acting alone. A service table needs the probabilities when the decrements act together, $q_x^{(j)}$.

1. The probability of leaving for any reason during the year:

$$q_x^{(\tau)} = 1 - (1 - q_x'^{(d)})(1 - q_x'^{(w)})(1 - q_x'^{(r)})$$

2. With uniform distribution of decrements in the multiple-decrement table, each cause's share of it:

$$q_x^{(j)} = q_x^{(\tau)} \times \frac{\ln(1 - q_x'^{(j)})}{\ln(1 - q_x^{(\tau)})}$$

3. The exits are $d_x^{(j)} = l_x \, q_x^{(j)}$, and those who stay carry on to the next row.

**First row.** $1 - q_x^{(\tau)}$ = (1 - 0.190%)(1 - 2%) = 0.978138, so $q_x^{(\tau)}$ = 2.1862%. Of this, 0.1881% is death and 1.9981% is withdrawal.

At exact ages 60 and 65 nobody dies or withdraws, so the retirement rate is used as given.

| Age (x) | $q_x^{(d)}$ | $q_x^{(w)}$ | $q_x^{(r)}$ | $l_x$ | $d_x^{(d)}$ | $d_x^{(w)}$ | $d_x^{(r)}$ |
|---|---|---|---|---|---|---|---|
| 45.5 | 0.188% | 1.998% | 0.000% | 100,000 | 188 | 1,998 | 0 |
| 46.5 | 0.203% | 1.998% | 0.000% | 97,814 | 199 | 1,954 | 0 |
| 47.5 | 0.217% | 1.998% | 0.000% | 95,661 | 207 | 1,911 | 0 |
| 48.5 | 0.232% | 1.998% | 0.000% | 93,542 | 217 | 1,869 | 0 |
| 49.5 | 0.247% | 1.998% | 0.000% | 91,457 | 226 | 1,827 | 0 |
| 50.5 | 0.263% | 1.997% | 0.000% | 89,404 | 235 | 1,786 | 0 |
| 51.5 | 0.282% | 1.997% | 0.000% | 87,383 | 247 | 1,745 | 0 |
| 52.5 | 0.304% | 1.997% | 0.000% | 85,391 | 260 | 1,705 | 0 |
| 53.5 | 0.330% | 1.997% | 0.000% | 83,426 | 275 | 1,666 | 0 |
| 54.5 | 0.361% | 1.996% | 0.000% | 81,486 | 294 | 1,627 | 0 |
| 55.5 | 0.403% | 0.000% | 0.000% | 79,564 | 321 | 0 | 0 |
| 56.5 | 0.448% | 0.000% | 0.000% | 79,244 | 355 | 0 | 0 |
| 57.5 | 0.495% | 0.000% | 0.000% | 78,889 | 390 | 0 | 0 |
| 58.5 | 0.542% | 0.000% | 0.000% | 78,498 | 425 | 0 | 0 |
| 59.5 | 0.587% | 0.000% | 0.000% | 78,073 | 458 | 0 | 0 |
| 60 | 0.000% | 0.000% | 50.000% | 77,614 | 0 | 0 | 38,807 |
| 60.5 | 0.596% | 0.000% | 9.969% | 38,807 | 231 | 0 | 3,869 |
| 61.5 | 0.632% | 0.000% | 9.967% | 34,707 | 219 | 0 | 3,459 |
| 62.5 | 0.683% | 0.000% | 9.965% | 31,028 | 212 | 0 | 3,092 |
| 63.5 | 0.705% | 0.000% | 9.963% | 27,725 | 196 | 0 | 2,762 |
| 64.5 | 0.750% | 0.000% | 9.961% | 24,767 | 186 | 0 | 2,467 |
| 65 | 0.000% | 0.000% | 100.000% | 22,114 | 0 | 0 | 22,114 |

The setup also gives death rates after age 60, and this table uses them. If the question's words "deaths and withdrawals before age 60" are read strictly, the rows after 60 have retirements only, at the rates given.

## Part b (9 points)

Modify the liability calculations in the worksheet "LTQ1 Valuation 2" to take your new service table into account, and determine the resulting change in the accrued liability in the "LTQ1 Summary" worksheet.

### Explanation

*Answers are provided as submitted by participants, unedited and in their original language. Some answers may contain inaccurate calculations or content.* (CIA, sample solutions)

Valuation assuming non-zero pre-retirement withdrawal and death

| Member #1 (see other member below) |  |
|---|---|
| Age at valuation date | 45 |
| Credited service | 10 |
| Actuarial liability | 107040 |

|  |  | Retirement benefit |  | EPV | 76057 |
|---|---|---|---|---|---|
| Age at decrement | Accrued monthly pension | Assumed probability of retirement | Annuity factor (monthly payments, in advance) | Discount to valuation date | PV of retirement benefit |
| 45.5 | 1,500 | 0.00% |  | 0.9747 | 0.00 |
| 46.5 | 1,500 | 0.00% |  | 0.9261 | 0.00 |
| 47.5 | 1,500 | 0.00% |  | 0.8799 | 0.00 |
| 48.5 | 1,500 | 0.00% |  | 0.8360 | 0.00 |
| 49.5 | 1,500 | 0.00% |  | 0.7943 | 0.00 |
| 50.5 | 1,500 | 0.00% |  | 0.7547 | 0.00 |
| 51.5 | 1,500 | 0.00% |  | 0.7171 | 0.00 |
| 52.5 | 1,500 | 0.00% |  | 0.6813 | 0.00 |
| 53.5 | 1,500 | 0.00% |  | 0.6473 | 0.00 |
| 54.5 | 1,500 | 0.00% |  | 0.6150 | 0.00 |
| 55.5 | 1,500 | 0.00% |  | 0.5843 | 0.00 |
| 56.5 | 1,500 | 0.00% |  | 0.5552 | 0.00 |
| 57.5 | 1,500 | 0.00% |  | 0.5275 | 0.00 |
| 58.5 | 1,500 | 0.00% |  | 0.5012 | 0.00 |
| 59.5 | 1,500 | 0.00% |  | 0.4762 | 0.00 |
| 60 | 1,500 | 38.79% | 13.4563 | 0.4642 | 112,425.81 |
| 60.5 | 1,500 | 3.88% | 13.3400 | 0.4524 | 108,639.06 |
| 61.5 | 1,500 | 3.47% | 13.0999 | 0.4299 | 101,361.90 |
| 62.5 | 1,500 | 3.10% | 12.8504 | 0.4084 | 94,472.12 |
| 63.5 | 1,500 | 2.76% | 12.5912 | 0.3881 | 87,948.69 |
| 64.5 | 1,500 | 2.47% | 12.3219 | 0.3687 | 81,775.03 |
| 65 | 1,500 | 22.01% | 12.1829 | 0.3594 | 78,809.79 |

| Withdrawal benefit |  |  |  | EPV | 24471 |
|---|---|---|---|---|---|
| Assumed probability of withdrawal |  | Discount to decrement date | Lump sum withdrawal benefit at decrement date | Additional discount to valuation date | PV of withdrawal benefit |
| 2.00% |  | 0.5619 | 151,893.1508 | 0.9747 | 148,056.38 |
| 1.96% |  | 0.5788 | 156,449.9453 | 0.9261 | 144,891.28 |
| 1.91% |  | 0.5961 | 161,143.4437 | 0.8799 | 141,793.84 |
| 1.87% |  | 0.6140 | 165,977.7470 | 0.8360 | 138,762.62 |
| 1.83% |  | 0.6324 | 170,957.0794 | 0.7943 | 135,796.20 |
| 1.79% |  | 0.6514 | 176,085.7918 | 0.7547 | 132,893.19 |
| 1.75% |  | 0.6710 | 181,368.3656 | 0.7171 | 130,052.25 |
| 1.71% |  | 0.6911 | 186,809.4165 | 0.6813 | 127,272.03 |
| 1.67% |  | 0.7118 | 192,413.6990 | 0.6473 | 124,551.25 |
| 1.63% |  | 0.7332 | 198,186.1100 | 0.6150 | 121,888.64 |
| 0.00% |  | 0.7552 | 204,131.6933 | 0.5843 | 119,282.94 |
| 0.00% |  | 0.7778 | 210,255.6441 | 0.5552 | 116,732.95 |
| 0.00% |  | 0.8012 | 216,563.3134 | 0.5275 | 114,237.47 |
| 0.00% |  | 0.8252 | 223,060.2128 | 0.5012 | 111,795.34 |
| 0.00% |  | 0.8500 | 229,752.0192 | 0.4762 | 109,405.42 |
| 0.00% |  | 0.8626 | 233,172.8330 | 0.4642 | 108,229.68 |
| 0.00% |  | 0.8755 | 236,644.5798 | 0.4524 | 107,066.58 |
| 0.00% |  | 0.9017 | 243,743.9172 | 0.4299 | 104,777.75 |
| 0.00% |  | 0.9288 | 251,056.2347 | 0.4084 | 102,537.84 |
| 0.00% |  | 0.9566 | 258,587.9217 | 0.3881 | 100,345.82 |
| 0.00% |  | 0.9853 | 266,345.5594 | 0.3687 | 98,200.66 |
| 0.00% | 15.0173 | 1.0000 | 270,311.2201 | 0.3594 | 97,145.34 |

| Death benefit |  |  |  | EPV | 6512 |
|---|---|---|---|---|---|
| Assumed probability of death |  | Discount to decrement date | Lump sum death benefit at decrement date | Additional discount to valuation date | PV of death benefit |
| 0.19% |  | 0.5619 | 151,893.1508 | 0.9747 | 148,056.38 |
| 0.20% |  | 0.5788 | 156,449.9453 | 0.9261 | 144,891.28 |
| 0.21% |  | 0.5961 | 161,143.4437 | 0.8799 | 141,793.84 |
| 0.22% |  | 0.6140 | 165,977.7470 | 0.8360 | 138,762.62 |
| 0.23% |  | 0.6324 | 170,957.0794 | 0.7943 | 135,796.20 |
| 0.24% |  | 0.6514 | 176,085.7918 | 0.7547 | 132,893.19 |
| 0.25% |  | 0.6710 | 181,368.3656 | 0.7171 | 130,052.25 |
| 0.26% |  | 0.6911 | 186,809.4165 | 0.6813 | 127,272.03 |
| 0.28% |  | 0.7118 | 192,413.6990 | 0.6473 | 124,551.25 |
| 0.30% |  | 0.7332 | 198,186.1100 | 0.6150 | 121,888.64 |
| 0.32% |  | 0.7552 | 204,131.6933 | 0.5843 | 119,282.94 |
| 0.35% |  | 0.7778 | 210,255.6441 | 0.5552 | 116,732.95 |
| 0.39% |  | 0.8012 | 216,563.3134 | 0.5275 | 114,237.47 |
| 0.43% |  | 0.8252 | 223,060.2128 | 0.5012 | 111,795.34 |
| 0.46% |  | 0.8500 | 229,752.0192 | 0.4762 | 109,405.42 |
| 0.00% |  | 0.8626 | 233,172.8330 | 0.4642 | 108,229.68 |
| 0.24% |  | 0.8755 | 236,644.5798 | 0.4524 | 107,066.58 |
| 0.23% |  | 0.9017 | 243,743.9172 | 0.4299 | 104,777.75 |
| 0.22% |  | 0.9288 | 251,056.2347 | 0.4084 | 102,537.84 |
| 0.21% |  | 0.9566 | 258,587.9217 | 0.3881 | 100,345.82 |
| 0.19% |  | 0.9853 | 266,345.5594 | 0.3687 | 98,200.66 |
| 0.00% | 15.0173 | 1.0000 | 270,311.2201 | 0.3594 | 97,145.34 |

Annuity factor at age 65 (monthly payments, in advance)

Annuity factor at age 65 (monthly payments, in advance)

| Member #2 |  |
|---|---|
| Age at valuation date | 50 |
| Credited service | 22 |
| Actuarial liability | 292362 |

|  |  | Retirement benefit |  | EPV | 241777 |
|---|---|---|---|---|---|
| Age | Accrued monthly pension | Assumed probability of retirement | Annuity factor (monthly payments, in advance) | Discount to valuation date | PV of retirement benefit |
| 50.5 | 3,300 | 0.00% |  | 0.9747 | 0.00 |
| 51.5 | 3,300 | 0.00% |  | 0.9261 | 0.00 |
| 52.5 | 3,300 | 0.00% |  | 0.8799 | 0.00 |
| 53.5 | 3,300 | 0.00% |  | 0.8360 | 0.00 |
| 54.5 | 3,300 | 0.00% |  | 0.7943 | 0.00 |
| 55.5 | 3,300 | 0.00% |  | 0.7547 | 0.00 |
| 56.5 | 3,300 | 0.00% |  | 0.7171 | 0.00 |
| 57.5 | 3,300 | 0.00% |  | 0.6813 | 0.00 |
| 58.5 | 3,300 | 0.00% |  | 0.6473 | 0.00 |
| 59.5 | 3,300 | 0.00% |  | 0.6150 | 0.00 |
| 60 | 3,300 | 43.39% | 13.4563 | 0.5995 | 319,447.31 |
| 60.5 | 3,300 | 4.34% | 13.3400 | 0.5843 | 308,687.60 |
| 61.5 | 3,300 | 3.88% | 13.0999 | 0.5552 | 288,010.25 |
| 62.5 | 3,300 | 3.46% | 12.8504 | 0.5275 | 268,433.59 |
| 63.5 | 3,300 | 3.09% | 12.5912 | 0.5012 | 249,897.87 |
| 64.5 | 3,300 | 2.76% | 12.3219 | 0.4762 | 232,356.01 |
| 65 | 3,300 | 24.63% | 12.1829 | 0.4642 | 223,930.57 |

| Withdrawal benefit |  |  |  | EPV | 34598 |
|---|---|---|---|---|---|
| Assumed probability of withdrawal during the year | Annuity factor (monthly payments, in advance) | Discount to decrement date | Lump sum withdrawal benefit at decrement date | Additional discount to valuation date | PV of withdrawal benefit |
| 2.00% |  | 0.6514 | 387,388.7420 | 0.9747 | 377,603.44 |
| 1.95% |  | 0.6710 | 399,010.4042 | 0.9261 | 369,531.16 |
| 1.91% |  | 0.6911 | 410,980.7163 | 0.8799 | 361,631.44 |
| 1.87% |  | 0.7118 | 423,310.1378 | 0.8360 | 353,900.60 |
| 1.82% |  | 0.7332 | 436,009.4420 | 0.7943 | 346,335.03 |
| 0.00% |  | 0.7552 | 449,089.7252 | 0.7547 | 338,931.20 |
| 0.00% |  | 0.7778 | 462,562.4170 | 0.7171 | 331,685.64 |
| 0.00% |  | 0.8012 | 476,439.2895 | 0.6813 | 324,594.97 |
| 0.00% |  | 0.8252 | 490,732.4682 | 0.6473 | 317,655.88 |
| 0.00% |  | 0.8500 | 505,454.4422 | 0.6150 | 310,865.14 |
| 0.00% |  | 0.8626 | 512,980.2325 | 0.5995 | 307,524.40 |
| 0.00% |  | 0.8755 | 520,618.0755 | 0.5843 | 304,219.57 |
| 0.00% |  | 0.9017 | 536,236.6178 | 0.5552 | 297,716.06 |
| 0.00% |  | 0.9288 | 552,323.7163 | 0.5275 | 291,351.59 |
| 0.00% |  | 0.9566 | 568,893.4278 | 0.5012 | 285,123.17 |
| 0.00% |  | 0.9853 | 585,960.2306 | 0.4762 | 279,027.90 |
| 0.00% | 15.0173 | 1.0000 | 594,684.6842 | 0.4642 | 276,029.30 |

| Death benefit |  |  |  | EPV | 15987 |
|---|---|---|---|---|---|
| Assumed probability of death during the year | Annuity factor (monthly payments, in advance) | Discount to decrement date | Lump sum death benefit at decrement date | Additional discount to valuation date | PV of death benefit |
| 0.27% |  | 0.6514 | 387,388.7420 | 0.9747 | 377,603.44 |
| 0.28% |  | 0.6710 | 399,010.4042 | 0.9261 | 369,531.16 |
| 0.29% |  | 0.6911 | 410,980.7163 | 0.8799 | 361,631.44 |
| 0.31% |  | 0.7118 | 423,310.1378 | 0.8360 | 353,900.60 |
| 0.33% |  | 0.7332 | 436,009.4420 | 0.7943 | 346,335.03 |
| 0.36% |  | 0.7552 | 449,089.7252 | 0.7547 | 338,931.20 |
| 0.40% |  | 0.7778 | 462,562.4170 | 0.7171 | 331,685.64 |
| 0.44% |  | 0.8012 | 476,439.2895 | 0.6813 | 324,594.97 |
| 0.48% |  | 0.8252 | 490,732.4682 | 0.6473 | 317,655.88 |
| 0.51% |  | 0.8500 | 505,454.4422 | 0.6150 | 310,865.14 |
| 0.00% |  | 0.8626 | 512,980.2325 | 0.5995 | 307,524.40 |
| 0.27% |  | 0.8755 | 520,618.0755 | 0.5843 | 304,219.57 |
| 0.26% |  | 0.9017 | 536,236.6178 | 0.5552 | 297,716.06 |
| 0.25% |  | 0.9288 | 552,323.7163 | 0.5275 | 291,351.59 |
| 0.23% |  | 0.9566 | 568,893.4278 | 0.5012 | 285,123.17 |
| 0.22% |  | 0.9853 | 585,960.2306 | 0.4762 | 279,027.90 |
| 0.00% | 15.0173 | 1.0000 | 594,684.6842 | 0.4642 | 276,029.30 |

> [!warning] Errors in this answer
>
> *Found by Actuarial Notes (not yet checked by a person). The answer above is printed as the CIA published it.*
>
> - The answer uses the independent rates as if they were the probabilities in the multiple-decrement table. The adjustment for uniform distribution of decrements, which (a) asks for, makes them slightly smaller. The liabilities are then \$107,006 and \$292,277, for a total of \$399,282: an increase of \$18,257 (4.79%), not \$18,378 (4.82%). If no deaths are counted after age 60, the total is \$398,350, an increase of 4.55%.

## Part c (5 points)

Write a 250-word memo to your manager, Kristin, who is an actuary, notifying her of the methodology currently used, the impact of including pre-retirement deaths and withdrawals in the valuation of the liability, your recommended course of action (change methodology or not) and a justification for your recommendation. Please use the textbox in Brightspace to provide your answer.

### Explanation

*Answers are provided as submitted by participants, unedited and in their original language. Some answers may contain inaccurate calculations or content.* (CIA, sample solutions)

Dear Kristin

Currently the method used to calculate the actuarial liability of our pension plan for ShortCutz Inc. only takes into account plan exits due to retirement while overlooking other methods such as withdrawal and death. This means that the current model does not consider the possibility of needing to make a payment prior to retirement age. Currently this has a noticeable, but not massive, on the predicted liability of the plan with the updated model only having a liability that is about 4.82% larger which makes sense as more than 76% of pensioners are expected to leave the plan due to retirement even when considering other methods. Despite the fact that the impact of this change is not so large that it necessitates immediate action, I still think it is a worthwhile change to make. While the impact may not be large today, if the rates of withdrawal or death ever changed, the impact could become much larger, and by accounting for those factors now, it would be easier to account for those changes in the future. Additionally, as we already have withdrawal and death estimates to work with, it is not a huge issue to add those factors to the model to achieve greater accuracy. Sincerely,

[Participant]

> [!warning] Errors in this answer
>
> *Found by Actuarial Notes (not yet checked by a person). The answer above is printed as the CIA published it.*
>
> - With the adjustment for uniform distribution of decrements that (a) asks for, the liability rises by 4.79%, not 4.82%.

## Part d (6 points)

After asking some questions, you discover that the mortality assumptions in the spreadsheet were taken from the male mortality table for Landovia's general population. The withdrawal assumptions were taken from another pension plan operating in Landovia.

Describe in 150 words or less what factors the mortality and withdrawal assumptions should consider, whether the assumptions included in your analysis are suitable for ShortCutz Inc.'s pension plan and what sources you might use to help you refine these assumptions. Please use the textbox in Brightspace to provide your answer.

### Explanation

*Answers are provided as submitted by participants, unedited and in their original language. Some answers may contain inaccurate calculations or content.* (CIA, sample solutions)

It is possible that the mortality of the people in this plan materially differs from the general population due to job specific hazards in which case the general mortality rate won't be a good assumption. In addition, since we only have male mortality, it can't accurately estimate female mortality. To account for this, finding mortality tables that more closely represent pensioners can improve the estimate. For the withdrawal rates, we need to make sure that the rates used line up with the withdrawals we expect from the plan. The use of pension data means that some factors such as the difference between the current value of a pension and the retirement value, which is the same across the country due to legislation, will be reflected, but that doesn't account for all possible factors. The use of data from multiple pensions could help account for industry specific withdrawal factors.
