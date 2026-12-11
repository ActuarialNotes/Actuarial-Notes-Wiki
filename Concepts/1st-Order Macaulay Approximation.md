---
verification:
  status: verified
  confidence: medium
  last_checked: 2026-12-11
  last_checked_by: agent:validate-v1
  content_hash: sha256:3e197eb5b4ad97aa27f6dba771a00cad26fe6dd9e2e14f3abd5427da1f3e1f99
  sources:
    - "Alps, Using Duration and Convexity to Approximate Change in Present Value (SOA study note FM-24-17, 2017), §1 Introduction, PDF p.3, sha256:530436d4707ecadba3a7bef6e1a9661b8d9e9bb173486edfb6924bc4a4992040 — https://www.soa.org/globalassets/assets/Files/Edu/2017/fm-duration-convexity-present-value.pdf"
    - "Alps, Using Duration and Convexity to Approximate Change in Present Value (SOA study note FM-24-17, 2017), §2 Cash Flow Series and Present Value, PDF p.4, sha256:530436d4707ecadba3a7bef6e1a9661b8d9e9bb173486edfb6924bc4a4992040 — https://www.soa.org/globalassets/assets/Files/Edu/2017/fm-duration-convexity-present-value.pdf"
    - "Alps, Using Duration and Convexity to Approximate Change in Present Value (SOA study note FM-24-17, 2017), §4 First-Order Approximations of Present Value, (4.1)-(4.4), PDF p.6, sha256:530436d4707ecadba3a7bef6e1a9661b8d9e9bb173486edfb6924bc4a4992040 — https://www.soa.org/globalassets/assets/Files/Edu/2017/fm-duration-convexity-present-value.pdf"
    - "Alps, Using Duration and Convexity to Approximate Change in Present Value (SOA study note FM-24-17, 2017), §4, (4.4) and single-cash-flow remark, PDF p.7, sha256:530436d4707ecadba3a7bef6e1a9661b8d9e9bb173486edfb6924bc4a4992040 — https://www.soa.org/globalassets/assets/Files/Edu/2017/fm-duration-convexity-present-value.pdf"
    - "Alps, Using Duration and Convexity to Approximate Change in Present Value (SOA study note FM-24-17, 2017), Appendix A, (A.2), PDF p.10, sha256:530436d4707ecadba3a7bef6e1a9661b8d9e9bb173486edfb6924bc4a4992040 — https://www.soa.org/globalassets/assets/Files/Edu/2017/fm-duration-convexity-present-value.pdf"
    - "Alps, Using Duration and Convexity to Approximate Change in Present Value (SOA study note FM-24-17, 2017), Appendix C, Theorem C.1, PDF p.14, sha256:530436d4707ecadba3a7bef6e1a9661b8d9e9bb173486edfb6924bc4a4992040 — https://www.soa.org/globalassets/assets/Files/Edu/2017/fm-duration-convexity-present-value.pdf"
    - "Alps, Using Duration and Convexity to Approximate Change in Present Value (SOA study note FM-24-17, 2017), Appendix C, definitions and C.2-C.3, PDF p.15, sha256:530436d4707ecadba3a7bef6e1a9661b8d9e9bb173486edfb6924bc4a4992040 — https://www.soa.org/globalassets/assets/Files/Edu/2017/fm-duration-convexity-present-value.pdf"
    - "Alps, Using Duration and Convexity to Approximate Change in Present Value (SOA study note FM-24-17, 2017), Appendix C, C.3-C.4, PDF p.16, sha256:530436d4707ecadba3a7bef6e1a9661b8d9e9bb173486edfb6924bc4a4992040 — https://www.soa.org/globalassets/assets/Files/Edu/2017/fm-duration-convexity-present-value.pdf"
    - "Alps, Using Duration and Convexity to Approximate Change in Present Value (SOA study note FM-24-17, 2017), Appendix C, Theorem C.5, PDF p.17, sha256:530436d4707ecadba3a7bef6e1a9661b8d9e9bb173486edfb6924bc4a4992040 — https://www.soa.org/globalassets/assets/Files/Edu/2017/fm-duration-convexity-present-value.pdf"
    - "SOA Financial Mathematics Exam syllabus, December 2026, Topic 5 General Cash Flows, Portfolios, and Asset Liability Management (20-30%), learning outcomes a)-c), PDF p.5, sha256:b4189b65d60ab3c9250a8bf5ed48a28a8365c92ab7d673aba25d50ee339edb39 — https://www.soa.org/globalassets/assets/files/edu/2026/fall/syllabi/2026-12-exam-fm-syllabus.pdf"
    - "SOA study note FM-24-17, Alps, Using Duration and Convexity to Approximate Change in Present Value (2017), PDF pp.3, 6-7, 10, 14, (4.2), Theorem C.5, sha256:530436d4707ecadba3a7bef6e1a9661b8d9e9bb173486edfb6924bc4a4992040 — https://www.soa.org/globalassets/assets/Files/Edu/2017/fm-duration-convexity-present-value.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/1st-Order Macaulay Approximation.md
