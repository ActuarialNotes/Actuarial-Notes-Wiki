---
concept: "Rate of Return"
---

## An insurer pays $\$10{,}000$ today for a note that returns $\$6{,}000$ in one year and $\$5{,}500$ in two years. What is its rate of return?

### BA II Plus

- Open the cash flows and clear them: `CF 2nd C`
- Cash flow at time 0: `10000 +/- ENTER`
- Each later cash flow: `DN 6000 ENTER DN DN 5500 ENTER DN`
- Rate of return: `IRR CPT` = 10%

### TI-30XS

- v, by the quadratic formula: `( neg 6000 + 2nd sq 6000 sq + 4 * 5500 * 10000 ) ) / 11000 enter` = 0.909091
- Rate of return: `2nd neg recip - 1 enter` = 10%

## An investment of $\$1{,}000$ is worth $\$1{,}500$ after 5 years. What is its annual effective rate of return?

### BA II Plus

- Clear old values: `2nd FV`
- Periods: `5 N`
- Amount now and amount at the end: `1000 +/- PV 1500 FV`
- Rate of return: `CPT IY` = 8.45%

### TI-30XS

- Rate of return: `1.5 ^ ( 1 / 5 ) RT - 1 enter` = 8.45%

## What are the fund's dollar-weighted and time-weighted rates of return for the year?

### BA II Plus

- Open the cash flows and clear them: `CF 2nd C`
- Cash flow at time 0: `100000 +/- ENTER`
- Each later cash flow: `DN 50000 +/- ENTER DN DN 160000 ENTER DN`
- Dollar-weighted rate for half a year: `IRR CPT`
- For the year: `/ 100 + 1 = sq - 1 =` = 8.03%

### TI-30XS

The TI-30XS has no key that solves for a rate. It does give the approximation and the time-weighted rate:

- Dollar-weighted, approximately: `10000 / ( 100000 + 50000 * .5 ) enter` = 8.00%
- Time-weighted: `120000 / 100000 * 160000 / 170000 - 1 enter` = 12.94%
