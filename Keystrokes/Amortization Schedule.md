---
concept: "Amortization Schedule"
---

## What is the amortization schedule of a $\$3{,}000$ loan repaid by 3 level annual payments at $i = 10\%$?

### BA II Plus

- Clear old values: `2nd FV`
- Periods and rate per period: `3 N 10 IY`
- Amount now: `3000 PV`
- Payment: `CPT PMT` = 1,206.34
- Amortization, payment 1: `2nd PV 1 ENTER DN 1 ENTER`
- Balance after payment 1: `DN` = 2,093.66
- Principal: `DN` = 906.34
- Interest: `DN` = 300.00
- Move on to payment 2: `DN 2 ENTER DN 2 ENTER`
- Balance after payment 2: `DN` = 1,096.68
- Principal: `DN` = 996.98
- Interest: `DN` = 209.37

### TI-30XS

- Payment, kept as x: `3000 / ( ( 1 - 1.1 ^ neg 3 RT ) / .1 ) sto var enter` = 1,206.34
- Balance after payment 1: `3000 * 1.1 - var enter` = 2,093.66
- Balance after payment 2: `* 1.1 - var enter` = 1,096.68

## A loan is repaid by level annual payments at $i = 5\%$. The 3rd payment repays $\$400$ of principal. How much principal does the 8th payment repay?

### BA II Plus

- Clear old values: `2nd FV`
- Periods and rate per period: `5 N 5 IY`
- Amount now: `400 PV`
- Principal in the 8th payment: `CPT FV` = 510.51

### TI-30XS

- Principal in the 8th payment: `400 * 1.05 ^ 5 enter` = 510.51
