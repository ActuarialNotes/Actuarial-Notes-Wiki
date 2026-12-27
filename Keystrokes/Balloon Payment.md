---
concept: "Balloon Payment"
---

## A $\$10{,}000$ loan at $i = 8\%$ is repaid by payments of $\$1{,}500$ a year for as long as necessary, with a balloon payment. What is the balloon payment?

### BA II Plus

- Clear old values: `2nd FV`
- Rate per period: `8 IY`
- Amount now and payment: `10000 PV 1500 +/- PMT`
- Payments: `CPT N` = 9.90
- Balance after 9 payments: `9 N CPT FV` = 1,258.71
- Add the 9th payment: `- 1500 =` = 2,758.71

### TI-30XS

- Payments: `neg ln 1 - .08 * 10000 / 1500 ) / ln 1.08 ) enter` = 9.90
- Balance after 9 payments: `10000 * 1.08 ^ 9 RT - 1500 * ( 1.08 ^ 9 RT - 1 ) / .08 enter` = 1,258.71
- Add the 9th payment: `+ 1500 enter` = 2,758.71

## What is the balloon payment on this loan?

### BA II Plus

- Clear old values: `2nd FV`
- Periods and rate per period: `9 N 8 IY`
- Amount now and payment: `10000 PV 1200 +/- PMT`
- Balance after 9 payments: `CPT FV` = 5,004.98
- Balloon payment: `* 1.08 =` = 5,405.38

### TI-30XS

- Balance after 9 payments: `10000 * 1.08 ^ 9 RT - 1200 * ( 1.08 ^ 9 RT - 1 ) / .08 enter` = 5,004.98
- Balloon payment: `* 1.08 enter` = 5,405.38
