---
concept: "Time Value of Money Equations"
---

## $\$5{,}000$ grows to $\$7{,}000$ in 6 years. What effective annual rate does it earn?

### BA II Plus

- Clear old values: `2nd FV`
- Periods: `6 N`
- Amount now and amount at the end: `5000 PV 7000 +/- FV`
- Annual effective rate: `CPT IY` = 5.77%

### TI-30XS

- Annual effective rate: `1.4 ^ ( 1 / 6 ) RT - 1 enter` = 5.77%

## At a constant force of interest $\delta = 0.05$, what is the present value of $\$100$ paid at the end of each month for 12 months?

### BA II Plus

- Clear old values: `2nd FV`
- Rate per month, as I/Y: `.05 / 12 = 2nd LN - 1 = * 100 = IY`
- Twelve payments of 100: `12 N 100 PMT`
- Present value: `CPT PV` = 1,168.06

### TI-30XS

- Rate per month, kept as x: `2nd ln .05 / 12 RT - 1 sto var enter`
- Present value: `100 * ( 1 - ( 1 + var ) ^ neg 12 RT ) / var enter` = 1,168.06
