---
concept: "Payment Period"
---

## A $\$300{,}000$ mortgage is repaid monthly over 25 years at 5% convertible semiannually. What is the monthly payment?

### BA II Plus

- Clear old values: `2nd FV`
- Rate per month: `6 N 1 +/- PV 1.025 FV CPT IY` (The rate at which 1 grows to 1.025 in 6 months)
- The mortgage: `300 N 300000 PV 0 FV`
- Payment: `CPT PMT` = 1,744.81

### TI-30XS

- Rate per month, kept as x: `1.025 ^ ( 1 / 6 ) RT - 1 sto var enter` = 0.0041239
- Payment: `300000 var / ( 1 - ( 1 + var ) ^ neg 300 RT ) enter` = 1,744.81

## At 6%, what is the present value of $\$1{,}000$ at the end of every 5 years for 30 years, and of the same payments forever?

### BA II Plus

- Clear old values: `2nd FV`
- Periods and rate per period: `5 N 6 IY`
- Amount now: `1 +/- PV`
- Rate for 5 years, as I/Y: `CPT FV - 1 = * 100 = IY`
- Six payments of 1,000: `6 N 1000 PMT 0 FV CPT PV` = 2,441.83
- The same payments forever: `1000 / RCL IY * 100 =` = 2,956.61

### TI-30XS

- Rate for 5 years, kept as x: `1.06 ^ 5 RT - 1 sto var enter` = 0.338226
- Six payments of 1,000: `1000 * ( 1 - ( 1 + var ) ^ neg 6 RT ) / var enter` = 2,441.83
- The same payments forever: `1000 / var enter` = 2,956.61

## At an effective annual rate of 8%, what is the present value of $\$1{,}200$ a year for 10 years, paid in monthly instalments of $\$100$ at the end of each month?

### BA II Plus

- Clear old values: `2nd FV`
- Rate per month: `12 N 1 +/- PV 1.08 FV CPT IY` (The rate at which 1 grows to 1.08 in 12 periods)
- Ten years of 100 a month: `120 N 100 PMT 0 FV`
- Present value: `CPT PV` = 8,343.24

### TI-30XS

- Rate per month, kept as x: `1.08 ^ ( 1 / 12 ) RT - 1 sto var enter` = 0.0064340
- Present value: `100 * ( 1 - 1.08 ^ neg 10 RT ) / var enter` = 8,343.24

## A $\$10{,}000$ loan is repaid by 60 monthly payments of $\$200$ at the end of each month. What are the monthly rate and the annual effective rate?

### BA II Plus

- Clear old values: `2nd FV`
- Periods: `60 N`
- Amount now and payment: `10000 PV 200 +/- PMT`
- Rate per month: `CPT IY`
- Nominal rate: `* 12 =` = 7.42%
- Keep it in memory 1: `STO 1`
- Convert it: `2nd 2 RCL 1 ENTER DN DN 12 ENTER`
- Effective rate: `UP CPT` = 7.68%

### TI-30XS

The TI-30XS has no key that solves for a rate. With the monthly rate of 0.0061834:

- Nominal rate: `12 * .0061834 enter` = 7.42%
- Effective rate: `1.0061834 ^ 12 RT - 1 enter` = 7.68%
