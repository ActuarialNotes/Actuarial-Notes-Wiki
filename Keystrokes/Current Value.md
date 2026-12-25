---
concept: "Current Value"
---

## At an effective annual rate of 5%, what is the current value at time 2 of $\$1{,}000$ paid at time 0 and $\$1{,}000$ paid at time 4?

### BA II Plus

- Clear old values: `2nd FV`
- Periods and rate per period: `2 N 5 IY`
- Amount now: `1000 PV`
- Time 0 payment, moved to time 2: `CPT FV` = 1,102.50
- Keep it in memory 1: `STO 1`
- Time 4 payment, moved to time 2: `1000 FV CPT PV` = 907.03
- Add the two: `+ RCL 1 =` = 2,009.53

### TI-30XS

- Current value: `1000 * 1.05 sq + 1000 / 1.05 sq enter` = 2,009.53
