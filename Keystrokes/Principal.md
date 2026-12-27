---
concept: "Principal"
---

## A $\$15{,}000$ loan is repaid by 5 level annual payments at $i = 6\%$. How much of the first payment is interest and how much is principal?

### BA II Plus

- Clear old values: `2nd FV`
- Periods and rate per period: `5 N 6 IY`
- Amount now: `15000 PV`
- Payment: `CPT PMT` = 3,560.95
- Amortization, payment 1: `2nd PV 1 ENTER DN 1 ENTER`
- Principal: `DN DN` = 2,660.95
- Interest: `DN` = 900.00

### TI-30XS

- Payment: `15000 / ( ( 1 - 1.06 ^ neg 5 RT ) / .06 ) enter` = 3,560.95
- Principal: `- .06 * 15000 enter` = 2,660.95
