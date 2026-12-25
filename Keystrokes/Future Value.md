---
concept: "Future Value"
---

## At an effective annual rate of 7%, what is the future value of $\$5{,}000$ after 6 years?

### BA II Plus

- Clear old values: `2nd FV`
- Periods and rate per period: `6 N 7 IY`
- Amount now: `5000 PV`
- Future value: `CPT FV` = 7,503.65

### TI-30XS

- Future value: `5000 * 1.07 ^ 6 enter` = 7,503.65

## What is the future value of these deposits at the end of year 4?

### BA II Plus

- Payments at the start (BGN): `2nd PMT 2nd ENTER 2nd CPT`
- Clear old values: `2nd FV`
- Periods and rate per period: `4 N 6 IY`
- Payment: `500 PMT`
- Future value: `CPT FV` = 2,318.55
- Back to payments at the end (END): `2nd PMT 2nd ENTER 2nd CPT`

### TI-30XS

- Future value: `500 * 1.06 * ( 1.06 ^ 4 RT - 1 ) / .06 enter` = 2,318.55

## $\$1{,}000$ earns 5% a year for 3 years and then 3% a year for 2 years. What is its future value after 5 years?

### BA II Plus

- Clear old values: `2nd FV`
- Periods and rate per period: `3 N 5 IY`
- Amount now: `1000 +/- PV`
- Amount after 3 years: `CPT FV` = 1,157.63
- Put it back in for 2 years at 3%: `+/- PV 2 N 3 IY CPT FV` = 1,228.12

### TI-30XS

- Amount after 3 years: `1000 * 1.05 ^ 3 enter` = 1,157.63
- Two more years at 3%: `* 1.03 sq enter` = 1,228.12
