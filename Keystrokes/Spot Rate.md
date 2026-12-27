---
concept: "Spot Rate"
---

## A zero-coupon bond paying $\$1$ in 3 years costs $\$0.85$. What is the 3-year spot rate?

### BA II Plus

- Clear old values: `2nd FV`
- Periods: `3 N`
- Amount now and amount at the end: `.85 +/- PV 1 FV`
- Spot rate: `CPT IY` = 5.567%

### TI-30XS

- Spot rate: `.85 ^ neg ( 1 / 3 ) RT - 1 enter` = 5.567%

## The one-year forward rates are $f_0 = 4\%$, $f_1 = 5\%$ and $f_2 = 6\%$. What is the 3-year spot rate?

### BA II Plus

- Clear old values: `2nd FV`
- Accumulation factor, as the amount at the end: `1.04 * 1.05 * 1.06 = FV` = 1.15752
- From 1 in 3 years: `3 N 1 +/- PV`
- Spot rate: `CPT IY` = 4.997%

### TI-30XS

- Accumulation factor: `1.04 * 1.05 * 1.06 enter` = 1.15752
- Spot rate: `2nd neg ^ ( 1 / 3 ) RT - 1 enter` = 4.997%
