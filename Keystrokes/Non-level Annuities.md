---
concept: "Non-level Annuities"
---

## At 4%, what is the present value of $\$500$ at the end of year 1, $\$200$ at the end of year 2 and $\$800$ at the end of year 3?

### BA II Plus

- Open the cash flows and clear them: `CF 2nd C`
- Each later cash flow: `DN 500 ENTER DN DN 200 ENTER DN DN 800 ENTER DN`
- Present value at 4%: `NPV 4 ENTER DN CPT` = 1,376.88

### TI-30XS

- Present value: `500 / 1.04 + 200 / 1.04 sq + 800 / 1.04 ^ 3 enter` = 1,376.88

## At 6%, what is the present value of $\$100$ at the end of each of years 1 to 5 and $\$150$ at the end of each year after that, forever?

### BA II Plus

- Clear old values: `2nd FV`
- Periods and rate per period: `5 N 6 IY`
- Payment and amount at the end: `100 PMT 2500 FV`
- Present value: `CPT PV` = 2,289.38 (The perpetuity is worth 2,500 at time 5, so it goes in FV)

### TI-30XS

- Present value: `100 * ( 1 - 1.06 ^ neg 5 RT ) / .06 + 2500 / 1.06 ^ 5 enter` = 2,289.38

## At 5%, what is the present value of $\$100$ at the end of each of years 1 to 10, with $\$50$ more in each of the last 3 years?

### BA II Plus

- Open the cash flows and clear them: `CF 2nd C`
- Each cash flow, then how many times it is paid: `DN 100 ENTER DN 7 ENTER DN 150 ENTER DN 3 ENTER`
- Present value at 5%: `NPV 5 ENTER DN CPT` = 868.94

### TI-30XS

- Present value: `100 * ( 1 - 1.05 ^ neg 10 RT ) / .05 + 50 * ( 1 - 1.05 ^ neg 3 RT ) / .05 / 1.05 ^ 7 enter` = 868.94

## At 5%, what is a perpetuity worth that pays $\$100$, $\$200$, $\$300$ at times 1, 2, 3 and repeats every 3 years?

### BA II Plus

- Open the cash flows and clear them: `CF 2nd C`
- Each later cash flow: `DN 100 ENTER DN DN 200 ENTER DN DN 300 ENTER DN`
- One cycle at 5%: `NPV 5 ENTER DN CPT` = 535.795
- Keep it in memory 1: `STO 1`
- One less v³: `1.05 yx 3 +/- = +/- + 1 =` = 0.136162
- Present value: `recip * RCL 1 =` = 3,934.97

### TI-30XS

- One cycle at 5%: `100 / 1.05 + 200 / 1.05 sq + 300 / 1.05 ^ 3 enter` = 535.795
- Present value: `/ ( 1 - 1.05 ^ neg 3 RT ) enter` = 3,934.97

## What is the present value of this 10-year stream of monthly payments?

### BA II Plus

- Payments at the start (BGN): `2nd PMT 2nd ENTER 2nd CPT`
- Clear old values: `2nd FV`
- Rate per month: `12 N 1 +/- PV 1.06 FV CPT IY` (The rate at which 1 grows to 1.06 in 12 periods)
- Year 1’s twelve payments of 100: `100 PMT 0 FV CPT PV` = 1,168.54
- That becomes the yearly payment: `PMT`
- Rate net of growth, as I/Y: `1.06 / 1.05 - 1 = * 100 = IY`
- Present value: `10 N CPT PV` = 11,201.60
- Back to payments at the end (END): `2nd PMT 2nd ENTER 2nd CPT`

### TI-30XS

- Rate per month, kept as x: `1.06 ^ ( 1 / 12 ) RT - 1 sto var enter` = 0.0048676
- Year 1’s payments: `100 * ( 1 + var ) * ( 1 - 1.06 recip ) / var enter` = 1,168.54
- Present value: `* ( 1 - ( 1.05 / 1.06 ) ^ 10 RT ) / ( 1 - 1.05 / 1.06 ) enter` = 11,201.60
