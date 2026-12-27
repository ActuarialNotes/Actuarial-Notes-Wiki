---
verification:
  status: verified
  confidence: medium
  last_checked: 2026-12-11
  last_checked_by: agent:validate-v1
  content_hash: sha256:ac31b5c81385fbd965662c844bafa56f49c386b64407636408bc3f8ab6eb3d3e
  sources:
    - "SOA, Notation and terminology used for Exam FM, p.2, sha256:f6cfa778c3c08d8118ff41f1cda86eda553cf5542b73ade914082fa55a292a0c — https://www.soa.org/globalassets/assets/Files/Edu/2019/exam-fm-notation-terminology2.pdf"
    - "SOA study note FM-24-17, Alps, Using Duration and Convexity to Approximate Change in Present Value (2017), pp.7-8, sha256:530436d4707ecadba3a7bef6e1a9661b8d9e9bb173486edfb6924bc4a4992040 — https://www.soa.org/globalassets/assets/Files/Edu/2017/fm-duration-convexity-present-value.pdf"
    - "SOA Exam FM Sample Solutions (rev. Aug 2026), Q 295, solutions PDF p.77, sha256:ae4ec6082b43944a0c44cefaf02cdc24cf2e011dcd57366ea5f9cb32d3323f69 — https://www.soa.org/globalassets/assets/files/edu/2018/2018-10-exam-fm-sample-solutions.pdf"
    - "SOA study note FM-24-17, Alps, Using Duration and Convexity to Approximate Change in Present Value (2017), PDF pp.7-8, (5.1)-(5.6), (6.1), (6.3), sha256:530436d4707ecadba3a7bef6e1a9661b8d9e9bb173486edfb6924bc4a4992040 — https://www.soa.org/globalassets/assets/Files/Edu/2017/fm-duration-convexity-present-value.pdf"
    - "Finan, A Basic Course in the Theory of Interest and Derivatives Markets, pp.479-480, 483, sha256:41664968f8b6dcf60e4af92ed71bad63eda94dded40bc63e619fd3c2755efa93 — https://web.archive.org/web/20110515191344/http://faculty.atu.edu/mfinan/actuarieshall/mainf.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Convexity.md
---

![[Media/Figures/Convexity.svg|340]]

**Convexity** is a measure of the curvature of the [[Present Value|present value]] of a set of [[Cash Flow|cash flows]] as a function of the interest rate. There are two measures, modified convexity and Macaulay convexity. On Exam FM, "convexity" alone means modified convexity.

For cash flows $R_t$ at times $t$, with present value $P(i) = \sum_t R_t\,(1+i)^{-t}$ at an effective rate of interest $i$, the modified convexity is

> $$\text{Conv}_{\text{mod}} = \frac{P''(i)}{P(i)}$$

- $P''(i) = \sum_t t(t+1)\,R_t\,(1+i)^{-t-2}$ is the second derivative of the present value with respect to $i$.

Where [[Modified Duration|modified duration]] uses the first derivative, $-P'(i)/P(i)$, convexity uses the second. A single payment due at time $t$ has a modified convexity of $\frac{t(t+1)}{(1+i)^2}$.

> [!example]- What is the convexity of a 10-year zero-coupon bond at an effective annual yield of 6%? {Example}
> - The bond is a single payment at $t = 10$, so the face amount cancels.
> - The convexity is
>
> > $$
> > \begin{aligned}
> > \text{Conv}_{\text{mod}} &= \frac{10 \times 11}{(1.06)^2} \\
> > &= \frac{110}{1.1236} \\
> > &= 97.90
> > \end{aligned}
> > $$

## Macaulay convexity

The Macaulay convexity is the average of the squared times of the cash flows, each weighted by its present value. It is

> $$\text{Conv}_{\text{mac}} = \frac{\sum_t t^2\,R_t\,(1+i)^{-t}}{\sum_t R_t\,(1+i)^{-t}}$$

A single payment due at time $t$ has a Macaulay convexity of $t^2$. The two convexities are linked through the [[Macaulay Duration|Macaulay duration]] by

> $$\text{Conv}_{\text{mod}} = \frac{\text{Conv}_{\text{mac}} + D_{\text{mac}}}{(1+i)^2}$$

> [!example]- At $i = 5\%$, payments of $\$2{,}000$ at time 3 and $\$5{,}000$ at time 10 have Macaulay duration 7.4790. What are their Macaulay and modified convexities? {Example}
> - The present values are $1{,}727.68$ at time 3 and $3{,}069.57$ at time 10, a total of $4{,}797.24$.
> - The sum of $t^2$ times present value is
>
> > $$
> > \begin{aligned}
> > &9 \times 1{,}727.68 + 100 \times 3{,}069.57 \\
> > &= 322{,}506.12
> > \end{aligned}
> > $$
>
> - The Macaulay convexity is $322{,}506.12 / 4{,}797.24 = 67.227$.
> - The modified convexity is $(67.227 + 7.479) / 1.05^2 = 67.761$.

## Second-order approximation of present value

Adding the convexity to the [[1st-Order Linear Approximation|first-order estimate]] gives the second-order estimate of the present value at a nearby rate $i$, from the values at the current rate $i_0$. It is

> $$P(i) \approx P(i_0)\left[1 - (i - i_0)\,D_{\text{mod}} + \frac{(i - i_0)^2}{2}\,\text{Conv}_{\text{mod}}\right]$$

- $D_{\text{mod}}$ and $\text{Conv}_{\text{mod}}$ are measured at $i_0$.

The squared term is positive whichever way the rate moves, so for cash flows with the same present value and modified duration, the one with the greater convexity has the higher estimated value after any small change in the rate. [[Redington Immunization]] uses this by requiring the convexity of the assets to exceed that of the liabilities.

> [!example]- What is the second-order estimate of the present value of this annuity at 6.5%? {Example}
> A 10-year annuity-immediate of $\$1{,}000$ a year has, at $i_0 = 7\%$, present value $7{,}023.5815$, modified duration $4.6224963$ and convexity $32.729830$.
>
> > [!answer]-
> > - The change in rate is $i - i_0 = -0.005$.
> > - The duration term is $0.005 \times 4.6224963 = 0.0231125$.
> > - The convexity term is
> >
> > > $$\frac{(0.005)^2}{2} \times 32.729830 = 0.0004091$$
> >
> > - The estimate is
> >
> > > $$
> > > \begin{aligned}
> > > &7{,}023.5815 \times (1 + 0.0231125 + 0.0004091) \\
> > > &= 7{,}188.79
> > > \end{aligned}
> > > $$
> >
> > - The exact present value at 6.5% is $7{,}188.83$.
