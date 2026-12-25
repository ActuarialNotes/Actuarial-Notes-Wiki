---
concept: "Redemption Value"
---

## What is the price of this bond at a yield rate of 5% effective?

### BA II Plus

- Clear old values: `2nd FV`
- Yield per half-year: `2 N 1 +/- PV 1.05 FV CPT IY` = 2.4695% (The rate at which 1 grows to 1.05 in 2 half-years)
- The bond: `30 N 30 PMT 1050 FV`
- Price: `CPT PV` = 1,135.54

### TI-30XS

- Yield per half-year, kept as x: `1.05 ^ ( 1 / 2 ) RT - 1 sto var enter` = 2.4695%
- Price: `30 * ( 1 - ( 1 + var ) ^ neg 30 RT ) / var + 1050 / 1.05 ^ 15 enter` = 1,135.54
