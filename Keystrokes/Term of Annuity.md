---
concept: "Term of Annuity"
---

## How many payments of $\$1{,}500$ at the end of each year repay a $\$10{,}000$ loan at 6%?

### BA II Plus

- Clear old values: `2nd FV`
- Rate per period: `6 IY`
- Amount now and payment: `10000 PV 1500 +/- PMT`
- Payments: `CPT N` = 8.77

### TI-30XS

- Payments: `neg ln 1 - .06 * 10000 / 1500 ) / ln 1.06 ) enter` = 8.77

## At 0.5% a month, how many monthly deposits of $\$200$ at the end of each month are needed to reach $\$10{,}000$?

### BA II Plus

- Clear old values: `2nd FV`
- Rate per period: `.5 IY`
- Payment and amount at the end: `200 PMT 10000 +/- FV`
- Deposits: `CPT N` = 44.74

### TI-30XS

- Deposits: `ln 1 + .005 * 10000 / 200 ) / ln 1.005 ) enter` = 44.74

## A $\$10{,}000$ loan at 6% is repaid by $\$1{,}500$ at the end of each year for as long as needed. What is the drop payment, and what would the balloon payment be?

### BA II Plus

- Clear old values: `2nd FV`
- Rate per period: `6 IY`
- Amount now and payment: `10000 PV 1500 +/- PMT`
- Payments: `CPT N` = 8.77
- Balance after 8 payments: `8 N CPT FV` = 1,092.28
- Drop payment: `* 1.06 =` = 1,157.82
- Balloon payment: `RCL FV - 1500 =` = 2,592.28

### TI-30XS

- Payments: `neg ln 1 - .06 * 10000 / 1500 ) / ln 1.06 ) enter` = 8.77
- Balance after 8 payments: `10000 * 1.06 ^ 8 RT - 1500 * ( 1.06 ^ 8 RT - 1 ) / .06 enter` = 1,092.28
- Drop payment: `* 1.06 enter` = 1,157.82
