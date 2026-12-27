---
concept: "Annuities"
---

## At $i = 5\%$, what are 10 yearly payments of $\$2{,}000$ worth if paid at the end of each year, and at the start?

### BA II Plus

- Clear old values: `2nd FV`
- Periods and rate per period: `10 N 5 IY`
- Payment: `2000 PMT`
- Paid at the end: `CPT PV` = 15,443.47
- Paid at the start: `* 1.05 =` = 16,215.64

### TI-30XS

- Paid at the end: `2000 * ( 1 - 1.05 ^ neg 10 RT ) / .05 enter` = 15,443.47
- Paid at the start: `* 1.05 enter` = 16,215.64

## At $i = 4\%$, what is an 8-year annuity-immediate of $\$1{,}000$ a year worth at time 3, just after the third payment?

### BA II Plus

- Clear old values: `2nd FV`
- Periods and rate per period: `8 N 4 IY`
- Payment: `1000 PMT`
- Value at time 0: `CPT PV` = 6,732.74
- Move it forward to time 3: `0 PMT 3 N CPT FV` = 7,573.42

### TI-30XS

- Value at time 0: `1000 * ( 1 - 1.04 ^ neg 8 RT ) / .04 enter` = 6,732.74
- Move it forward to time 3: `* 1.04 ^ 3 enter` = 7,573.42
