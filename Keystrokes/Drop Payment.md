---
concept: "Drop Payment"
---

## A $\$5{,}000$ loan at $i = 8\%$ is repaid by payments of $\$900$ a year for as long as necessary, then a drop payment. What is the drop payment?

### BA II Plus

- Clear old values: `2nd FV`
- Rate per period: `8 IY`
- Amount now and payment: `5000 PV 900 +/- PMT`
- Payments: `CPT N` = 7.64
- Balance after 7 payments: `7 N CPT FV` = 538.60
- Drop payment: `* 1.08 =` = 581.69

### TI-30XS

- Payments: `neg ln 1 - .08 * 5000 / 900 ) / ln 1.08 ) enter` = 7.64
- Balance after 7 payments: `5000 * 1.08 ^ 7 RT - 900 * ( 1.08 ^ 7 RT - 1 ) / .08 enter` = 538.60
- Drop payment: `* 1.08 enter` = 581.69

## A $\$10{,}000$ loan at $i = 5\%$ is repaid by $\$1{,}500$ at the start of each year for as long as necessary, then a drop payment. What is the drop payment?

### BA II Plus

- Payments at the start (BGN): `2nd PMT 2nd ENTER 2nd CPT`
- Clear old values: `2nd FV`
- Rate per period: `5 IY`
- Amount now and payment: `10000 PV 1500 +/- PMT`
- Payments: `CPT N` = 7.83
- Drop payment at time 7: `7 N CPT FV` = 1,247.34
- Back to payments at the end (END): `2nd PMT 2nd ENTER 2nd CPT`

### TI-30XS

- Payments: `neg ln 1 - 10000 * .05 / 1.05 / 1500 ) / ln 1.05 ) enter` = 7.83
- Owed at time 0 after 7 payments: `10000 - 1500 * 1.05 * ( 1 - 1.05 ^ neg 7 RT ) / .05 enter` = 886.46
- Drop payment at time 7: `* 1.05 ^ 7 enter` = 1,247.34
