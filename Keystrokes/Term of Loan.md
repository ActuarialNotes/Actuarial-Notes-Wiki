---
concept: "Term of Loan"
---

## A $\$20{,}000$ loan at 6% convertible monthly is repaid by $\$400$ a month for as long as necessary. How many payments are made, if the last is a drop payment?

### BA II Plus

- Clear old values: `2nd FV`
- Rate per period: `.5 IY`
- Amount now and payment: `20000 PV 400 +/- PMT`
- Months: `CPT N` = 57.68

### TI-30XS

- Months: `neg ln 1 - .005 * 20000 / 400 ) / ln 1.005 ) enter` = 57.68

## How many payments are made in all?

### BA II Plus

- Clear old values: `2nd FV`
- Periods and rate per period: `10 N 8 IY`
- Amount now: `20000 PV`
- Scheduled payment: `CPT PMT` = 2,980.59
- Balance after 4 payments: `4 N CPT FV` = 13,778.91
- Repay it by 5,000 a year: `+/- PV 5000 +/- PMT 0 FV CPT N` = 3.24

### TI-30XS

- Scheduled payment: `20000 / ( ( 1 - 1.08 ^ neg 10 RT ) / .08 ) enter` = 2,980.59
- Balance after 4 payments: `* ( 1 - 1.08 ^ neg 6 RT ) / .08 enter` = 13,778.91
- Repay it by 5,000 a year: `neg ln 1 - .08 * 2nd neg / 5000 ) / ln 1.08 ) enter` = 3.24
