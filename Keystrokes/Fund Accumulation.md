---
concept: "Fund Accumulation"
---

## What is the fund's balance at the end of year 6?

### BA II Plus

- Clear old values: `2nd FV`
- Periods and rate per period: `6 N 5 IY`
- Amount now: `2000 PV`
- The 2,000 at time 6: `CPT FV` = 2,680.19
- The yearly deposits at time 6: `0 PV 300 PMT CPT FV` = 2,040.57
- Both at once: `2000 PV CPT FV` (The example adds the two rounded figures, so its last digit is one lower)

### TI-30XS

- The 2,000 at time 6: `2000 * 1.05 ^ 6 enter` = 2,680.19
- The yearly deposits at time 6: `300 * ( 1.05 ^ 6 RT - 1 ) / .05 enter` = 2,040.57
- Both: `2nd neg + 2000 * 1.05 ^ 6 enter` (The example adds the two rounded figures, so its last digit is one lower)

## What is the total in the two funds at the end of year 4?

### BA II Plus

- Clear old values: `2nd FV`
- Periods and rate per period: `4 N 8 IY`
- Payment: `25 +/- PMT`
- Fund B: `CPT FV` = 112.65
- Add Fund A: `+ 500 =` = 612.65

### TI-30XS

- Fund B: `25 * ( 1.08 ^ 4 RT - 1 ) / .08 enter` = 112.65
- Add Fund A: `+ 500 enter` = 612.65

## What is the total at the end of year 5?

### BA II Plus

- Clear old values: `2nd FV`
- Periods and rate per period: `5 N 4 IY`
- Payment: `1 +/- PMT`
- Accumulated value of 1 a year: `CPT FV` = 5.416323
- Reinvested interest: `- 5 = / .04 * 60 =` = 624.48
- Add the deposits: `+ 5000 =` = 5,624.48

### TI-30XS

- Accumulated value of 1 a year: `( 1.04 ^ 5 RT - 1 ) / .04 enter` = 5.416323
- Reinvested interest: `60 * ( 2nd neg - 5 ) / .04 enter` = 624.48
- Add the deposits: `+ 5000 enter` = 5,624.48

## What is the lender's rate of return over the term?

### BA II Plus

- Clear old values: `2nd FV`
- Periods and rate per period: `5 N 8 IY`
- Amount now: `10000 PV`
- Payment: `CPT PMT` = 2,504.56
- Reinvest the payments at 5%: `0 PV 5 IY CPT FV` = 13,839.30
- Rate from 10,000 to that amount: `0 PMT 10000 +/- PV CPT IY` = 6.71%

### TI-30XS

- Payment: `10000 / ( ( 1 - 1.08 ^ neg 5 RT ) / .08 ) enter` = 2,504.56
- Reinvest the payments at 5%: `* ( 1.05 ^ 5 RT - 1 ) / .05 enter` = 13,839.30
- Rate from 10,000 to that amount: `( 2nd neg / 10000 ) ^ ( 1 / 5 ) RT - 1 enter` = 6.71%
