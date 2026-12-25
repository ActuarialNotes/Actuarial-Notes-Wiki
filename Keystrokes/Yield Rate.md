---
concept: "Yield Rate"
---

## A $\$1{,}000$ 3-year bond with 5% annual coupons, redeemed at par, sells for $950.26$. What is its yield rate?

### BA II Plus

- Clear old values: `2nd FV`
- Periods: `3 N`
- Amount now, payment and amount at the end: `950.26 +/- PV 50 PMT 1000 FV`
- Yield rate: `CPT IY` = 6.89%

### TI-30XS

The TI-30XS has no key that solves for a rate. Try rates until the price is 950.26.

- Price at 6.5%: `50 * ( 1 - 1.065 ^ neg 3 RT ) / .065 + 1000 / 1.065 ^ 3 enter` = 960.27
- Price at 7%: `50 * ( 1 - 1.07 ^ neg 3 RT ) / .07 + 1000 / 1.07 ^ 3 enter` = 947.51

## A zero-coupon bond pays $\$1{,}000$ at the end of 10 years and sells for $500$. What is its annual yield rate?

### BA II Plus

- Clear old values: `2nd FV`
- Periods: `10 N`
- Amount now and amount at the end: `500 +/- PV 1000 FV`
- Yield rate: `CPT IY` = 7.18%

### TI-30XS

- Yield rate: `2 ^ ( 1 / 10 ) RT - 1 enter` = 7.18%
