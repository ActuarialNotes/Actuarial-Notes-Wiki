---
concept: "Equation of Value"
---

## At 6%, what single payment at the end of year 3 replaces debts of $\$1{,}000$ due in 2 years and $\$2{,}000$ due in 5 years?

### BA II Plus

- Clear old values: `2nd FV`
- Periods and rate per period: `2 N 6 IY`
- Amount at the end: `2000 +/- FV`
- The 2,000, moved back to time 3: `CPT PV` = 1,779.99
- Add the 1,000 with one year of interest: `+ 1060 =` = 2,839.99

### TI-30XS

- Payment: `1000 * 1.06 + 2000 / 1.06 sq enter` = 2,839.99

## Does time 0 as the comparison date give the same payment for the two debts above?

### BA II Plus

- Open the cash flows and clear them: `CF 2nd C`
- Each cash flow, then how many times it is paid: `DN 0 ENTER DN DN 1000 ENTER DN DN 0 ENTER DN 2 ENTER DN 2000 ENTER DN`
- Both debts at time 0: `NPV 6 ENTER DN CPT` = 2,384.51
- Keep it in memory 1 and leave the worksheet: `STO 1 2nd CPT 2nd FV`
- Move it forward to time 3: `RCL 1 PV 3 N 6 IY CPT FV` = 2,839.99

### TI-30XS

- Both debts at time 0: `1000 / 1.06 sq + 2000 / 1.06 ^ 5 enter` = 2,384.51
- Move it forward to time 3: `* 1.06 ^ 3 enter` = 2,839.99

## What level deposit at the end of each year for 5 years, at 4%, accumulates to $\$10{,}000$ at the end of year 5?

### BA II Plus

- Clear old values: `2nd FV`
- Periods and rate per period: `5 N 4 IY`
- Amount at the end: `10000 FV`
- Deposit: `CPT PMT` = 1,846.27

### TI-30XS

- Deposit: `10000 * .04 / ( 1.04 ^ 5 RT - 1 ) enter` = 1,846.27

## How long until the two funds are equal?

### BA II Plus

- Clear old values: `2nd FV`
- Growth of A over B, as I/Y: `1.06 / 1.04 - 1 = * 100 = IY`
- Grow 1 to 1.2: `1 PV 1.2 +/- FV`
- Years: `CPT N` = 9.57

### TI-30XS

- Years: `ln 1.2 ) / ln 1.06 / 1.04 ) enter` = 9.57
