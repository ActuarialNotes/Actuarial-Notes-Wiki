---
concept: "Macaulay Duration"
---

## A 6-year bond with 4% annual coupons is bought at par. What is its Macaulay duration?

### BA II Plus

- Payments at the start (BGN): `2nd PMT 2nd ENTER 2nd CPT`
- Clear old values: `2nd FV`
- Periods and rate per period: `6 N 4 IY`
- Payment: `1 PMT`
- Macaulay duration: `CPT PV` = 5.4518
- Back to payments at the end (END): `2nd PMT 2nd ENTER 2nd CPT`

### TI-30XS

- Macaulay duration: `1.04 * ( 1 - 1.04 ^ neg 6 RT ) / .04 enter` = 5.4518

## For the par bond above, what is the Macaulay duration just before and just after the first coupon is paid, at the same yield?

### BA II Plus

- Payments at the start (BGN): `2nd PMT 2nd ENTER 2nd CPT`
- Clear old values: `2nd FV`
- Periods and rate per period: `5 N 4 IY`
- Payment: `1 PMT`
- Just after the coupon: `CPT PV` = 4.6299
- Back to payments at the end (END): `2nd PMT 2nd ENTER 2nd CPT`

### TI-30XS

- Just after the coupon: `1.04 * ( 1 - 1.04 ^ neg 5 RT ) / .04 enter` = 4.6299
