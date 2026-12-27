---
concept: "Asset-Liability Portfolio"
---

## What is the surplus at 5%, and at 6% after an immediate rise?

### BA II Plus

- Open the cash flows and clear them: `CF 2nd C`
- Each cash flow, then how many times it is paid: `DN 0 ENTER DN DN 3000 ENTER DN DN 0 ENTER DN 2 ENTER DN 7000 +/- ENTER DN DN 0 ENTER DN 2 ENTER DN 4500 ENTER DN`
- Surplus at 5%: `NPV 5 ENTER DN CPT` = 282.18
- Surplus at 6%: `UP 6 ENTER DN CPT` = 262.54

### TI-30XS

- Surplus at 5%: `3000 / 1.05 sq + 4500 / 1.05 ^ 8 RT - 7000 / 1.05 ^ 5 enter` = 282.18
- Surplus at 6%: `3000 / 1.06 sq + 4500 / 1.06 ^ 8 RT - 7000 / 1.06 ^ 5 enter` = 262.54

## What is the profit or loss when the liability is paid?

### BA II Plus

- Clear old values: `2nd FV`
- Periods and rate per period: `4 N 5 IY`
- Amount at the end: `10000 FV`
- Present value of the liability: `CPT PV` = 8,227.02
- The 2-year bond pays: `2 N CPT FV` = 9,070.29
- Reinvested for 2 years at 3%: `+/- PV 3 IY CPT FV` = 9,622.68
- Loss: `- 10000 =` = 377.32

### TI-30XS

- Present value of the liability: `10000 / 1.05 ^ 4 enter` = 8,227.02
- The 2-year bond pays: `* 1.05 sq enter` = 9,070.29
- Reinvested for 2 years at 3%: `* 1.03 sq enter` = 9,622.68
- Loss: `10000 - 2nd neg enter` = 377.32
