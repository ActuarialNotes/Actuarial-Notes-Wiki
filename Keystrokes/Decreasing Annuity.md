---
concept: "Decreasing Annuity"
---

## At 6%, what is the present value of $\$500$, $\$400$, $\$300$, $\$200$ and $\$100$ paid at the ends of years 1 to 5?

### BA II Plus

- Open the cash flows and clear them: `CF 2nd C`
- Each later cash flow: `DN 500 ENTER DN DN 400 ENTER DN DN 300 ENTER DN DN 200 ENTER DN DN 100 ENTER DN`
- Present value at 6%: `NPV 6 ENTER DN CPT` = 1,312.73

### TI-30XS

- Present value: `100 * ( 5 - ( 1 - 1.06 ^ neg 5 RT ) / .06 ) / .06 enter` = 1,312.73

## At 6%, what is the value at time 5 of $\$500$, $\$400$, $\$300$, $\$200$ and $\$100$ paid at times 1 to 5?

### BA II Plus

- Open the cash flows and clear them: `CF 2nd C`
- Each later cash flow: `DN 500 ENTER DN DN 400 ENTER DN DN 300 ENTER DN DN 200 ENTER DN DN 100 ENTER DN`
- Value at time 0: `NPV 6 ENTER DN CPT`
- Keep it in memory 1 and leave the worksheet: `STO 1 2nd CPT 2nd FV`
- Move it forward to time 5: `RCL 1 PV 5 N 6 IY CPT FV` = 1,756.72

### TI-30XS

- Value at time 5: `100 * ( 5 * 1.06 ^ 5 RT - ( 1.06 ^ 5 RT - 1 ) / .06 ) / .06 enter` = 1,756.72

## At 5%, what is the present value of 10 annual payments that start at $\$1{,}200$ at the end of year 1 and decrease by $\$100$ a year?

### BA II Plus

- Clear old values: `2nd FV`
- Periods and rate per period: `10 N 5 IY`
- Payment of P − Q/i: `100 / .05 = +/- + 1200 = PMT`
- Final amount of nQ/i: `100 / .05 * 10 = FV`
- Present value: `CPT PV` = 6,100.88

### TI-30XS

- Level annuity of 1: `( 1 - 1.05 ^ neg 10 RT ) / .05 sto var enter` = 7.721735
- Present value: `200 var + 100 * ( 10 - var ) / .05 enter` = 6,100.88

## At 5%, what is $(Ia)_{\overline{10}|} + (Da)_{\overline{10}|}$?

### BA II Plus

- Clear old values: `2nd FV`
- Periods and rate per period: `10 N 5 IY`
- Payment: `11 PMT`
- Sum: `CPT PV` = 84.939

### TI-30XS

- Sum: `11 * ( 1 - 1.05 ^ neg 10 RT ) / .05 enter` = 84.939
