---
concept: "Convertible m-thly"
---

## At 7% convertible semiannually, what is the present value of $\$8{,}000$ due in 5 years, and at 7% payable in advance and convertible semiannually?

### BA II Plus

- Clear old values: `2nd FV`
- Periods and rate per period: `10 N 3.5 IY`
- Amount at the end: `8000 FV`
- At 7% convertible semiannually: `CPT PV` = 5,671.35
- Change to a discount rate: `10 +/- N 3.5 +/- IY` (A minus sign on both N and I/Y discounts at a rate of discount)
- At 7% payable in advance: `CPT PV` = 5,602.26

### TI-30XS

- At 7% convertible semiannually: `8000 / 1.035 ^ 10 enter` = 5,671.35
- At 7% payable in advance: `8000 * .965 ^ 10 enter` = 5,602.26

## Payments are monthly, and the rate is 8% convertible quarterly. What is the effective rate per month?

### BA II Plus

- Clear old values: `2nd FV`
- Periods: `3 N`
- Amount now and amount at the end: `1 PV 1.02 +/- FV`
- Rate per month: `CPT IY` = 0.6623%

### TI-30XS

- Rate per month: `1.02 ^ ( 1 / 3 ) RT - 1 enter` = 0.6623%
