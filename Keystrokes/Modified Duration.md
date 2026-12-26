---
concept: "Modified Duration"
---

## What is the modified duration of a 10-year annuity-immediate of $\$1{,}000$ a year at $i = 7\%$?

### BA II Plus

- Clear old values: `2nd FV`
- Periods and rate per period: `10 N 7 IY`
- Payment: `1000 PMT`
- Present value: `CPT PV` = 7,023.5815
- Keep it in memory 1: `STO 1`
- Payment of 1 + 1/i, final amount of −n/i: `1 / .07 + 1 = PMT 10 / .07 = +/- FV`
- Increasing annuity of 1: `CPT PV` = 34.739133
- Modified duration: `* 1000 / 1.07 / RCL 1 =` = 4.6225

### TI-30XS

- Level annuity of 1, kept as x: `( 1 - 1.07 ^ neg 10 RT ) / .07 sto var enter`
- Increasing annuity of 1: `( 1.07 var - 10 / 1.07 ^ 10 RT ) / .07 enter` = 34.739133
- Modified duration: `/ 1.07 / var enter` = 4.6225
