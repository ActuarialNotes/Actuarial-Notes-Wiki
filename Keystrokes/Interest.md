---
concept: "Interest"
---

## A $\$10{,}000$ loan at 5% a year is repaid by 3 level payments at the end of each year. How is the first payment split?

### BA II Plus

- Clear old values: `2nd FV`
- Periods and rate per period: `3 N 5 IY`
- Amount now: `10000 PV`
- Payment: `CPT PMT` = 3,672.09
- Amortization, payment 1: `2nd PV 1 ENTER DN 1 ENTER`
- Balance after the first payment: `DN` = 6,827.91
- Principal: `DN` = 3,172.09
- Interest: `DN` = 500.00
- Move on to payment 2: `DN 2 ENTER DN 2 ENTER`
- Interest in year 2: `DN DN DN` = 341.40

### TI-30XS

- Payment, kept as x: `10000 / ( ( 1 - 1.05 ^ neg 3 RT ) / .05 ) sto var enter` = 3,672.09
- Principal: `var - 500 enter` = 3,172.09
- Balance after the first payment: `10000 - 2nd neg enter` = 6,827.91
- Interest in year 2: `* .05 enter` = 341.40
