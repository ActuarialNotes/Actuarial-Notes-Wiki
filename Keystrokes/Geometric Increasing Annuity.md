---
concept: "Geometric Increasing Annuity"
---

## A pension pays $\$20{,}000$ at the end of year 1, rising 3% a year. At 7%, what are 20 payments worth today?

### BA II Plus

- Clear old values: `2nd FV`
- Rate net of growth, as I/Y: `1.07 / 1.03 - 1 = * 100 = IY`
- Periods and payment: `20 N 20000 PMT`
- Present value: `CPT PV / 1.03 =` = 266,633.27 (Dividing by 1.03 because the first payment has not grown yet)

### TI-30XS

- Present value: `20000 * ( 1 - ( 1.03 / 1.07 ) ^ 20 RT ) / .04 enter` = 266,633.27

## At 5%, what are 8 annual payments worth if they start at $\$10{,}000$ at the end of year 1 and fall 10% a year?

### BA II Plus

- Clear old values: `2nd FV`
- Rate net of growth, as I/Y: `1.05 / .9 - 1 = * 100 = IY`
- Periods and payment: `8 N 10000 PMT`
- Present value: `CPT PV / .9 =` = 47,242.86 (Dividing by 0.9 because the first payment has not fallen yet)

### TI-30XS

- Present value: `10000 * ( 1 - ( .9 / 1.05 ) ^ 8 RT ) / .15 enter` = 47,242.86

## Yearly deposits start at $\$1{,}000$ at time 1 and grow 4% a year. At 6%, what are 10 deposits worth at the last one?

### BA II Plus

- Clear old values: `2nd FV`
- Rate net of growth, as I/Y: `1.06 / 1.04 - 1 = * 100 = IY`
- Periods and payment: `10 N 1000 PMT`
- Present value: `CPT PV / 1.04 =` (Dividing by 1.04 because the first deposit has not grown yet)
- Move it forward to time 10: `PV 0 PMT 6 IY CPT FV` = 15,530.17

### TI-30XS

- Accumulated value: `1000 * ( 1.06 ^ 10 RT - 1.04 ^ 10 RT ) / .02 enter` = 15,530.17

## If the pension's first $\$20{,}000$ is paid today, what are the 20 payments worth at 7%?

### BA II Plus

- Clear old values: `2nd FV`
- Rate net of growth, as I/Y: `1.07 / 1.03 - 1 = * 100 = IY`
- Periods and payment: `20 N 20000 PMT`
- First payment in one year: `CPT PV / 1.03 =` = 266,633.27
- First payment today: `* 1.07 =` = 285,297.60

### TI-30XS

- First payment in one year: `20000 * ( 1 - ( 1.03 / 1.07 ) ^ 20 RT ) / .04 enter` = 266,633.27
- First payment today: `* 1.07 enter` = 285,297.60

## What is the pension worth at 7% when it is valued at the modified rate?

### BA II Plus

- Clear old values: `2nd FV`
- Rate net of growth, as I/Y: `1.07 / 1.03 - 1 = * 100 = IY`
- Periods and payment: `20 N 1 +/- PMT`
- Annuity factor at the modified rate: `CPT PV` = 13.731613
- Present value: `* 20000 / 1.03 =` = 266,633.27

### TI-30XS

- Modified rate, kept as x: `1.07 / 1.03 - 1 sto var enter` = 0.038835
- Annuity factor at the modified rate: `( 1 - ( 1 + var ) ^ neg 20 RT ) / var enter` = 13.731613
- Present value: `* 20000 / 1.03 enter` = 266,633.27
