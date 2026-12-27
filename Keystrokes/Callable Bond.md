---
concept: "Callable Bond"
---

## What is the most an investor can pay for this bond and be sure of the yield?

### BA II Plus

- Clear old values: `2nd FV`
- Periods and rate per period: `20 N 2.5 IY`
- Payment and amount at the end: `35 PMT 1000 FV`
- Called after 20 half-years: `CPT PV` = 1,155.89
- Held to maturity: `30 N CPT PV` = 1,209.30

### TI-30XS

- Called after 20 half-years: `35 * ( 1 - 1.025 ^ neg 20 RT ) / .025 + 1000 / 1.025 ^ 20 enter` = 1,155.89
- Held to maturity: `35 * ( 1 - 1.025 ^ neg 30 RT ) / .025 + 1000 / 1.025 ^ 30 enter` = 1,209.30

## What is the most an investor can pay for this bond and be sure of the yield?

### BA II Plus

- Clear old values: `2nd FV`
- Periods and rate per period: `10 N 1.5 IY`
- Payment and amount at the end: `2 PMT 109 FV`
- Called at 5 years: `CPT PV` = 112.37
- Called at 10 years: `20 N 104.5 FV CPT PV` = 111.93
- Held to maturity: `30 N 100 FV CPT PV` = 112.01

### TI-30XS

- Called at 5 years: `2 * ( 1 - 1.015 ^ neg 10 RT ) / .015 + 109 / 1.015 ^ 10 enter` = 112.37
- Called at 10 years: `2 * ( 1 - 1.015 ^ neg 20 RT ) / .015 + 104.5 / 1.015 ^ 20 enter` = 111.93
- Held to maturity: `2 * ( 1 - 1.015 ^ neg 30 RT ) / .015 + 100 / 1.015 ^ 30 enter` = 112.01
