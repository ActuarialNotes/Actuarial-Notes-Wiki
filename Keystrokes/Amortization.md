---
concept: "Amortization"
---

## A $\$10{,}000$ loan is repaid by 4 level annual payments at $i = 5\%$. How much interest and how much principal does the third payment contain?

### BA II Plus

- Clear old values: `2nd FV`
- Periods and rate per period: `4 N 5 IY`
- Amount now: `10000 PV`
- Payment: `CPT PMT` = 2,820.12
- Amortization, payment 3: `2nd PV 3 ENTER DN 3 ENTER`
- Principal: `DN DN` = 2,557.93
- Interest: `DN` = 262.19

### TI-30XS

- Payment, kept as x: `10000 / ( ( 1 - 1.05 ^ neg 4 RT ) / .05 ) sto var enter` = 2,820.12
- Principal: `var / 1.05 sq enter` = 2,557.93
- Interest: `var - 2nd neg enter` = 262.19

## How much is the new payment?

### BA II Plus

- Clear old values: `2nd FV`
- Periods and rate per period: `15 N 6 IY`
- Payment: `2000 +/- PMT`
- Balance after 5 payments: `CPT PV` = 19,424.50
- Less the extra 3,000: `- 3000 = PV` = 16,424.50
- New payment: `10 N CPT PMT` = 2,231.56

### TI-30XS

- Balance after 5 payments: `2000 * ( 1 - 1.06 ^ neg 15 RT ) / .06 enter` = 19,424.50
- Less the extra 3,000: `- 3000 enter` = 16,424.50
- New payment: `/ ( ( 1 - 1.06 ^ neg 10 RT ) / .06 ) enter` = 2,231.56
