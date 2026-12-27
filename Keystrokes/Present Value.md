---
concept: "Present Value"
---

## At an effective annual rate of 7%, what is the present value of $\$5{,}000$ due in 6 years?

### BA II Plus

- Clear old values: `2nd FV`
- Periods and rate per period: `6 N 7 IY`
- Amount at the end: `5000 FV`
- Present value: `CPT PV` = 3,331.71

### TI-30XS

- Present value: `5000 / 1.07 ^ 6 enter` = 3,331.71

## At $i = 5\%$, what is the present value of $\$1{,}000$ at the end of years 1 and 2 and $\$3{,}000$ at the end of year 4?

### BA II Plus

- Open the cash flows and clear them: `CF 2nd C`
- Each cash flow, then how many times it is paid: `DN 1000 ENTER DN 2 ENTER DN 0 ENTER DN DN 3000 ENTER DN`
- Present value at 5%: `NPV 5 ENTER DN CPT` = 4,327.52

### TI-30XS

- Present value: `1000 / 1.05 + 1000 / 1.05 sq + 3000 / 1.05 ^ 4 enter` = 4,327.52

## A payment of $\$1{,}000$ is due in 10 years. At $i = 5\%$, how fast does its present value change as $i$ rises?

### BA II Plus

- Clear old values: `2nd FV`
- Periods and rate per period: `10 N 5 IY`
- Amount at the end: `1000 FV`
- Present value at 5%: `CPT PV` = 613.91
- Change only the rate, to 6%: `6 IY CPT PV` = 558.39

### TI-30XS

- Present value at 5%: `1000 / 1.05 ^ 10 enter` = 613.91
- Present value at 6%: `1000 / 1.06 ^ 10 enter` = 558.39

## What is the price of a 10-year zero-coupon bond with face amount $\$1{,}000$, at a yield rate of 4%?

### BA II Plus

- Clear old values: `2nd FV`
- Periods and rate per period: `10 N 4 IY`
- Amount at the end: `1000 FV`
- Price: `CPT PV` = 675.56

### TI-30XS

- Price: `1000 / 1.04 ^ 10 enter` = 675.56
