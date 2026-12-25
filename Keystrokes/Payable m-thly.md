---
concept: "Payable m-thly"
---

## At $i = 6\%$, what is $\$100$ at the end of each month for 10 years worth today?

### BA II Plus

- Clear old values: `2nd FV`
- Rate per month: `12 N 1 +/- PV 1.06 FV CPT IY` (The rate at which 1 grows to 1.06 in 12 periods)
- Ten years of 100 a month: `120 N 100 PMT 0 FV`
- Present value: `CPT PV` = 9,072.43

### TI-30XS

- Rate per month, kept as x: `1.06 ^ ( 1 / 12 ) RT - 1 sto var enter`
- Present value: `100 * ( 1 - 1.06 ^ neg 10 RT ) / var enter` = 9,072.43

## At $i = 5\%$, what is rent of $\$1{,}500$ at the start of each month for 5 years worth today?

### BA II Plus

- Payments at the start (BGN): `2nd PMT 2nd ENTER 2nd CPT`
- Clear old values: `2nd FV`
- Rate per month: `12 N 1 +/- PV 1.05 FV CPT IY` (The rate at which 1 grows to 1.05 in 12 periods)
- Five years of 1,500 a month: `60 N 1500 PMT 0 FV`
- Present value: `CPT PV` = 80,025.47
- Back to payments at the end (END): `2nd PMT 2nd ENTER 2nd CPT`

### TI-30XS

- Rate per month, kept as x: `1.05 ^ ( 1 / 12 ) RT - 1 sto var enter`
- Present value: `1500 * ( 1 + var ) * ( 1 - 1.05 ^ neg 5 RT ) / var enter` = 80,025.47

## $\$250$ is deposited at the end of each month for 10 years at $i = 6\%$. What is the fund just after the last deposit?

### BA II Plus

- Clear old values: `2nd FV`
- Rate per month: `12 N 1 +/- PV 1.06 FV CPT IY` (The rate at which 1 grows to 1.06 in 12 periods)
- Ten years of 250 a month: `120 N 0 PV 250 PMT`
- Fund: `CPT FV` = 40,618.36

### TI-30XS

- Rate per month, kept as x: `1.06 ^ ( 1 / 12 ) RT - 1 sto var enter`
- Fund: `250 * ( 1.06 ^ 10 RT - 1 ) / var enter` = 40,618.36

## At $i = 6\%$, what is $\$100$ at the end of each month for 10 years worth, valued at the monthly rate?

### BA II Plus

- Clear old values: `2nd FV`
- Rate per month: `12 N 1 +/- PV 1.06 FV CPT IY` = 0.486755% (The rate at which 1 grows to 1.06 in 12 periods)
- Ten years of 100 a month: `120 N 100 PMT 0 FV`
- Present value: `CPT PV` = 9,072.43

### TI-30XS

- Rate per month, kept as x: `1.06 ^ ( 1 / 12 ) RT - 1 sto var enter` = 0.486755%
- Present value: `100 * ( 1 - ( 1 + var ) ^ neg 120 RT ) / var enter` = 9,072.43
