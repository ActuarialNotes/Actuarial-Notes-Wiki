---
verification:
  status: verified
  confidence: medium
  last_checked: 2026-12-11
  last_checked_by: agent:validate-v1
  content_hash: sha256:04378a5bd7922effaf7328b1ce2daae741ff51f2baa9d652cd7a2b61c0abfb46
  sources:
    - "SOA study note FM-24-17, Alps, Using Duration and Convexity to Approximate Change in Present Value (2017), pp.5-8, sha256:530436d4707ecadba3a7bef6e1a9661b8d9e9bb173486edfb6924bc4a4992040 — https://www.soa.org/globalassets/assets/Files/Edu/2017/fm-duration-convexity-present-value.pdf"
    - "SOA, Notation and terminology used for Exam FM, p.2, sha256:f6cfa778c3c08d8118ff41f1cda86eda553cf5542b73ade914082fa55a292a0c — https://www.soa.org/globalassets/assets/Files/Edu/2019/exam-fm-notation-terminology2.pdf"
    - "SOA study note FM-24-17, Alps, Using Duration and Convexity to Approximate Change in Present Value (2017), PDF pp.5-6, (3.2), (3.8), (4.1), sha256:530436d4707ecadba3a7bef6e1a9661b8d9e9bb173486edfb6924bc4a4992040 — https://www.soa.org/globalassets/assets/Files/Edu/2017/fm-duration-convexity-present-value.pdf"
    - "Finan, A Basic Course in the Theory of Interest and Derivatives Markets, pp.471-472, sha256:41664968f8b6dcf60e4af92ed71bad63eda94dded40bc63e619fd3c2755efa93 — https://web.archive.org/web/20110515191344/http://faculty.atu.edu/mfinan/actuarieshall/mainf.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Modified Duration.md
---

![[Media/Figures/Modified_Duration.svg|340]]

The **Modified Duration** of a set of [[Cash Flow|cash flows]] is the rate at which their [[Present Value|present value]] falls as the interest rate rises, as a fraction of the present value.

For cash flows $R_t$ at times $t$, with present value $P(i) = \sum_t R_t\,(1+i)^{-t}$ at an effective rate of interest $i$, the modified duration is

> $$D_{\text{mod}} = -\frac{P'(i)}{P(i)}$$

- $P'(i) = -\sum_t t\,R_t\,(1+i)^{-t-1}$ is the derivative of the present value with respect to $i$.

For positive cash flows $P'(i)$ is negative, so the minus sign makes the modified duration positive.

> [!example]- What is the modified duration of a 10-year annuity-immediate of $\$1{,}000$ a year at $i = 7\%$? {Example}
> - The present value is $1{,}000\,a_{\overline{10}\vert 0.07} = 7{,}023.5815$.
> - Each payment at time $t$ contributes $-1{,}000\,t\,(1.07)^{-t-1}$ to the derivative.
> - Summed over $t = 1$ to $10$, these give $-1{,}000\,(Ia)_{\overline{10}\vert 0.07} / 1.07$.
> - With $(Ia)_{\overline{10}\vert 0.07} = 34.739133$, the derivative is $P'(0.07) = -32{,}466.48$.
> - The modified duration is $32{,}466.48 / 7{,}023.5815 = 4.6225$ years.

## Modified duration and Macaulay duration

Taking $\frac{1}{1+i}$ out of every term of $P'(i)$ leaves the numerator of the [[Macaulay Duration|Macaulay duration]], so the modified duration is

> $$D_{\text{mod}} = \frac{D_{\text{mac}}}{1+i}$$

When $i > 0$ the modified duration is less than the Macaulay duration. Sets of cash flows valued at the same rate keep the same order under both measures. A level [[Perpetuity|perpetuity]]-immediate has [[Macaulay Duration#Macaulay duration of an annuity and a perpetuity|Macaulay duration]] $\frac{1+i}{i}$, so its modified duration is $\frac{1}{i}$.

> [!example]- A bond has a Macaulay duration of 7.5 years at an effective annual yield of 6%. What is its modified duration? {Example}
> - $D_{\text{mod}} = 7.5 / 1.06 = 7.0755$ years.

## Estimating a change in present value

The modified duration gives the [[1st-Order Linear Approximation|first-order estimate]] of the present value at a nearby rate $i$ from the present value at the current rate $i_0$. The estimate is

> $$P(i) \approx P(i_0)\,\big[1 - (i - i_0)\,D_{\text{mod}}(i_0)\big]$$

- $D_{\text{mod}}(i_0)$ is the modified duration at $i_0$.

The present value falls by about $D_{\text{mod}}$ percent for each 1% rise in the rate. The estimate leaves out the curvature that [[Convexity|convexity]] measures, $P''(i)/P(i)$.

> [!example]- What is this bond's estimated price at a yield of 6.25%? {Example}
> A bond is priced at $\$950$ at a yield of 6% and has a modified duration of 8.5.
>
> > [!answer]-
> > - The change in yield is $i - i_0 = 0.0025$.
> > - The estimated price is $950\,(1 - 0.0025 \times 8.5) = 929.81$.
