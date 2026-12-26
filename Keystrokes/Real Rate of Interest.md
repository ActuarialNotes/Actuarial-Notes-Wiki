---
concept: "Real Rate of Interest"
---

## What is the present value of these payments?

### BA II Plus

- Clear old values: `2nd FV`
- Real rate, as I/Y: `1.08 / 1.03 - 1 = * 100 = IY` = 4.8544%
- Three payments of 100: `3 N 100 PMT`
- Present value: `CPT PV` = 273.07

### TI-30XS

- Real rate, kept as x: `1.08 / 1.03 - 1 sto var enter` = 4.8544%
- Present value: `100 * ( 1 - ( 1 + var ) ^ neg 3 RT ) / var enter` = 273.07
