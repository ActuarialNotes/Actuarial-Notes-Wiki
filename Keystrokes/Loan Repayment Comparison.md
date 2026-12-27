---
concept: "Loan Repayment Comparison"
---

## What rate $j$ makes the two options' totals equal?

### BA II Plus

- Clear old values: `2nd FV`
- Periods and rate per period: `5 N 10 IY`
- Amount now: `3000 PV`
- Option 1’s payment: `CPT PMT` = 791.3924
- Total interest: `* 5 + 3000 =` = 956.96
- Rate: `/ 9000 =` = 10.63%

### TI-30XS

- Option 1’s payment: `3000 / ( ( 1 - 1.1 ^ neg 5 RT ) / .1 ) enter` = 791.3924
- Total interest: `* 5 - 3000 enter` = 956.96
- Rate: `/ 9000 enter` = 10.63%

## What payment $X$ does the second option need?

### BA II Plus

- Clear old values: `2nd FV`
- Periods: `5 N`
- Amount now and payment: `10000 PV 2500 +/- PMT`
- Rate: `CPT IY` = 7.931%
- Payments at the start (BGN): `2nd PMT 2nd ENTER 2nd CPT`
- Ten payments at the start of each year: `10 N CPT PMT` = 1,376.48
- Back to payments at the end (END): `2nd PMT 2nd ENTER 2nd CPT`

### TI-30XS

The TI-30XS has no key that solves for a rate. Use the BA II Plus for this one.


## What is the total paid each year if the fund earns 8%, and if it earns 6%?

### BA II Plus

- Clear old values: `2nd FV`
- Periods and rate per period: `4 N 8 IY`
- Amount at the end: `1000 FV`
- Deposit at 8%: `CPT PMT` = 221.92
- Total at 8%: `- 80 =` = 301.92
- Deposit at 6%: `6 IY CPT PMT` = 228.59
- Total at 6%: `- 80 =` = 308.59

### TI-30XS

- Total at 8%: `80 + 80 / ( 1.08 ^ 4 RT - 1 ) enter` = 301.92
- Total at 6%: `80 + 60 / ( 1.06 ^ 4 RT - 1 ) enter` = 308.59
