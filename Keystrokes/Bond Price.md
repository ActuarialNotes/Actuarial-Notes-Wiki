---
concept: "Bond Price"
---

## What is the price of a $\$1{,}000$ 10-year bond paying 8% coupons semiannually, at a yield of 6% convertible semiannually?

### BA II Plus

- Clear old values: `2nd FV`
- Periods and rate per period: `20 N 3 IY`
- Payment and amount at the end: `40 PMT 1000 FV`
- Price: `CPT PV` = 1,148.77

### TI-30XS

- Price: `40 * ( 1 - 1.03 ^ neg 20 RT ) / .03 + 1000 / 1.03 ^ 20 enter` = 1,148.77

## A $\$1{,}000$ 5-year bond pays annual coupons at 4% and is redeemed at par. What is its price at a yield rate of 6%?

### BA II Plus

- Clear old values: `2nd FV`
- Periods and rate per period: `5 N 6 IY`
- Payment and amount at the end: `40 PMT 1000 FV`
- Price: `CPT PV` = 915.75

### TI-30XS

- Price: `40 * ( 1 - 1.06 ^ neg 5 RT ) / .06 + 1000 / 1.06 ^ 5 enter` = 915.75
