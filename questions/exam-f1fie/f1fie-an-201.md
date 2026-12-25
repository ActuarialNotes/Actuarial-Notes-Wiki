---
id: "f1fie-an-201"
exam: "Exam F1FIE"
topic: "Par Yield Curve"
learning_objective: "Fixed-income securities"
difficulty: medium
type: multi-part
bloom: apply
wiki_link:
  - Concepts/Par+Yield+Curve
  - Concepts/Spot+Rate
  - Concepts/Forward+Rate
  - Concepts/Yield+Curve
points: 7
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-25
  last_checked_by: agent:validate-v1
  content_hash: sha256:5f6659b98da174e9e89b941e3d683eb605fe1637f0e96082d2d0bf93ff33b414
  sources:
    - "Bolder and Stréliski, Yield Curve Modelling at the Bank of Canada (Technical Report No. 84), appendix A.4, B and C, sha256:29283e33b09704365847960518a01786944008795ba2a3a76956d664d35130fe — https://oar-rao.bank-banque-canada.ca/record/1138/files/tr84.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-f1fie/f1fie-an-201.md
---

A life insurer values its bonds against the Government of Canada par yield curve. The par yields for bonds with annual coupons are:

| Term (years) | 1 | 2 | 3 |
| :--- | ---: | ---: | ---: |
| Par yield | 3.20% | 3.60% | 3.90% |

## Part a (3 points)

Calculate the spot rates for 1, 2 and 3 years.

### Answer

3.20%, 3.61% and 3.92%

### Explanation

Let $P(t)$ be the price today of 1 paid in $t$ years. Each par bond is worth its face value, so the prices come out one term at a time.

- $P(1) = 1/1.032 = 0.968992$, so $s_1 = 3.20\%$.
- $P(2) = \dfrac{1 - 0.036(0.968992)}{1.036} = 0.931579$, so $s_2 = 0.931579^{-1/2} - 1 = 3.61\%$.
- $P(3) = \dfrac{1 - 0.039(0.968992 + 0.931579)}{1.039} = 0.891124$, so $s_3 = 0.891124^{-1/3} - 1 = 3.92\%$.

## Part b (2 points)

(i) Calculate the one-year forward rates that start in one year and in two years.

(ii) Explain why the par, spot and forward curves lie in the order they do here.

### Explanation

**(i)** The rate from year 1 to year 2 is $P(1)/P(2) - 1 = 0.968992/0.931579 - 1 = 4.02\%$. The rate from year 2 to year 3 is ${}0.931579/0.891124 - 1 = 4.54\%$.

**(ii)** At three years the forward rate is 4.54%, the spot rate 3.92% and the par yield 3.90%.

- The spot rate is an average of the forward rates up to its term. When the forwards rise, the average is below the last of them.
- The par yield is a weighted average of the spot rates, with most of the weight on the last because the principal falls there. The earlier, lower spot rates pull it slightly below the 3-year spot rate.

## Part c (2 points)

A 3-year Government of Canada bond with a 6% annual coupon trades at 105.60 for a face value of 100. Determine whether it is cheap or rich to the curve, and explain why discounting its payments at the 3-year par yield would give a different value.

### Explanation

The value on the curve is

$$6(0.968992 + 0.931579 + 0.891124) + 100(0.891124) = 105.86$$

The bond is **cheap** by 0.26 per 100 of face value.

Discounting every payment at 3.90% gives 105.84. That undervalues the bond slightly, because its large early coupons should be discounted at the lower 1-year and 2-year spot rates. The 3.90% yield belongs to the bond with a 3.90% coupon.

Source: Bolder and Stréliski, *Yield Curve Modelling at the Bank of Canada* ([Bank of Canada Technical Report No. 84](https://oar-rao.bank-banque-canada.ca/record/1138/files/tr84.pdf)), appendix, sections A.4, B and C. The figures are illustrative.
