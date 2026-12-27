---
concept: "Annuity Due"
---

## A lease requires $\$800$ at the start of each year for 4 years. At $i = 5\%$, what is its present value?

### BA II Plus

- Payments at the start (BGN): `2nd PMT 2nd ENTER 2nd CPT`
- Clear old values: `2nd FV`
- Periods and rate per period: `4 N 5 IY`
- Payment: `800 PMT`
- Present value: `CPT PV` = 2,978.60
- Back to payments at the end (END): `2nd PMT 2nd ENTER 2nd CPT`

### TI-30XS

- Present value: `800 * 1.05 * ( 1 - 1.05 ^ neg 4 RT ) / .05 enter` = 2,978.60

## At $i = 5\%$, $a_{\overline{9}|} = 7.107822$. What is $\ddot{a}_{\overline{10}|}$?

### BA II Plus

- Clear old values: `2nd FV`
- Periods and rate per period: `9 N 5 IY`
- Payment: `1 +/- PMT`
- Nine payments, the first in one year: `CPT PV` = 7.107822
- Add the payment made at once: `+ 1 =` = 8.107822

### TI-30XS

- Nine payments, the first in one year: `( 1 - 1.05 ^ neg 9 RT ) / .05 enter` = 7.107822
- Add the payment made at once: `+ 1 enter` = 8.107822

## $\$3{,}000$ is deposited at the start of each year for 15 years at $i = 5\%$. What is the fund worth at time 15?

### BA II Plus

- Payments at the start (BGN): `2nd PMT 2nd ENTER 2nd CPT`
- Clear old values: `2nd FV`
- Periods and rate per period: `15 N 5 IY`
- Payment: `3000 PMT`
- Fund at time 15: `CPT FV` = 67,972.48
- Back to payments at the end (END): `2nd PMT 2nd ENTER 2nd CPT`
- Fund at time 14: `CPT FV` = 64,735.69

### TI-30XS

- Fund at time 14: `3000 * ( 1.05 ^ 15 RT - 1 ) / .05 enter` = 64,735.69
- Fund at time 15: `* 1.05 enter` = 67,972.48

## At $i = 5\%$, $(x)$ dies in the third year. What is the present value of the life annuity-due of 1?

### BA II Plus

- Payments at the start (BGN): `2nd PMT 2nd ENTER 2nd CPT`
- Clear old values: `2nd FV`
- Periods and rate per period: `3 N 5 IY`
- Payment: `1 PMT`
- Present value: `CPT PV` = 2.859410
- Back to payments at the end (END): `2nd PMT 2nd ENTER 2nd CPT`

### TI-30XS

- Present value: `1.05 * ( 1 - 1.05 ^ neg 3 RT ) / .05 enter` = 2.859410
