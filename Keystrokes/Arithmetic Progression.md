---
concept: "Arithmetic Progression"
---

## At $i = 6\%$, what is the present value of $\$100$, $\$200$, $\$300$, $\$400$ and $\$500$ paid at the end of years 1 to 5?

### BA II Plus

- Clear old values: `2nd FV`
- Periods and rate per period: `5 N 6 IY`
- Payment of P + Q/i: `100 / .06 + 100 = PMT`
- Final amount of −nQ/i: `100 / .06 * 5 = +/- FV`
- Present value: `CPT PV` = 1,214.69

### TI-30XS

- Level annuity of 1: `( 1 - 1.06 ^ neg 5 RT ) / .06 sto var enter` = 4.212364
- Present value: `100 var + 100 * ( var - 5 / 1.06 ^ 5 RT ) / .06 enter` = 1,214.69

## At 5%, what is the present value of a lease paying $\$1{,}000$ at the end of year 1 and $\$50$ more each year, for 10 payments?

### BA II Plus

- Clear old values: `2nd FV`
- Periods and rate per period: `10 N 5 IY`
- Payment of P + Q/i: `50 / .05 + 1000 = PMT`
- Final amount of −nQ/i: `50 / .05 * 10 = +/- FV`
- Present value: `CPT PV` = 9,304.34

### TI-30XS

- Level annuity of 1: `( 1 - 1.05 ^ neg 10 RT ) / .05 sto var enter` = 7.721735
- Present value: `1000 var + 50 * ( var - 10 / 1.05 ^ 10 RT ) / .05 enter` = 9,304.34

## At 4%, what do payments of $\$100$, $\$150$, $\$200$, $\$250$ and $\$300$ at the end of years 1 to 5 accumulate to at time 5?

### BA II Plus

- Clear old values: `2nd FV`
- Periods and rate per period: `5 N 4 IY`
- Payment of P + Q/i: `50 / .04 + 100 = +/- PMT`
- Accumulated value: `CPT FV - 6250 =` = 1,062.04 (Less nQ/i, which is 5 × 50/0.04 = 6,250)

### TI-30XS

- Level annuity of 1: `( 1.04 ^ 5 RT - 1 ) / .04 sto var enter` = 5.416323
- Accumulated value: `100 var + 50 * ( var - 5 ) / .04 enter` = 1,062.04
