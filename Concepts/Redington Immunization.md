---
verification:
  status: verified
  confidence: medium
  last_checked: 2026-12-11
  last_checked_by: agent:validate-v1
  content_hash: sha256:6a42dbeceb8662f457a8a7f3f22df682bfc73f6514a949e67549ddc55a4a4cbe
  sources:
    - "SOA Exam FM Sample Solutions (rev. Aug 2026), Q 268, solutions PDF pp.69-70, sha256:ae4ec6082b43944a0c44cefaf02cdc24cf2e011dcd57366ea5f9cb32d3323f69 — https://www.soa.org/globalassets/assets/files/edu/2018/2018-10-exam-fm-sample-solutions.pdf"
    - "SOA Exam FM Sample Solutions (rev. Aug 2026), Q 295, solutions PDF p.77, sha256:ae4ec6082b43944a0c44cefaf02cdc24cf2e011dcd57366ea5f9cb32d3323f69 — https://www.soa.org/globalassets/assets/files/edu/2018/2018-10-exam-fm-sample-solutions.pdf"
    - "SOA Exam FM Sample Solutions (rev. Aug 2026), Q 106, solutions PDF p.30, sha256:ae4ec6082b43944a0c44cefaf02cdc24cf2e011dcd57366ea5f9cb32d3323f69 — https://www.soa.org/globalassets/assets/files/edu/2018/2018-10-exam-fm-sample-solutions.pdf"
    - "SOA Exam FM Sample Solutions (rev. Aug 2026), Q 432, solutions PDF pp.112-113, sha256:ae4ec6082b43944a0c44cefaf02cdc24cf2e011dcd57366ea5f9cb32d3323f69 — https://www.soa.org/globalassets/assets/files/edu/2018/2018-10-exam-fm-sample-solutions.pdf"
    - "SOA Exam FM Sample Solutions (rev. Aug 2026), Q 390, solutions PDF pp.103-104, sha256:ae4ec6082b43944a0c44cefaf02cdc24cf2e011dcd57366ea5f9cb32d3323f69 — https://www.soa.org/globalassets/assets/files/edu/2018/2018-10-exam-fm-sample-solutions.pdf"
    - "SOA study note FM-24-17, Alps, Using Duration and Convexity to Approximate Change in Present Value (2017), pp.5-8, sha256:530436d4707ecadba3a7bef6e1a9661b8d9e9bb173486edfb6924bc4a4992040 — https://www.soa.org/globalassets/assets/Files/Edu/2017/fm-duration-convexity-present-value.pdf"
    - "Finan, A Basic Course in the Theory of Interest and Derivatives Markets, pp.479-480, sha256:41664968f8b6dcf60e4af92ed71bad63eda94dded40bc63e619fd3c2755efa93 — https://web.archive.org/web/20110515191344/http://faculty.atu.edu/mfinan/actuarieshall/mainf.pdf"
    - "SOA Exam FM Sample Solutions (rev. Aug 2026), Q 147, p.40; Q 432, p.112, sha256:156a906e6f00cff0091d214d132c6a6fcb3346331a3debbfa047daeefcc0fe5d — https://www.soa.org/globalassets/assets/files/edu/2018/2018-10-exam-fm-sample-solutions.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Redington Immunization.md
---

![[Media/Figures/Redington_Immunization.svg|340]]

**Redington Immunization** is arranging assets against liabilities so that the surplus, the present value of the assets less the present value of the liabilities, is zero at the current interest rate and does not fall below zero after a small change in the rate in either direction.

With asset cash flows $A_t$ and liability cash flows $L_t$, the surplus at an effective rate $i$ is $S(i) = \text{PV}_A(i) - \text{PV}_L(i)$. The position is Redington immunized at the current rate $i$ when

> $$S(i) = 0$$

> $$S'(i) = 0$$

> $$S''(i) > 0$$

- $S'(i)$ and $S''(i)$ are the first and second derivatives of the surplus with respect to $i$.

Together the three make $S(i)$ a local minimum of zero at the current rate. In words, they are:

1. The present value of the assets equals the present value of the liabilities.
2. The [[Duration Matching|duration of the assets equals the duration of the liabilities]]. With equal present values at one rate, equal [[Macaulay Duration|Macaulay durations]] and equal [[Modified Duration|modified durations]] are the same condition.
3. The [[Convexity|convexity]] of the assets is greater than the convexity of the liabilities.

A position that fails any one of the three is not Redington immunized.

## Finding the asset amounts

With two assets, conditions 1 and 2 are two equations in the amounts invested, solved together. Condition 3 is then checked. The duration and convexity of the assets are the [[Portfolio#Duration of a portfolio|averages of each asset's]], weighted by the amount invested in it. When the present values and durations are equal, comparing the modified convexities is the same as comparing the Macaulay convexities, the present-value-weighted averages of the squared times. A single liability's Macaulay convexity is its time squared.

> [!example]- What face amounts of the two bonds immunize the liability, and is the convexity condition met? {Example}
> A liability of $\$10{,}000$ is due in 4 years. The rate is 5%, and zero-coupon bonds maturing in 2 years and in 6 years are available.
>
> > [!answer]-
> > - The liability's present value is $10{,}000\,(1.05)^{-4} = 8{,}227.02$, and its duration is 4.
> > - With $X$ invested in the 2-year bond and $Y$ in the 6-year bond, $X + Y = 8{,}227.02$ and $2X + 6Y = 4 \times 8{,}227.02$.
> > - Solving, $X = Y = 4{,}113.51$.
> > - The face amounts are $4{,}113.51\,(1.05)^2 = 4{,}535.15$ and $4{,}113.51\,(1.05)^6 = 5{,}512.50$.
> > - The assets' Macaulay convexity is $\frac{1}{2}(2^2 + 6^2) = 20$, and the liability's is $4^2 = 16$.
> > - $20 > 16$, so the convexity condition holds and the position is Redington immunized.

When one liability is funded by assets paying both before and after its date, the convexity of the assets is greater than that of the liability.

> [!trap] Equal convexity is not enough
> The third condition is a strict inequality. If the convexities are equal, the surplus is not shown to rise for a small change in the rate, and the position is not Redington immunized.

## Limits of Redington immunization

Redington immunization protects the surplus only against small changes in the rate. It assumes a flat [[Yield Curve|yield curve]] that shifts in parallel, by the same amount at every term. It gives no guarantee for a large change or a non-parallel shift.

The durations of the assets and liabilities change at different rates as time passes and rates move, so the match holds only at the moment it is set. Frequent rebalancing is needed to keep the durations equal, more than for a [[Cash Flow Matching|cash-flow-matched]] portfolio. [[Full Immunization]] extends the protection to any immediate change in the rate.
