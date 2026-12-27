---
concept: "Refinancing"
---

## What is the new payment, and how much of the first new payment is interest?

### BA II Plus

- Clear old values: `2nd FV`
- Periods and rate per period: `20 N 7 IY`
- Amount now: `250000 PV`
- Old payment: `CPT PMT` = 23,598.23
- Balance with 12 payments left: `12 N CPT PV` = 187,433.35
- New payment at 5%: `5 IY CPT PMT` = 21,147.24
- Amortization, payment 1: `2nd PV 1 ENTER DN 1 ENTER`
- Interest in the first new payment: `DN DN DN` = 9,371.67

### TI-30XS

- Old payment: `250000 / ( ( 1 - 1.07 ^ neg 20 RT ) / .07 ) enter` = 23,598.23
- Balance with 12 payments left, kept as x: `* ( 1 - 1.07 ^ neg 12 RT ) / .07 sto var enter` = 187,433.35
- New payment at 5%: `var / ( ( 1 - 1.05 ^ neg 12 RT ) / .05 ) enter` = 21,147.24
- Interest in the first new payment: `.05 var enter` = 9,371.67

## How many payments are made in all if the borrower above keeps paying $\$23{,}598.23$ a year after refinancing at 5%?

### BA II Plus

- Clear old values: `2nd FV`
- Rate per period: `5 IY`
- Amount now and payment: `187433.35 PV 23598.23 +/- PMT`
- Payments: `CPT N` = 10.37

### TI-30XS

- Payments: `neg ln 1 - .05 * 187433.35 / 23598.23 ) / ln 1.05 ) enter` = 10.37
