---
concept: "Payment Amount"
---

## A $\$30{,}000$ loan is repaid by monthly payments over 5 years at 6% convertible monthly. What is the payment?

### BA II Plus

- Clear old values: `2nd FV`
- Periods and rate per period: `60 N .5 IY`
- Amount now: `30000 PV`
- Payment: `CPT PMT` = 579.98

### TI-30XS

- Payment: `30000 / ( ( 1 - 1.005 ^ neg 60 RT ) / .005 ) enter` = 579.98

## At 4%, what level amount at the start of each year for 20 years does $\$500{,}000$ buy?

### BA II Plus

- Payments at the start (BGN): `2nd PMT 2nd ENTER 2nd CPT`
- Clear old values: `2nd FV`
- Periods and rate per period: `20 N 4 IY`
- Amount now: `500000 PV`
- Payment: `CPT PMT` = 35,375.84
- Back to payments at the end (END): `2nd PMT 2nd ENTER 2nd CPT`

### TI-30XS

- Payment: `500000 / ( 1.04 * ( 1 - 1.04 ^ neg 20 RT ) / .04 ) enter` = 35,375.84

## At 5%, what deposit at the end of each year for 10 years accumulates to $\$50{,}000$?

### BA II Plus

- Clear old values: `2nd FV`
- Periods and rate per period: `10 N 5 IY`
- Amount at the end: `50000 FV`
- Deposit: `CPT PMT` = 3,975.23

### TI-30XS

- Deposit: `50000 / ( ( 1.05 ^ 10 RT - 1 ) / .05 ) enter` = 3,975.23

## For the $\$30{,}000$ loan above, how much of the 25th payment is interest and how much is principal?

### BA II Plus

- Clear old values: `2nd FV`
- Periods and rate per period: `60 N .5 IY`
- Amount now: `30000 PV`
- Payment: `CPT PMT` = 579.98
- Amortization, payment 25: `2nd PV 25 ENTER DN 25 ENTER`
- Principal: `DN DN` = 484.66
- Interest: `DN` = 95.32

### TI-30XS

- Payment, kept as x: `30000 / ( ( 1 - 1.005 ^ neg 60 RT ) / .005 ) sto var enter` = 579.98
- Principal: `var * 1.005 ^ neg 36 enter` = 484.66
- Interest: `var - 2nd neg enter` = 95.32

## In a level-payment loan at 5% a year, the 3rd payment repays $\$500$ of principal. How much principal does the 8th payment repay?

### BA II Plus

- Clear old values: `2nd FV`
- Periods and rate per period: `5 N 5 IY`
- Amount now: `500 PV`
- Principal in the 8th payment: `CPT FV` = 638.14

### TI-30XS

- Principal in the 8th payment: `500 * 1.05 ^ 5 enter` = 638.14

## After 24 payments on the $\$30{,}000$ loan, the remaining balance is spread over 48 more months at the same rate. What is the new payment?

### BA II Plus

- Clear old values: `2nd FV`
- Periods and rate per period: `60 N .5 IY`
- Amount now: `30000 PV`
- Old payment: `CPT PMT`
- Balance after 24 payments: `24 N CPT FV` = 19,064.66
- Spread it over 48 months: `+/- PV 0 FV 48 N CPT PMT` = 447.73

### TI-30XS

- Old payment: `30000 / ( ( 1 - 1.005 ^ neg 60 RT ) / .005 ) enter`
- Balance after 24 payments: `* ( 1 - 1.005 ^ neg 36 RT ) / .005 enter` = 19,064.66
- Spread it over 48 months: `/ ( ( 1 - 1.005 ^ neg 48 RT ) / .005 ) enter` = 447.73
