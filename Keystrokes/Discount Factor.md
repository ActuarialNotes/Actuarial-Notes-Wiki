---
concept: "Discount Factor"
---

## At 4% a year, what is the present value of $\$10{,}000$ due in 5 years?

### BA II Plus

- Clear old values: `2nd FV`
- Periods and rate per period: `5 N 4 IY`
- Amount at the end: `10000 FV`
- Present value: `CPT PV` = 8,219.27

### TI-30XS

- Present value: `10000 / 1.04 ^ 5 enter` = 8,219.27

## At 6% a year, how long until the present value of a payment is half of it?

### BA II Plus

- Clear old values: `2nd FV`
- Rate per period: `6 IY`
- Amount now and amount at the end: `.5 PV 1 +/- FV`
- Years: `CPT N` = 11.90

### TI-30XS

- Years: `neg ln .5 ) / ln 1.06 ) enter` = 11.90

## The discount factor for 10 years is $v^{10} = 0.6$. What is the annual effective rate?

### BA II Plus

- Clear old values: `2nd FV`
- Periods: `10 N`
- Amount now and amount at the end: `.6 PV 1 +/- FV`
- Annual effective rate: `CPT IY` = 5.24%

### TI-30XS

- Annual effective rate: `.6 ^ neg ( 1 / 10 ) RT - 1 enter` = 5.24%
