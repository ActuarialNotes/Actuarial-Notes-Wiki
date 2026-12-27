---
concept: "Accumulation of Discount"
---

## How much discount is accumulated in the third coupon of this bond?

### BA II Plus

- Clear old values: `2nd FV`
- Periods and rate per period: `5 N 5 IY`
- Payment and amount at the end: `45 PMT 1000 FV`
- Price: `CPT PV` = 978.35
- Amortization, payment 3: `2nd PV 3 ENTER DN 3 ENTER`
- Discount accumulated (PRN): `DN DN` = 4.32

### TI-30XS

- Discount accumulated: `5 / 1.05 ^ 3 enter` = 4.32

## What is the accumulation schedule of the bond above?

### BA II Plus

- Clear old values: `2nd FV`
- Periods and rate per period: `5 N 5 IY`
- Payment and amount at the end: `45 PMT 1000 FV`
- Price: `CPT PV` = 978.35
- Amortization, payment 1: `2nd PV 1 ENTER DN 1 ENTER`
- Book value after coupon 1: `DN` = 982.27
- Discount accumulated (PRN): `DN` = 3.92
- Interest earned (INT): `DN` = 48.92
- Move on to coupon 2: `DN 2 ENTER DN 2 ENTER`
- Book value after coupon 2: `DN` = 986.38
- Discount accumulated (PRN): `DN` = 4.11
- Interest earned (INT): `DN` = 49.11

### TI-30XS

- Price: `45 * ( 1 - 1.05 ^ neg 5 RT ) / .05 + 1000 / 1.05 ^ 5 enter` = 978.35
- Book value after coupon 1: `* 1.05 - 45 enter` = 982.27
- Book value after coupon 2: `* 1.05 - 45 enter` = 986.38
