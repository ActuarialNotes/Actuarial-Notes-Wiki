---
concept: "Reinvestment of Coupons"
---

## What is the yield over the term, allowing for reinvestment, on this bond?

### BA II Plus

- Clear old values: `2nd FV`
- Periods and rate per period: `20 N 3 IY`
- Payment: `4 +/- PMT`
- Coupons at 3%, plus the 100: `CPT FV + 100 =` = 207.48
- Rate from 90 to that amount: `FV 90 +/- PV 0 PMT CPT IY` = 4.265%
- Convertible semiannually: `* 2 =` = 8.53%
- The bond’s own yield rate: `4 PMT 100 FV CPT IY * 2 =` = 9.58%

### TI-30XS

- Coupons at 3%, plus the 100: `4 * ( 1.03 ^ 20 RT - 1 ) / .03 + 100 enter` = 207.48
- Rate from 90 to that amount: `( 2nd neg / 90 ) ^ ( 1 / 20 ) RT - 1 enter` = 4.265%
- Convertible semiannually: `* 2 enter` = 8.53%

## What is the lender's yield on this loan over the 6 years?

### BA II Plus

- Clear old values: `2nd FV`
- Periods and rate per period: `6 N 7.5 IY`
- Amount now: `3000 PV`
- Payment: `CPT PMT` = 639.13
- Reinvest the payments at 6%: `0 PV 6 IY CPT FV` = 4,458.17
- Rate from 3,000 to that amount: `0 PMT 3000 +/- PV CPT IY` = 6.82%

### TI-30XS

- Payment: `3000 / ( ( 1 - 1.075 ^ neg 6 RT ) / .075 ) enter` = 639.13
- Reinvest the payments at 6%: `* ( 1.06 ^ 6 RT - 1 ) / .06 enter` = 4,458.17
- Rate from 3,000 to that amount: `( 2nd neg / 3000 ) ^ ( 1 / 6 ) RT - 1 enter` = 6.82%
