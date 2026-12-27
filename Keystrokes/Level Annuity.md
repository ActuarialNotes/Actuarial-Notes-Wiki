---
concept: "Level Annuity"
---

## At $i = 5\%$, what are 4 yearly payments of $\$1{,}000$ worth at time 0, as an annuity-immediate and as an annuity-due?

### BA II Plus

- Clear old values: `2nd FV`
- Periods and rate per period: `4 N 5 IY`
- Payment: `1000 PMT`
- Annuity-immediate: `CPT PV` = 3,545.95
- Annuity-due: `* 1.05 =` = 3,723.25

### TI-30XS

- Annuity-immediate: `1000 * ( 1 - 1.05 ^ neg 4 RT ) / .05 enter` = 3,545.95
- Annuity-due: `* 1.05 enter` = 3,723.25

## A fund of $\$50{,}000$ earns $i = 4\%$ and pays $\$4{,}000$ at the end of each year. How many full payments can it make?

### BA II Plus

- Clear old values: `2nd FV`
- Rate per period: `4 IY`
- Amount now and payment: `50000 PV 4000 +/- PMT`
- Payments: `CPT N` = 17.67

### TI-30XS

- Payments: `neg ln 1 - .04 * 50000 / 4000 ) / ln 1.04 ) enter` = 17.67

## Ten yearly payments of $\$1{,}000$, the first in one year, cost $\$7{,}500$. What is the annual effective rate?

### BA II Plus

- Clear old values: `2nd FV`
- Periods: `10 N`
- Amount now and payment: `7500 +/- PV 1000 PMT`
- Annual effective rate: `CPT IY` = 5.604%

### TI-30XS

The TI-30XS has no key that solves for a rate. Try rates until the factor is 7.5.

- Factor at 5%: `( 1 - 1.05 ^ neg 10 RT ) / .05 enter` = 7.721735
- Factor at 6%: `( 1 - 1.06 ^ neg 10 RT ) / .06 enter` = 7.360087
