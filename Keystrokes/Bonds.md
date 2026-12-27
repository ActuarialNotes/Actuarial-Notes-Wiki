---
concept: "Bonds"
---

## What is the price of a $\$1{,}000$ 5-year bond with 6% annual coupons, redeemed at par, at a yield rate of 7%?

### BA II Plus

- Clear old values: `2nd FV`
- Periods and rate per period: `5 N 7 IY`
- Payment and amount at the end: `60 PMT 1000 FV`
- Price: `CPT PV` = 959.00

### TI-30XS

- Price: `60 * ( 1 - 1.07 ^ neg 5 RT ) / .07 + 1000 / 1.07 ^ 5 enter` = 959.00
