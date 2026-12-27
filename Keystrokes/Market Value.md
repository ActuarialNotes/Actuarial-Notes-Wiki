---
concept: "Market Value"
---

## What is the market value of this bond two years after issue, and what is its book value?

### BA II Plus

- Clear old values: `2nd FV`
- Periods and rate per period: `8 N 6 IY`
- Payment and amount at the end: `50 PMT 1000 FV`
- Market value: `CPT PV` = 937.90
- Book value, at the purchase yield: `5 IY CPT PV` = 1,000

### TI-30XS

- Market value: `50 * ( 1 - 1.06 ^ neg 8 RT ) / .06 + 1000 / 1.06 ^ 8 enter` = 937.90

## What does this zero-coupon bond sell for after 20 years?

### BA II Plus

- Clear old values: `2nd FV`
- Periods and rate per period: `30 N 8 IY`
- Amount now: `1000 PV`
- Payment at the end of year 30: `CPT FV` = 10,062.66
- Market value with 10 years left, at 10%: `10 N 10 IY CPT PV` = 3,879.59
- Book value, at 8%: `8 IY CPT PV` = 4,660.96

### TI-30XS

- Payment at the end of year 30: `1000 * 1.08 ^ 30 enter` = 10,062.66
- Market value with 10 years left, at 10%: `/ 1.1 ^ 10 enter` = 3,879.59
