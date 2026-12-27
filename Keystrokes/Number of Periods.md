---
concept: "Number of Periods"
---

## At an effective annual rate of 4%, how long does $\$2{,}000{,}000$ take to grow to $\$2{,}500{,}000$?

### BA II Plus

- Clear old values: `2nd FV`
- Rate per period: `4 IY`
- Amount now and amount at the end: `2000000 PV 2500000 +/- FV`
- Years: `CPT N` = 5.69

### TI-30XS

- Years: `ln 1.25 ) / ln 1.04 ) enter` = 5.69

## At 6% convertible monthly, how long does an amount take to double?

### BA II Plus

- Clear old values: `2nd FV`
- Rate per period: `.5 IY`
- Amount now and amount at the end: `1 PV 2 +/- FV`
- Months: `CPT N` = 138.98
- In years: `/ 12 =` = 11.58

### TI-30XS

- Months: `ln 2 ) / ln 1.005 ) enter` = 138.98
- In years: `/ 12 enter` = 11.58

## Deposits of $\$1{,}000$ are made at the end of each year into a fund earning 5%. How many deposits does the fund need to reach $\$10{,}000$?

### BA II Plus

- Clear old values: `2nd FV`
- Rate per period: `5 IY`
- Payment and amount at the end: `1000 PMT 10000 +/- FV`
- Deposits: `CPT N` = 8.31
- Fund after 8 deposits: `8 N CPT FV` = 9,549.11
- Fund after 9 deposits: `9 N CPT FV` = 11,026.56

### TI-30XS

- Deposits: `ln 1.5 ) / ln 1.05 ) enter` = 8.31
- Fund after 8 deposits: `1000 * ( 1.05 ^ 8 RT - 1 ) / .05 enter` = 9,549.11
- Fund after 9 deposits: `1000 * ( 1.05 ^ 9 RT - 1 ) / .05 enter` = 11,026.56
