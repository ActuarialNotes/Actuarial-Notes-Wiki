---
concept: "Outstanding Balance"
---

## A $\$20{,}000$ loan is repaid by 6 level annual payments at $i = 8\%$. What is the outstanding balance just after the 3rd payment?

### BA II Plus

- Clear old values: `2nd FV`
- Periods and rate per period: `6 N 8 IY`
- Amount now: `20000 PV`
- Payment: `CPT PMT` = 4,326.3077
- Three payments left: `3 N CPT PV` = 11,149.31

### TI-30XS

- Payment: `20000 / ( ( 1 - 1.08 ^ neg 6 RT ) / .08 ) enter` = 4,326.3077
- Three payments left: `* ( 1 - 1.08 ^ neg 3 RT ) / .08 enter` = 11,149.31

## A $\$20{,}000$ loan is repaid by 6 level annual payments of $\$4{,}326.3077$ at $i = 8\%$. What is the outstanding balance just after the 3rd payment, by the retrospective method?

### BA II Plus

- Clear old values: `2nd FV`
- Periods and rate per period: `3 N 8 IY`
- Amount now and payment: `20000 PV 4326.3077 +/- PMT`
- Outstanding balance: `CPT FV` = 11,149.31

### TI-30XS

- Outstanding balance: `20000 * 1.08 ^ 3 RT - 4326.3077 * ( 1.08 ^ 3 RT - 1 ) / .08 enter` = 11,149.31

## How much is owed just after the 3rd payment?

### BA II Plus

- Open the cash flows and clear them: `CF 2nd C`
- Each cash flow, then how many times it is paid: `DN 1000 ENTER DN 2 ENTER DN 2000 ENTER DN 5 ENTER`
- Balance after the 3rd payment: `NPV 6 ENTER DN CPT` = 9,331.37
- Loan amount: five of the 1,000s: `CF DN DN 5 ENTER NPV DN CPT` = 10,507.81

### TI-30XS

- Balance after the 3rd payment: `1000 * ( 1 - 1.06 ^ neg 2 RT ) / .06 + 2000 * ( 1 - 1.06 ^ neg 5 RT ) / .06 / 1.06 sq enter` = 9,331.37
