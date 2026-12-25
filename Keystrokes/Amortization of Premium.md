---
concept: "Amortization of Premium"
---

## How much of the third coupon of this bond is amortization of premium?

### BA II Plus

- Clear old values: `2nd FV`
- Periods and rate per period: `5 N 4 IY`
- Payment and amount at the end: `45 PMT 1000 FV`
- Price: `CPT PV` = 1,022.26
- Amortization, payment 3: `2nd PV 3 ENTER DN 3 ENTER`
- Premium amortized (PRN): `DN DN` = 4.44

### TI-30XS

- Premium amortized: `5 / 1.04 ^ 3 enter` = 4.44

## What is the amortization schedule of the bond above?

### BA II Plus

- Clear old values: `2nd FV`
- Periods and rate per period: `5 N 4 IY`
- Payment and amount at the end: `45 PMT 1000 FV`
- Price: `CPT PV` = 1,022.26
- Amortization, payment 1: `2nd PV 1 ENTER DN 1 ENTER`
- Book value after coupon 1: `DN` = 1,018.15
- Premium amortized (PRN): `DN` = 4.11
- Interest earned (INT): `DN` = 40.89
- Move on to coupon 2: `DN 2 ENTER DN 2 ENTER`
- Book value after coupon 2: `DN` = 1,013.88
- Premium amortized (PRN): `DN` = 4.27
- Interest earned (INT): `DN` = 40.73

### TI-30XS

- Price: `45 * ( 1 - 1.04 ^ neg 5 RT ) / .04 + 1000 / 1.04 ^ 5 enter` = 1,022.26
- Book value after coupon 1: `* 1.04 - 45 enter` = 1,018.15
- Book value after coupon 2: `* 1.04 - 45 enter` = 1,013.88
