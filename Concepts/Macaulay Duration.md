---
verification:
  status: verified
  confidence: medium
  last_checked: 2026-12-11
  last_checked_by: agent:validate-v1
  content_hash: sha256:61cab56bcd979d23090f7fc12395fa6378cd926378c1c301bc8d1edda45d1062
  sources:
    - "SOA study note FM-24-17, Alps, Using Duration and Convexity to Approximate Change in Present Value (2017), pp.5-6, sha256:530436d4707ecadba3a7bef6e1a9661b8d9e9bb173486edfb6924bc4a4992040 — https://www.soa.org/globalassets/assets/Files/Edu/2017/fm-duration-convexity-present-value.pdf"
    - "SOA, Notation and terminology used for Exam FM, p.2, sha256:f6cfa778c3c08d8118ff41f1cda86eda553cf5542b73ade914082fa55a292a0c — https://www.soa.org/globalassets/assets/Files/Edu/2019/exam-fm-notation-terminology2.pdf"
    - "SOA Exam FM Sample Questions (rev. Aug 2026), Q 31, questions PDF p.15, sha256:d20b5cf2b78cb4cddb3dc556e0df62c40b7d510b7941b546809cc58c4b71a069 — https://www.soa.org/globalassets/assets/files/edu/2018/2018-10-exam-fm-sample-questions.pdf"
    - "SOA Exam FM Sample Solutions (rev. Aug 2026), Q 31, solutions PDF pp.10-11, sha256:ae4ec6082b43944a0c44cefaf02cdc24cf2e011dcd57366ea5f9cb32d3323f69 — https://www.soa.org/globalassets/assets/files/edu/2018/2018-10-exam-fm-sample-solutions.pdf"
    - "SOA Exam FM Sample Solutions (rev. Aug 2026), Q 144, solutions PDF p.39, sha256:ae4ec6082b43944a0c44cefaf02cdc24cf2e011dcd57366ea5f9cb32d3323f69 — https://www.soa.org/globalassets/assets/files/edu/2018/2018-10-exam-fm-sample-solutions.pdf"
    - "Finan, A Basic Course in the Theory of Interest and Derivatives Markets (Arkansas Tech, 2011), §54 Macaulay and Modified Durations, d as PV-weighted average time, Examples 54.1, 54.3-54.4 (coupon rate vs duration, zero-coupon = term), PDF pp.468-470, sha256:41664968f8b6dcf60e4af92ed71bad63eda94dded40bc63e619fd3c2755efa93 — https://web.archive.org/web/20110515191344/http://faculty.atu.edu/mfinan/actuarieshall/mainf.pdf"
    - "Finan, A Basic Course in the Theory of Interest and Derivatives Markets (Arkansas Tech, 2011), §54, modified duration = vd, Examples 54.5-54.7 ((Ia)_n/a_n, perpetuity (Ia)_inf/a_inf), PDF pp.471-472, sha256:41664968f8b6dcf60e4af92ed71bad63eda94dded40bc63e619fd3c2755efa93 — https://web.archive.org/web/20110515191344/http://faculty.atu.edu/mfinan/actuarieshall/mainf.pdf"
    - "Finan, A Basic Course in the Theory of Interest and Derivatives Markets (Arkansas Tech, 2011), §54 Problem 54.7 (perpetuity-immediate vs perpetuity-due duration), PDF p.476, sha256:41664968f8b6dcf60e4af92ed71bad63eda94dded40bc63e619fd3c2755efa93 — https://web.archive.org/web/20110515191344/http://faculty.atu.edu/mfinan/actuarieshall/mainf.pdf"
    - "Finan, A Basic Course in the Theory of Interest and Derivatives Markets (Arkansas Tech, 2011), §26 Varying Annuity-Immediate, eq. (26.5) (Ia)_n = (ä_n - n v^n)/i, PDF p.235, sha256:41664968f8b6dcf60e4af92ed71bad63eda94dded40bc63e619fd3c2755efa93 — https://web.archive.org/web/20110515191344/http://faculty.atu.edu/mfinan/actuarieshall/mainf.pdf"
    - "SOA Exam FM Sample Solutions (rev. Aug 2026), Q 50 and Q 53, solutions PDF pp.15-16 (par bond duration = annuity-due; just before the first coupon duration is one year less; numerators identical, extra coupon in the price), sha256:ae4ec6082b43944a0c44cefaf02cdc24cf2e011dcd57366ea5f9cb32d3323f69 — https://www.soa.org/globalassets/assets/files/edu/2018/2018-10-exam-fm-sample-solutions.pdf"
    - "SOA Exam FM Sample Solutions (rev. Aug 2026), Q 389, solutions PDF p.103 (Macaulay duration a weighted sum of payment times, so deferring by six years adds exactly 6), sha256:ae4ec6082b43944a0c44cefaf02cdc24cf2e011dcd57366ea5f9cb32d3323f69 — https://www.soa.org/globalassets/assets/files/edu/2018/2018-10-exam-fm-sample-solutions.pdf"
    - "SOA study note FM-24-17, Alps, Using Duration and Convexity to Approximate Change in Present Value (2017), PDF pp.5-6, (3.1), (3.5), (3.7), sha256:530436d4707ecadba3a7bef6e1a9661b8d9e9bb173486edfb6924bc4a4992040 — https://www.soa.org/globalassets/assets/Files/Edu/2017/fm-duration-convexity-present-value.pdf"
    - "Finan, A Basic Course in the Theory of Interest and Derivatives Markets, pp.468-472, sha256:41664968f8b6dcf60e4af92ed71bad63eda94dded40bc63e619fd3c2755efa93 — https://web.archive.org/web/20110515191344/http://faculty.atu.edu/mfinan/actuarieshall/mainf.pdf"
    - "SOA Exam FM Sample Solutions (rev. Aug 2026), Q 50, p.15; Q 53, p.16; Q 185, p.48; Q 389, p.102, sha256:156a906e6f00cff0091d214d132c6a6fcb3346331a3debbfa047daeefcc0fe5d — https://www.soa.org/globalassets/assets/files/edu/2018/2018-10-exam-fm-sample-solutions.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Macaulay Duration.md
