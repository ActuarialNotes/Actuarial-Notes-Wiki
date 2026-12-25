---
concept: "Accumulated Value"
---

## At 5% a year, what is the accumulated value at time 4 of $\$800$ paid at time 2?

### BA II Plus

- Clear old values: `2nd FV`
- Periods and rate per period: `2 N 5 IY`
- Amount now: `800 PV`
- Accumulated value: `CPT FV` = 882.00

### TI-30XS

- Accumulated value: `800 * 1.05 sq enter` = 882.00

## At 5% a year, what is the accumulated value at time 4 of $\$500$ paid at time 0 and $\$800$ paid at time 2?

### BA II Plus

- Clear old values: `2nd FV`
- Periods and rate per period: `4 N 5 IY`
- Amount now: `500 PV`
- The 500 at time 4: `CPT FV` = 607.75
- Keep it in memory 1: `STO 1`
- The 800 at time 4: `2 N 800 PV CPT FV` = 882.00
- Add the two: `+ RCL 1 =` = 1,489.75

### TI-30XS

- Accumulated value: `500 * 1.05 ^ 4 RT + 800 * 1.05 sq enter` = 1,489.75

## How much must be deposited at times 0, 1 and 2, at 6% a year, to have $\$10{,}000$ at time 3?

### BA II Plus

- Payments at the start (BGN): `2nd PMT 2nd ENTER 2nd CPT`
- Clear old values: `2nd FV`
- Periods and rate per period: `3 N 6 IY`
- Amount at the end: `10000 FV`
- Deposit: `CPT PMT` = 2,963.30
- Back to payments at the end (END): `2nd PMT 2nd ENTER 2nd CPT`

### TI-30XS

- Deposit: `10000 / ( 1.06 ^ 3 RT + 1.06 sq + 1.06 ) enter` = 2,963.30

## $\$1{,}000$ is deposited at time 0 at 5% a year, and $\$300$ is withdrawn at time 2. What is the fund worth at time 5?

### BA II Plus

- Clear old values: `2nd FV`
- Periods and rate per period: `2 N 5 IY`
- Amount now: `1000 +/- PV`
- Fund at time 2: `CPT FV` = 1,102.50
- Take out 300: `- 300 =` = 802.50
- Put it back in and grow it 3 more years: `+/- PV 3 N CPT FV` = 928.99

### TI-30XS

- Balance after the withdrawal: `1000 * 1.05 sq - 300 enter` = 802.50
- Fund at time 5: `* 1.05 ^ 3 enter` = 928.99 (A line that starts with × carries on from the last answer)

## $\$100$ is received at the end of each of 3 years and reinvested at 4%. What is the accumulated value at time 3?

### BA II Plus

- Clear old values: `2nd FV`
- Periods and rate per period: `3 N 4 IY`
- Payment: `100 PMT`
- Accumulated value: `CPT FV` = 312.16

### TI-30XS

- Accumulated value: `100 * ( 1.04 ^ 3 RT - 1 ) / .04 enter` = 312.16
