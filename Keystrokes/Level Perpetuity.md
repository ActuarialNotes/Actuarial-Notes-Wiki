---
concept: "Level Perpetuity"
---

## A fund gets $\$2{,}000$ at the end of each year for 20 years at $i = 5\%$, then buys a level perpetuity-immediate at $5\%$. What is its payment?

### BA II Plus

- Clear old values: `2nd FV`
- Periods and rate per period: `20 N 5 IY`
- Payment: `2000 PMT`
- Fund at time 20: `CPT FV` = 66,131.91
- Perpetuity payment: `* .05 =` = 3,306.60

### TI-30XS

- Fund at time 20: `2000 * ( 1.05 ^ 20 RT - 1 ) / .05 enter` = 66,131.91
- Perpetuity payment: `* .05 enter` = 3,306.60

## At $i = 5\%$, $\$1{,}000$ is paid at the end of each year forever, starting at the end of year 6. What is the present value?

### BA II Plus

- Clear old values: `2nd FV`
- Periods and rate per period: `5 N 5 IY`
- Amount at the end: `20000 FV`
- Present value: `CPT PV` = 15,670.52 (The perpetuity is worth 1,000/0.05 = 20,000 at time 5)

### TI-30XS

- Present value: `1000 / .05 / 1.05 ^ 5 enter` = 15,670.52