---

![[Media/Figures/Macaulay_Duration.svg|340]]

The **Macaulay Duration** of a set of [[Cash Flow|cash flows]] is the average time at which they are paid, each time weighted by the [[Present Value|present value]] of the cash flow paid then. On Exam FM, "duration" alone means Macaulay duration.

For cash flows $R_t$ at times $t$, valued at an effective rate of interest $i$ per period, the Macaulay duration is

> $$D_{\text{mac}} = \frac{\sum_t t\,R_t\,(1+i)^{-t}}{\sum_t R_t\,(1+i)^{-t}}$$

- The denominator is the present value of the cash flows, $P(i)$. For a bond it is the [[Bond Price|price]].
- $D_{\text{mac}}$ is measured in periods of the rate $i$.

Each cash flow's weight is its present value as a share of the total, so multiplying every cash flow by the same amount leaves the Macaulay duration unchanged. A single payment due at time $t$ has a Macaulay duration of $t$, whatever the rate.

> [!example]- At $i = 5\%$, what is the Macaulay duration of payments of $\$2{,}000$ at time 3 and $\$5{,}000$ at time 10? {Example}
>
> | Time $t$ | Cash flow | Present value | $t \times$ present value |
> | ---: | ---: | ---: | ---: |
> | 3 | 2,000 | 1,727.68 | 5,183.03 |
> | 10 | 5,000 | 3,069.57 | 30,695.66 |
> | Total | | 4,797.24 | 35,878.69 |
>
> - Each present value is the cash flow times $(1.05)^{-t}$.
> - The Macaulay duration is $35{,}878.69 / 4{,}797.24 = 7.479$ years.

## Macaulay duration and modified duration

Differentiating the present value term by term, a cash flow $R_t$ at time $t$ contributes $-t\,R_t\,(1+i)^{-t-1}$ to the derivative $P'(i)$. So the Macaulay duration, $1 + i$ times the [[Modified Duration|modified duration]], is