---

The **1st-Order Macaulay Approximation** is an estimate of the [[Present Value|present value]] of a set of [[Cash Flow|cash flows]] at a new interest rate, from its present value and [[Macaulay Duration|Macaulay duration]] at the current rate.

At the current effective rate $i_0$, with present value $P(i_0)$ and Macaulay duration $D_{\text{mac}}(i_0)$, the present value at a nearby rate $i$ is approximately

> $$P(i) \approx P(i_0)\left(\frac{1+i_0}{1+i}\right)^{D_{\text{mac}}(i_0)}$$

- $i_0$ and $i$ are effective rates per period, and $D_{\text{mac}}(i_0)$ is measured in those periods.

> [!idea] The idea
> The estimate moves the present value to the new rate as if all the cash flows were one payment due at time $D_{\text{mac}}$.

A single payment due at time $t$ has $D_{\text{mac}} = t$, so for a single payment, such as a zero-coupon bond, the estimate is exact. The approximate percentage change is $100\,\big[P(i)/P(i_0) - 1\big]$.

> [!example]- What is the estimated price of this bond at a yield of 7%? {Example}
> A $\$1{,}000$ 5-year bond with annual coupons of $\$60$ has, at an effective yield of 5%, price $1{,}043.29$ and Macaulay duration $4.4778$.
>
> > [!answer]-
> > - The factor is $(1.05 / 1.07)^{4.4778} = 0.918982$.
> > - The estimated price is $1{,}043.29 \times 0.918982 = 958.77$, a change of $-8.10\%$.
> > - The exact price at 7% is $959.00$, so the estimate is $\$0.23$ low.

## Comparison with the 1st-order linear approximation

The [[1st-Order Linear Approximation]] uses the [[Modified Duration|modified duration]] instead. Its estimate is

> $$P(i) \approx P(i_0)\,\big[1 - (i - i_0)\,D_{\text{mod}}(i_0)\big]$$

The two estimates agree in value and slope at $i_0$. For cash flows whose amounts are all positive, the linear estimate is never above the Macaulay estimate, and the Macaulay estimate is never above the exact present value. So the Macaulay estimate is always at least as close, whether the rate rises or falls.

> [!example]- How do the two estimates of this liability's present value compare? {Example}
> An insurer's liabilities have present value $\$10{,}000{,}000$ at an effective rate of 4% and a Macaulay duration of 6.2 years. The rate rises to 5%.
>
> > [!answer]-
> > - The Macaulay estimate is
> >
> > > $$
> > > \begin{aligned}
> > > &10{,}000{,}000 \times (1.04 / 1.05)^{6.2} \\
> > > &= 9{,}423{,}952
> > > \end{aligned}
> > > $$
> >
> > - The modified duration is $6.2 / 1.04 = 5.9615$.
> > - The linear estimate is
> >
> > > $$
> > > \begin{aligned}
> > > &10{,}000{,}000 \times (1 - 0.01 \times 5.9615) \\
> > > &= 9{,}403{,}846
> > > \end{aligned}
> > > $$
> >
> > - The linear estimate is lower, and the exact present value is above both.
