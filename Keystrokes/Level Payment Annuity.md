---
concept: "Level Payment Annuity"
---

## $\$250$ is deposited at the end of each month for 10 years at $0.5\%$ a month. What is it worth just after the last deposit?

### BA II Plus

- Clear old values: `2nd FV`
- Periods and rate per period: `120 N .5 IY`
- Payment: `250 PMT`
- Accumulated value: `CPT FV` = 40,969.84

### TI-30XS

- Accumulated value: `250 * ( 1.005 ^ 120 RT - 1 ) / .005 enter` = 40,969.84

## A loan of $\$20{,}000$ at $i = 5\%$ is repaid by 5 level payments at the end of each year. What is each payment?

### BA II Plus

- Clear old values: `2nd FV`
- Periods and rate per period: `5 N 5 IY`
- Amount now: `20000 PV`
- Payment: `CPT PMT` = 4,619.50

### TI-30XS

- Payment: `20000 / ( ( 1 - 1.05 ^ neg 5 RT ) / .05 ) enter` = 4,619.50

## What deposit at the end of each year for 10 years reaches $\$50{,}000$ at the last deposit, at $i = 4\%$?

### BA II Plus

- Clear old values: `2nd FV`
- Periods and rate per period: `10 N 4 IY`
- Amount at the end: `50000 FV`
- Deposit: `CPT PMT` = 4,164.55

### TI-30XS

- Deposit: `50000 / ( ( 1.04 ^ 10 RT - 1 ) / .04 ) enter` = 4,164.55

## A loan of $\$100{,}000$ at $i = 6\%$ is repaid by 10 level yearly payments plus $\$20{,}000$ at time 10. What is each level payment?

### BA II Plus

- Clear old values: `2nd FV`
- Periods and rate per period: `10 N 6 IY`
- Amount now and amount at the end: `100000 PV 20000 +/- FV`
- Payment: `CPT PMT` = 12,069.44 (The lump sum goes in FV)

### TI-30XS

- Present value left for the level payments: `100000 - 20000 / 1.06 ^ 10 enter` = 88,832.10
- Payment: `/ ( ( 1 - 1.06 ^ neg 10 RT ) / .06 ) enter` = 12,069.44
