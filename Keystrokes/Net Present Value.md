---
concept: "Net Present Value"
---

## A project costs $\$10{,}000$ today and returns $\$4{,}000$ at the end of each of the next 3 years. What is its net present value at 6%?

### BA II Plus

- Open the cash flows and clear them: `CF 2nd C`
- Cash flow at time 0: `10000 +/- ENTER`
- Each cash flow, then how many times it is paid: `DN 4000 ENTER DN 3 ENTER`
- Net present value at 6%: `NPV 6 ENTER DN CPT` = 692.05

### TI-30XS

- Net present value: `4000 * ( 1 - 1.06 ^ neg 3 RT ) / .06 - 10000 enter` = 692.05

## Which project has the higher net present value at 6%?

### BA II Plus

- Open the cash flows and clear them: `CF 2nd C`
- Cash flow at time 0: `10000 +/- ENTER`
- Each cash flow, then how many times it is paid: `DN 4000 ENTER DN 3 ENTER`
- Project A at 6%: `NPV 6 ENTER DN CPT` = 692.05
- Open the cash flows and clear them: `CF 2nd C`
- Cash flow at time 0: `10000 +/- ENTER`
- Each cash flow, then how many times it is paid: `DN 0 ENTER DN 2 ENTER DN 12500 ENTER DN`
- Project B at 6%: `NPV 6 ENTER DN CPT` = 495.24

### TI-30XS

- Project A: `4000 * ( 1 - 1.06 ^ neg 3 RT ) / .06 - 10000 enter` = 692.05
- Project B: `12500 / 1.06 ^ 3 RT - 10000 enter` = 495.24

## An investment pays out $\$10{,}000$ today and receives $\$6{,}000$ in one year and $\$5{,}500$ in two years. Is its yield rate above or below 8%?

### BA II Plus

- Open the cash flows and clear them: `CF 2nd C`
- Cash flow at time 0: `10000 +/- ENTER`
- Each later cash flow: `DN 6000 ENTER DN DN 5500 ENTER DN`
- Net present value at 8%: `NPV 8 ENTER DN CPT` = 270.92
- The yield rate itself: `IRR CPT` = 10%

### TI-30XS

- Net present value at 8%: `6000 / 1.08 + 5500 / 1.08 sq - 10000 enter` = 270.92
