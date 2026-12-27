---
concept: "Book Value"
---

## What is this bond's book value just after the 14th coupon?

### BA II Plus

- Clear old values: `2nd FV`
- Periods and rate per period: `6 N 6 IY`
- Payment and amount at the end: `50 PMT 1000 FV`
- Book value: `CPT PV` = 950.83

### TI-30XS

- Book value: `50 * ( 1 - 1.06 ^ neg 6 RT ) / .06 + 1000 / 1.06 ^ 6 enter` = 950.83

## For the bond above, what is the book value after the 14th coupon by the retrospective formula?

### BA II Plus

- Clear old values: `2nd FV`
- Periods and rate per period: `20 N 6 IY`
- Payment and amount at the end: `50 PMT 1000 FV`
- Price: `CPT PV` = 885.30
- Book value after 14 coupons: `14 N CPT FV` = 950.83

### TI-30XS

- Price: `50 * ( 1 - 1.06 ^ neg 20 RT ) / .06 + 1000 / 1.06 ^ 20 enter` = 885.30
- Book value after 14 coupons: `* 1.06 ^ 14 RT - 50 * ( 1.06 ^ 14 RT - 1 ) / .06 enter` = 950.83

## For the bond above, what is the interest earned in the 14th coupon?

### BA II Plus

- Clear old values: `2nd FV`
- Periods and rate per period: `7 N 6 IY`
- Payment and amount at the end: `50 PMT 1000 FV`
- Book value after 13 coupons: `CPT PV` = 944.18
- Interest earned: `* .06 =` = 56.65

### TI-30XS

- Book value after 13 coupons: `50 * ( 1 - 1.06 ^ neg 7 RT ) / .06 + 1000 / 1.06 ^ 7 enter` = 944.18
- Interest earned: `* .06 enter` = 56.65