> $$D_{\text{mac}} = (1+i)\,D_{\text{mod}} = -(1+i)\,\frac{P'(i)}{P(i)}$$

> [!example]- A bond's modified duration is 7.2 at an effective annual yield of 4%. What is its Macaulay duration? {Example}
> - The Macaulay duration is the modified duration times $1 + i$.
> - $D_{\text{mac}} = 7.2 \times 1.04 = 7.488$ years.

## Macaulay duration of a coupon bond

A [[Bonds|bond]] with face amount $F$, coupon rate $r$ per period, redemption value $C$ and $n$ coupon periods left pays $Fr$ at times $1$ to $n$ and $C$ at time $n$. At a yield rate $i$ per coupon period, its Macaulay duration is

> $$D_{\text{mac}} = \frac{Fr\,(Ia)_{\overline{n}\vert i} + n\,C\,v^n}{Fr\,a_{\overline{n}\vert i} + C\,v^n}$$

- $(Ia)_{\overline{n}\vert i} = \frac{\ddot{a}_{\overline{n}\vert i} - n\,v^n}{i}$ is the present value of an [[Arithmetic Increasing Annuity|increasing annuity-immediate]] paying $1, 2, \ldots, n$.
- $v = \frac{1}{1+i}$.

The duration comes out in coupon periods. For a bond with semiannual coupons, divide it by 2 to give years.

> [!example]- What is the Macaulay duration of a $\$1{,}000$ 3-year bond with 8% coupons paid semiannually, at a yield of 6% convertible semiannually? {Example}
> - The coupon is $Fr = 40$ per half-year, $i = 0.03$ and $n = 6$.
> - $a_{\overline{6}\vert 0.03} = 5.417191$, $(Ia)_{\overline{6}\vert 0.03} = 18.493388$ and $v^6 = 0.837484$.
> - The price is
>
> > $$
> > \begin{aligned}
> > P &= 40 \times 5.417191 + 1{,}000 \times 0.837484 \\
> > &= 1{,}054.17
> > \end{aligned}
> > $$
>
> - The numerator is
>
> > $$
> > \begin{aligned}
> > &40 \times 18.493388 + 6 \times 1{,}000 \times 0.837484 \\
> > &= 5{,}764.64
> > \end{aligned}
> > $$
>
> - The duration is $5{,}764.64 / 1{,}054.17 = 5.4684$ half-years, which is $2.734$ years.

A bond bought at par has a coupon equal to the interest on its redemption value, $Fr = Ci$, and a price equal to $C$. Its Macaulay duration, in coupon periods, is then

> $$D_{\text{mac}} = \ddot{a}_{\overline{n}\vert i}$$

- $\ddot{a}_{\overline{n}\vert i}$ is the present value of an [[Annuity Due|annuity-due]] of 1 a period for $n$ periods.

For bonds with the same term and yield, a higher coupon rate puts more weight on the payments before the redemption, so it lowers the Macaulay duration. A zero-coupon bond, with no coupons, has a duration equal to its term.

> [!example]- A 6-year bond with 4% annual coupons is bought at par. What is its Macaulay duration? {Example}
> - At par the yield equals the coupon rate, so $i = 0.04$.
> - $D_{\text{mac}} = \ddot{a}_{\overline{6}\vert 0.04} = 5.4518$ years.

## Macaulay duration over time

Deferring every cash flow by $k$ periods adds $k$ to each time in the weighted average and leaves the weights unchanged, so it adds exactly $k$ to the Macaulay duration. The modified duration rises by $\frac{k}{1+i}$.

At an unchanged yield, the Macaulay duration of the cash flows still to come falls by one for each period that passes while no payment is made. Just after a payment, that payment drops out and the duration is worked out again from the remaining cash flows, so it jumps up.

> [!example]- For the par bond above, what is the Macaulay duration just before and just after the first coupon is paid, at the same yield? {Example}
> - One year has passed with no payment, so just before the coupon the duration is $5.4518 - 1 = 4.4518$ years.
> - Just after it, the bond is a 5-year par bond, with duration $\ddot{a}_{\overline{5}\vert 0.04} = 4.6299$ years.

## Macaulay duration of an annuity and a perpetuity

For a level [[Annuity Immediate|annuity-immediate]] the payment cancels, so its Macaulay duration is

> $$D_{\text{mac}} = \frac{(Ia)_{\overline{n}\vert}}{a_{\overline{n}\vert}}$$

The Macaulay duration of a level [[Perpetuity|perpetuity]]-immediate is the limit of this as $n$ grows without bound, which is

> $$D_{\text{mac}} = \frac{1+i}{i} = \frac{1}{d}$$

- $d = \frac{i}{1+i}$ is the effective rate of discount.

Its modified duration is $\frac{1}{i}$. A level perpetuity-due pays every amount one period sooner, so its Macaulay duration is one less, $\frac{1}{i}$.

> [!example]- A level perpetuity-immediate has a Macaulay duration of 21 years. What is the interest rate, and what is its modified duration? {Example}
> - Setting $\frac{1+i}{i} = 1 + \frac{1}{i} = 21$ gives $i = \frac{1}{20} = 5\%$.
> - The modified duration is $\frac{1}{i} = 20$ years.
