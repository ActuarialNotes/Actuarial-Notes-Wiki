---
concept: "Final Payment"
---

## A $\$1{,}000$ loan at $i = 6\%$ is repaid by annual payments of $\$250$ for as long as necessary. What is the final payment, if it is a drop payment?

### BA II Plus

- Clear old values: `2nd FV`
- Rate per period: `6 IY`
- Amount now and payment: `1000 PV 250 +/- PMT`
- Payments: `CPT N` = 4.71
- Balance after 4 payments: `4 N CPT FV` = 168.82
- Final payment: `* 1.06 =` = 178.95

### TI-30XS

- Payments: `neg ln 1 - .06 * 4 ) / ln 1.06 ) enter` = 4.71
- Balance after 4 payments: `1000 * 1.06 ^ 4 RT - 250 * ( 1.06 ^ 4 RT - 1 ) / .06 enter` = 168.82
- Final payment: `* 1.06 enter` = 178.95

## A $\$10{,}000$ loan at $i = 5\%$ is repaid by 4 annual payments, the first 3 rounded to $\$2{,}800$. What is the 4th payment?

### BA II Plus

- Clear old values: `2nd FV`
- Periods and rate per period: `3 N 5 IY`
- Amount now and payment: `10000 PV 2800 +/- PMT`
- Balance after 3 payments: `CPT FV`
- 4th payment: `* 1.05 =` = 2,886.71

### TI-30XS

- Present value of the 4th payment: `10000 - 2800 * ( 1 - 1.05 ^ neg 3 RT ) / .05 enter` = 2,374.91
- 4th payment: `* 1.05 ^ 4 enter` = 2,886.71
