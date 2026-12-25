---
concept: "Arithmetic Increasing Annuity"
---

## At 6%, what is the present value of $\$100$, $\$200$, $\$300$, $\$400$ and $\$500$ paid at the ends of years 1 to 5?

### BA II Plus

- Open the cash flows and clear them: `CF 2nd C`
- Each later cash flow: `DN 100 ENTER DN DN 200 ENTER DN DN 300 ENTER DN DN 400 ENTER DN DN 500 ENTER DN`
- Present value at 6%: `NPV 6 ENTER DN CPT` = 1,214.69

### TI-30XS

- Present value: `100 * ( 1.06 * ( 1 - 1.06 ^ neg 5 RT ) / .06 - 5 / 1.06 ^ 5 RT ) / .06 enter` = 1,214.69

## At 6%, what is the value at time 5 of $\$100$, $\$200$, $\$300$, $\$400$ and $\$500$ paid at times 1 to 5?

### BA II Plus

- Open the cash flows and clear them: `CF 2nd C`
- Each later cash flow: `DN 100 ENTER DN DN 200 ENTER DN DN 300 ENTER DN DN 400 ENTER DN DN 500 ENTER DN`
- Value at time 0: `NPV 6 ENTER DN CPT` = 1,214.69
- Keep it in memory 1 and leave the worksheet: `STO 1 2nd CPT 2nd FV`
- Move it forward to time 5: `RCL 1 PV 5 N 6 IY CPT FV` = 1,625.53

### TI-30XS

- Value at time 5: `100 * ( 1.06 * ( 1.06 ^ 5 RT - 1 ) / .06 - 5 ) / .06 enter` = 1,625.53

## At 5%, what is the present value of 10 annual payments that start at $\$200$ at the end of year 1 and increase by $\$50$ a year?

### BA II Plus

- Clear old values: `2nd FV`
- Periods and rate per period: `10 N 5 IY`
- Payment of P + Q/i: `50 / .05 + 200 = PMT`
- Final amount of −nQ/i: `50 / .05 * 10 = +/- FV`
- Present value: `CPT PV` = 3,126.95

### TI-30XS

- Level annuity of 1: `( 1 - 1.05 ^ neg 10 RT ) / .05 sto var enter` = 7.721735
- Present value: `200 var + 50 * ( var - 10 / 1.05 ^ 10 RT ) / .05 enter` = 3,126.95

## At 5%, what is the present value of $\$10$, $\$20$, $\$30$ and $\$40$ paid at times 0, 1, 2 and 3?

### BA II Plus

- Open the cash flows and clear them: `CF 2nd C`
- Cash flow at time 0: `10 ENTER`
- Each later cash flow: `DN 20 ENTER DN DN 30 ENTER DN DN 40 ENTER DN`
- Present value at 5%: `NPV 5 ENTER DN CPT` = 90.81

### TI-30XS

- Present value: `10 + 20 / 1.05 + 30 / 1.05 sq + 40 / 1.05 ^ 3 enter` = 90.81

## At 10%, what is $(Ia)_{\overline{3}|}$ found as a sum of level annuities?

### BA II Plus

- Open the cash flows and clear them: `CF 2nd C`
- Each later cash flow: `DN 1 ENTER DN DN 2 ENTER DN DN 3 ENTER DN`
- Present value at 10%: `NPV 10 ENTER DN CPT` = 4.815928

### TI-30XS

- Present value: `1 / 1.1 + 2 / 1.1 sq + 3 / 1.1 ^ 3 enter` = 4.815928
