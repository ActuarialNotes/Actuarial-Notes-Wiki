---
concept: "Geometric Progression"
---

## A payment of $\$1{,}000$ grows by 3% a year. What is the fifth payment?

### BA II Plus

- Clear old values: `2nd FV`
- Periods and rate per period: `4 N 3 IY`
- Amount now: `1000 PV`
- Fifth payment: `CPT FV` = 1,125.51

### TI-30XS

- Fifth payment: `1000 * 1.03 ^ 4 enter` = 1,125.51

## At 8%, what is the present value of 30 yearly payments that start at $\$500$ in one year and grow by 5% a year?

### BA II Plus

- Clear old values: `2nd FV`
- Rate net of growth, as I/Y: `1.08 / 1.05 - 1 = * 100 = IY`
- Periods and payment: `30 N 500 PMT`
- Present value: `CPT PV / 1.05 =` = 9,508.28 (Dividing by 1.05 because the first payment has not grown yet)

### TI-30XS

- Present value: `500 * ( 1 - ( 1.05 / 1.08 ) ^ 30 RT ) / .03 enter` = 9,508.28

## What do the 30 payments above accumulate to at the time of the last payment?

### BA II Plus

- Clear old values: `2nd FV`
- Rate net of growth, as I/Y: `1.08 / 1.05 - 1 = * 100 = IY`
- Periods and payment: `30 N 500 PMT`
- Present value: `CPT PV / 1.05 =`
- Move it forward to time 30: `PV 0 PMT 8 IY CPT FV` = 95,678.58

### TI-30XS

- Accumulated value: `500 * ( 1.08 ^ 30 RT - 1.05 ^ 30 RT ) / .03 enter` = 95,678.58
