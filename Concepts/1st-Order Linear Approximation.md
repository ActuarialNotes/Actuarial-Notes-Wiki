---
verification:
  status: verified
  confidence: medium
  last_checked: 2026-12-11
  last_checked_by: agent:validate-v1
  content_hash: sha256:b08af1c327b78e2a94646db41bc933f0fd9594292ead36438a5e2fbb30271154
  sources:
    - "Alps, Using Duration and Convexity to Approximate Change in Present Value (SOA study note FM-24-17, 2017), §1 Introduction, PDF p.3, sha256:530436d4707ecadba3a7bef6e1a9661b8d9e9bb173486edfb6924bc4a4992040 — https://www.soa.org/globalassets/assets/Files/Edu/2017/fm-duration-convexity-present-value.pdf"
    - "Alps, Using Duration and Convexity to Approximate Change in Present Value (SOA study note FM-24-17, 2017), §3 Macaulay and Modified Duration, (3.2)-(3.3), PDF p.5, sha256:530436d4707ecadba3a7bef6e1a9661b8d9e9bb173486edfb6924bc4a4992040 — https://www.soa.org/globalassets/assets/Files/Edu/2017/fm-duration-convexity-present-value.pdf"
    - "Alps, Using Duration and Convexity to Approximate Change in Present Value (SOA study note FM-24-17, 2017), §4 First-Order Approximations of Present Value, (4.1), PDF p.6, sha256:530436d4707ecadba3a7bef6e1a9661b8d9e9bb173486edfb6924bc4a4992040 — https://www.soa.org/globalassets/assets/Files/Edu/2017/fm-duration-convexity-present-value.pdf"
    - "Alps, Using Duration and Convexity to Approximate Change in Present Value (SOA study note FM-24-17, 2017), Appendix C, Theorems C.1-C.5, PDF p.14, sha256:530436d4707ecadba3a7bef6e1a9661b8d9e9bb173486edfb6924bc4a4992040 — https://www.soa.org/globalassets/assets/Files/Edu/2017/fm-duration-convexity-present-value.pdf"
    - "Alps, Using Duration and Convexity to Approximate Change in Present Value (SOA study note FM-24-17, 2017), Appendix C, Theorem C.5, PDF p.17, sha256:530436d4707ecadba3a7bef6e1a9661b8d9e9bb173486edfb6924bc4a4992040 — https://www.soa.org/globalassets/assets/Files/Edu/2017/fm-duration-convexity-present-value.pdf"
    - "Alps, Using Duration and Convexity to Approximate Change in Present Value (SOA study note FM-24-17, 2017), §6 Second-Order Approximations, (6.1), PDF p.8, sha256:530436d4707ecadba3a7bef6e1a9661b8d9e9bb173486edfb6924bc4a4992040 — https://www.soa.org/globalassets/assets/Files/Edu/2017/fm-duration-convexity-present-value.pdf"
    - "SOA Financial Mathematics Exam syllabus, December 2026, Topic 5 General Cash Flows, Portfolios, and Asset Liability Management (20-30%), learning outcomes a)-c), PDF p.5, sha256:b4189b65d60ab3c9250a8bf5ed48a28a8365c92ab7d673aba25d50ee339edb39 — https://www.soa.org/globalassets/assets/files/edu/2026/fall/syllabi/2026-12-exam-fm-syllabus.pdf"
    - "SOA, Notation and terminology used for Exam FM (rev. Dec 2025), PDF p.1, sha256:f6cfa778c3c08d8118ff41f1cda86eda553cf5542b73ade914082fa55a292a0c — https://www.soa.org/globalassets/assets/Files/Edu/2019/exam-fm-notation-terminology2.pdf"
    - "SOA study note FM-24-17, Alps, Using Duration and Convexity to Approximate Change in Present Value (2017), PDF pp.3, 6, 14, (4.1), (4.3), Theorem C.5, sha256:530436d4707ecadba3a7bef6e1a9661b8d9e9bb173486edfb6924bc4a4992040 — https://www.soa.org/globalassets/assets/Files/Edu/2017/fm-duration-convexity-present-value.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/1st-Order Linear Approximation.md
---

![[Media/Figures/1st-Order_Linear_Approximation.svg|340]]

The **1st-Order Linear Approximation** is an estimate of the [[Present Value|present value]] of a set of [[Cash Flow|cash flows]] at a new interest rate, from its present value and [[Modified Duration|modified duration]] at the current rate. It is also called the first-order modified approximation.

At the current effective rate $i_0$, with present value $P(i_0)$ and modified duration $D_{\text{mod}}(i_0)$, the present value at a nearby rate $i$ is approximately

> $$P(i) \approx P(i_0)\,\big[1 - (i - i_0)\,D_{\text{mod}}(i_0)\big]$$

The estimate is the tangent line to $P(i)$ at $i_0$, the first-order Taylor approximation. It assumes the amounts and times of the cash flows do not change with the rate. Written as a relative change, it is

> $$\frac{P(i) - P(i_0)}{P(i_0)} \approx -(i - i_0)\,D_{\text{mod}}(i_0)$$

> [!example]- A 10-year annuity-immediate of $\$1{,}000$ a year has present value $7{,}023.5815$ and modified duration $4.6224963$ at 7%. What is its estimated present value at 6.5%? {Example}
> - The change in rate is $i - i_0 = -0.005$.
> - The estimate is
>
> > $$
> > \begin{aligned}
> > &7{,}023.5815 \times (1 + 0.005 \times 4.6224963) \\
> > &= 7{,}185.91
> > \end{aligned}
> > $$
>
> - The exact present value at 6.5% is $1{,}000\,a_{\overline{10}\vert 0.065} = 7{,}188.83$, so the estimate is $0.04\%$ low.

## Estimating from Macaulay duration

When the [[Macaulay Duration|Macaulay duration]] is given, it is first converted with $D_{\text{mod}} = D_{\text{mac}} / (1 + i_0)$.

> [!example]- By what percentage is this bond's price estimated to change? {Example}
> A bond has a Macaulay duration of 7.5 years at an effective annual yield of 6%. The yield rises to 6.5%.
>
> > [!answer]-
> > - The modified duration is $7.5 / 1.06 = 7.0755$.
> > - The relative change is $-0.005 \times 7.0755 = -0.0354$.
> > - The price is estimated to fall by $3.54\%$.

## Accuracy of the estimate

For cash flows whose amounts are all positive, the estimate is never above the exact present value, whether the rate rises or falls. The [[1st-Order Macaulay Approximation]] is always at least as close. The [[Convexity#Second-order approximation of present value|second-order approximation]] adds a convexity term for the curvature.

> [!trap] Using Macaulay duration in place of modified duration
> The formula needs $D_{\text{mod}}$. In the bond example above, using the Macaulay duration 7.5 gives a fall of $0.005 \times 7.5 = 3.75\%$ instead of $3.54\%$.
