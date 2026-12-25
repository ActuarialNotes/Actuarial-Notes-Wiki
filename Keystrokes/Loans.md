---
concept: "Loans"
---

## A $\$200{,}000$ mortgage is repaid by level monthly payments for 30 years at 6% convertible monthly. What is the monthly payment?

### BA II Plus

- Clear old values: `2nd FV`
- Periods and rate per period: `360 N .5 IY`
- Amount now: `200000 PV`
- Payment: `CPT PMT` = 1,199.10

### TI-30XS

- Payment: `200000 / ( ( 1 - 1.005 ^ neg 360 RT ) / .005 ) enter` = 1,199.10
