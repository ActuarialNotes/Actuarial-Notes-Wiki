---
concept: "Coupon Rate"
---

## Does a 10-year bond with 4.5% annual coupons, redeemed at par, sell at a premium or a discount at a yield rate of 5%?

### BA II Plus

- Clear old values: `2nd FV`
- Periods and rate per period: `10 N 5 IY`
- Payment and amount at the end: `45 PMT 1000 FV`
- Price: `CPT PV` = 961.39

### TI-30XS

- Price: `45 * ( 1 - 1.05 ^ neg 10 RT ) / .05 + 1000 / 1.05 ^ 10 enter` = 961.39

## A 10-year $\$1{,}000$ bond pays annual coupons of $60$ and is redeemed at $1{,}050$. Does it sell at a premium or a discount at a yield rate of 5.5%?

### BA II Plus

- Clear old values: `2nd FV`
- Periods and rate per period: `10 N 5.5 IY`
- Payment and amount at the end: `60 PMT 1050 FV`
- Price: `CPT PV` = 1,066.96

### TI-30XS

- Price: `60 * ( 1 - 1.055 ^ neg 10 RT ) / .055 + 1050 / 1.055 ^ 10 enter` = 1,066.96
