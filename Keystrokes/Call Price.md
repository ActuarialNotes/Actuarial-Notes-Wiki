---
concept: "Call Price"
---

## A $\$1{,}000$ bond with 8% annual coupons can be called in 3 years at $1{,}050$. What is its price to that call at a yield of 6%?

### BA II Plus

- Clear old values: `2nd FV`
- Periods and rate per period: `3 N 6 IY`
- Payment and amount at the end: `80 PMT 1050 FV`
- Price: `CPT PV` = 1,095.44

### TI-30XS

- Price: `80 * ( 1 - 1.06 ^ neg 3 RT ) / .06 + 1050 / 1.06 ^ 3 enter` = 1,095.44
