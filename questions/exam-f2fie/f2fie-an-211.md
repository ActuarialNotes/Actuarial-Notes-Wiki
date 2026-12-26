---
id: "f2fie-an-211"
exam: "Exam F2FIE"
topic: "Affine Term Structure Model"
learning_objective: "Advanced option pricing"
difficulty: hard
type: multi-part
bloom: apply
wiki_link:
  - Concepts/Affine+Term+Structure+Model
  - Concepts/Interest+Rate+Model
points: 8
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-25
  last_checked_by: agent:validate-v1
  content_hash: sha256:7e29c86268bd93be1b82413a0c3fb5efe84db423c1e189ead8db63111f6eacf0
  sources:
    - "Bingham, interest rate lecture notes 3a, sha256:2461986911df571991ec17743d25f8e03fb97a3ffba892cec350d0604ce37694 — https://www.ma.ic.ac.uk/~bin06/ULL-Int/ullint3a.pdf"
    - "Cuchiero, Filipovic and Teichmann, Affine Models, sha256:50e11bcf88d1817a9610d35ed11d3c7167d276f73be063cc18b2d351fecef0a4 — https://arxiv.org/pdf/0809.1985"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-f2fie/f2fie-an-211.md
---

Under the risk-neutral measure an insurer models the short rate with

$$dr = 0.25(0.045 - r)\,dt + 0.012\,dW$$

The short rate today is 3.0%. For a bond with $\tau$ years to maturity the model gives

$$P = e^{\ln A - B r}, \quad B = \frac{1 - e^{-a\tau}}{a}, \quad \ln A = \frac{(B - \tau)(a^2b - \sigma^2/2)}{a^2} - \frac{\sigma^2B^2}{4a}$$

with $a = 0.25$, $b = 0.045$ and $\sigma = 0.012$.

## Part a (3 points)

Calculate the price and the continuously compounded yield of a zero-coupon bond that pays 1 in four years.

### Answer

Price 0.8682, yield 3.53%

### Explanation

- $B = (1 - e^{-1})/0.25 = 2.52848$
- $\ln A = \dfrac{(2.52848 - 4)(0.0028125 - 0.000072)}{0.0625} - \dfrac{0.000144(2.52848)^2}{1.00} = -0.064523 - 0.000921 = -0.065444$
- Price: $e^{-0.065444 - 2.52848(0.03)} = 0.8682$
- Yield: $-\ln(0.8682)/4 = 3.53\%$

## Part b (2 points)

The short rate rises to 4.0% overnight. Calculate the new four-year yield without repeating Part a, and state the property of the model that you used.

### Answer

4.16%

### Explanation

The model has an affine term structure, so the yield is a straight line in the short rate with slope ${}B/\tau = 2.52848/4 = 0.632$. A rise of 1% in the short rate raises the yield by 0.63%, from 3.53% to 4.16%.

## Part c (3 points)

A colleague says, "Because the coefficients are affine and don't depend on time, the model is easy to use and will fit today's yield curve." Evaluate both halves of the statement.

### Explanation

**Sample answer**

The first half is right. The drift and the squared volatility are straight lines in the short rate, so the bond price has the exponential form above, with exact formulas. That speeds up pricing and fitting. The model is time-homogeneous, so bond prices depend on the short rate and the time to maturity, not on the calendar date.

The second half is wrong. With constant coefficients the model has three numbers and a starting rate, which can't match every point on a market curve. An exact fit needs a time-dependent term, as in the Hull-White model, or a deterministic shift. Either one gives up time homogeneity.

**What earns credit:** why affine coefficients help, why constants can't fit the curve, and a change that would.

Source: Bingham, [interest rate notes, chapter III](https://www.ma.ic.ac.uk/~bin06/ULL-Int/ullint3a.pdf), on affine term structures and time-homogeneous models. The figures are the solution's own.
