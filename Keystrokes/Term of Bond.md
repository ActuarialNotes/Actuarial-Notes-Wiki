---
concept: "Term of Bond"
---

## At a yield rate of 8%, what is the price of a $\$1{,}000$ par bond with 6% annual coupons over 5 years, and over 10?

### BA II Plus

- Clear old values: `2nd FV`
- Periods and rate per period: `5 N 8 IY`
- Payment and amount at the end: `60 PMT 1000 FV`
- Price over 5 years: `CPT PV` = 920.15
- Change only the term, to 10: `10 N CPT PV` = 865.80

### TI-30XS

- Price over 5 years: `60 * ( 1 - 1.08 ^ neg 5 RT ) / .08 + 1000 / 1.08 ^ 5 enter` = 920.15
- Change only the term, to 10: `60 * ( 1 - 1.08 ^ neg 10 RT ) / .08 + 1000 / 1.08 ^ 10 enter` = 865.80

## What are the price, Macaulay duration and Macaulay convexity of a 10-year zero-coupon bond paying $\$1{,}000$, at a yield rate of 4%?

### BA II Plus

- Clear old values: `2nd FV`
- Periods and rate per period: `10 N 4 IY`
- Amount at the end: `1000 FV`
- Price: `CPT PV` = 675.56

### TI-30XS

- Price: `1000 / 1.04 ^ 10 enter` = 675.56
