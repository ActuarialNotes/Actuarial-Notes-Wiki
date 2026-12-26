---
verification:
  status: verified
  confidence: medium
  last_checked: 2026-12-11
  last_checked_by: agent:validate-v1
  content_hash: sha256:ef58b43a14274e2b64cbaec96479b7938d5dc2324c5266238c629676e73f1065
  sources:
    - "SOA, Notation and terminology used for Exam FM, p.2, sha256:f6cfa778c3c08d8118ff41f1cda86eda553cf5542b73ade914082fa55a292a0c — https://www.soa.org/globalassets/assets/Files/Edu/2019/exam-fm-notation-terminology2.pdf"
    - "SOA study note FM-24-17, Alps, Using Duration and Convexity to Approximate Change in Present Value (2017), pp.5-6, sha256:530436d4707ecadba3a7bef6e1a9661b8d9e9bb173486edfb6924bc4a4992040 — https://www.soa.org/globalassets/assets/Files/Edu/2017/fm-duration-convexity-present-value.pdf"
    - "SOA study note FM-24-17, Alps, Using Duration and Convexity to Approximate Change in Present Value (2017), PDF pp.5-6, (3.1)-(3.3), sha256:530436d4707ecadba3a7bef6e1a9661b8d9e9bb173486edfb6924bc4a4992040 — https://www.soa.org/globalassets/assets/Files/Edu/2017/fm-duration-convexity-present-value.pdf"
    - "Finan, A Basic Course in the Theory of Interest and Derivatives Markets, p.471, sha256:41664968f8b6dcf60e4af92ed71bad63eda94dded40bc63e619fd3c2755efa93 — https://web.archive.org/web/20110515191344/http://faculty.atu.edu/mfinan/actuarieshall/mainf.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Duration.md
---

![[Media/Figures/Duration.svg|340]]

**Duration** is a measure of how much the present value of a set of [[Cash Flow|cash flows]] changes when the [[Interest Rate|interest rate]] changes. There are two measures, [[Macaulay Duration|Macaulay duration]] and [[Modified Duration|modified duration]]. On Exam FM, "duration" alone means Macaulay duration.

For cash flows $R_t$ at times $t$, valued at an effective rate of interest $i$, the present value is $P(i) = \sum_t R_t\,(1+i)^{-t}$. The Macaulay duration is

> $$D_{\text{mac}} = \frac{\sum_t t\,R_t\,(1+i)^{-t}}{\sum_t R_t\,(1+i)^{-t}}$$

and the modified duration is

> $$D_{\text{mod}} = -\frac{P'(i)}{P(i)}$$

- $P'(i)$ is the derivative of the present value with respect to $i$.

Macaulay duration is the average time of the cash flows, each weighted by its present value. Modified duration is the rate at which the present value falls as $i$ rises, as a fraction of the present value. The two are linked by

> $$D_{\text{mod}} = \frac{D_{\text{mac}}}{1+i}$$

A longer duration means a larger change in present value, as a fraction of the present value, for the same change in $i$.

> [!example]- A bond has a Macaulay duration of 8.4 years at an effective annual yield of 5%. What is its modified duration? {Example}
> - The modified duration is the Macaulay duration divided by $1 + i$.
> - $D_{\text{mod}} = 8.4 / 1.05 = 8.0$.

Two sets of cash flows valued at the same rate have their two durations in the same ratio, $1 + i$.

> [!example]- What is the modified duration of bond B? {Example}
> Bonds A and B are valued at the same yield. Bond A has Macaulay duration 6.3 and modified duration 6.0. Bond B has Macaulay duration 9.45.
>
> > [!answer]-
> > - For bond A, $1 + i = 6.3 / 6.0 = 1.05$.
> > - Bond B is valued at the same rate, so its modified duration is $9.45 / 1.05 = 9.0$.

The change in present value for a given change in $i$ is estimated with the [[1st-Order Linear Approximation]] from modified duration or the [[1st-Order Macaulay Approximation]] from Macaulay duration. [[Convexity]] measures the curvature these estimates leave out, and matching durations is the basis of [[Immunization|immunization]].
