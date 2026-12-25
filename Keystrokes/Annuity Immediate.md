---
concept: "Annuity Immediate"
---

## At $i = 6\%$, what is the present value of $\$1{,}200$ at the end of each year for 5 years?

### BA II Plus

- Clear old values: `2nd FV`
- Periods and rate per period: `5 N 6 IY`
- Payment: `1200 PMT`
- Present value: `CPT PV` = 5,054.84

### TI-30XS

- Present value: `1200 * ( 1 - 1.06 ^ neg 5 RT ) / .06 enter` = 5,054.84

## $\$500$ is deposited at the end of each year for 10 years at $i = 4\%$. What is the fund worth just after the last deposit?

### BA II Plus

- Clear old values: `2nd FV`
- Periods and rate per period: `10 N 4 IY`
- Payment: `500 PMT`
- Accumulated value: `CPT FV` = 6,003.05

### TI-30XS

- Accumulated value: `500 * ( 1.04 ^ 10 RT - 1 ) / .04 enter` = 6,003.05

## At $i = 6\%$, five yearly payments of $\$1{,}000$ start at the end of year 4. What is their present value?

### BA II Plus

- Clear old values: `2nd FV`
- Periods and rate per period: `5 N 6 IY`
- Payment: `1000 PMT`
- Value at time 3: `CPT PV` = 4,212.36
- Move it back to time 0: `FV 0 PMT 3 N CPT PV` = 3,536.78

### TI-30XS

- Value at time 3: `1000 * ( 1 - 1.06 ^ neg 5 RT ) / .06 enter` = 4,212.36
- Move it back to time 0: `/ 1.06 ^ 3 enter` = 3,536.78

## A loan of $\$15{,}000$ at $i^{(12)} = 6\%$ is repaid by 36 monthly payments at the end of each month. What is each payment?

### BA II Plus

- Clear old values: `2nd FV`
- Periods and rate per period: `36 N .5 IY`
- Amount now: `15000 PV`
- Payment: `CPT PMT` = 456.33

### TI-30XS

- Payment: `15000 / ( ( 1 - 1.005 ^ neg 36 RT ) / .005 ) enter` = 456.33
