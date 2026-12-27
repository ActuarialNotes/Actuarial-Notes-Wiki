---
concept: "Duration Matching"
---

## How much should be invested in each bond, and what is each bond's face amount?

### BA II Plus

- Clear old values: `2nd FV`
- Periods and rate per period: `5 N 6 IY`
- Amount at the end: `10000 FV`
- Liability’s present value: `CPT PV` = 7,472.58
- Keep it in memory 1: `STO 1`
- In the 3-year bond: `* 5 / 7 =` = 5,337.56
- Its face amount: `PV 3 N CPT FV` = 6,357.12
- In the 10-year bond: `RCL 1 * 2 / 7 =` = 2,135.02
- Its face amount: `PV 10 N CPT FV` = 3,823.50

### TI-30XS

- Liability’s present value, kept as x: `10000 / 1.06 ^ 5 RT sto var enter` = 7,472.58
- In the 3-year bond: `var * 5 / 7 enter` = 5,337.56
- Its face amount: `* 1.06 ^ 3 enter` = 6,357.12
- In the 10-year bond: `var * 2 / 7 enter` = 2,135.02
- Its face amount: `* 1.06 ^ 10 enter` = 3,823.50
