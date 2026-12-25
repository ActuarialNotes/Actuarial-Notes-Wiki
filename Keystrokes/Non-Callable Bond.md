---
concept: "Non-Callable Bond"
---

## What is this bond's price if it is non-callable, and if it is callable?

### BA II Plus

- Clear old values: `2nd FV`
- Periods and rate per period: `30 N 2.5 IY`
- Payment and amount at the end: `35 PMT 1000 FV`
- Non-callable: `CPT PV` = 1,209.30
- Called after 20 half-years: `20 N CPT PV` = 1,155.89

### TI-30XS

- Non-callable: `35 * ( 1 - 1.025 ^ neg 30 RT ) / .025 + 1000 / 1.025 ^ 30 enter` = 1,209.30
- Called after 20 half-years: `35 * ( 1 - 1.025 ^ neg 20 RT ) / .025 + 1000 / 1.025 ^ 20 enter` = 1,155.89
