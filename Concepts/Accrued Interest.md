---
verification:
  status: unverified
  confidence: null
  last_checked: null
  last_checked_by: null
  content_hash: sha256:a5af57599eb5abeb8ccc5df76611c267c36a06fda719fca96c91446b4c86ba11
  sources: []
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Accrued Interest.md
---

**Accrued Interest** is the part of a [[Bonds|bond]]'s next [[Coupon|coupon]] earned by the seller between the last coupon date and the settlement date. For a coupon $Fr$ and a fraction $t$ of the coupon period elapsed since the last coupon, the accrued interest is

> $$\text{AI} = Fr \cdot t$$

- $0 \le t < 1$.

The quoted price of a bond, its **clean price** or flat price, excludes accrued interest. The **full price**, or dirty price, is what the buyer actually pays. It is

> $$\text{Full Price} = \text{Clean Price} + Fr \cdot t$$

The full price equals the present value of the bond's remaining payments. The accrued interest pays the seller for the interest earned since the last coupon, because the buyer receives the whole of the next coupon. Exam FM questions usually value bonds on coupon dates, where $t = 0$ and the accrued interest is 0.

> [!example]- What are the accrued interest and the full price of this bond? {Example}
> A $\$1{,}000$ bond pays coupons semiannually at an annual rate of 6%. It is bought 2 months after the last coupon date at a clean price of $\$985$.
>
> > [!answer]-
> > - Each coupon is $Fr = 1{,}000 \times 0.03 = 30$.
> > - The fraction of the 6-month coupon period elapsed is $t = 2/6 = 1/3$.
> > - The accrued interest is $30 \times \tfrac{1}{3} = 10$.
> > - The full price is $985 + 10 = 995$.
> > - At the next coupon date the buyer receives the whole $\$30$ coupon, of which $\$10$ repays the accrued interest paid at purchase.

## Full price between coupon dates

The full price at a yield rate $i$ per coupon period is the bond's price on the last coupon date, just after the coupon, accumulated at the yield rate for the fraction $t$ of the period:

> $$\text{Full Price} = P\,(1+i)^t$$

- $P$ is the price of the bond on the last coupon date at the yield rate $i$.

The clean price is then the full price less the accrued interest $Fr \cdot t$.

> [!example]- What are the full price and the clean price of this bond at a yield of 8% convertible semiannually? {Example}
> A $\$1{,}000$ par bond pays coupons semiannually at an annual rate of 6%. On the last coupon date it had 10 coupons left. It is bought 2 months later.
>
> > [!answer]-
> > - The coupon is $Fr = 30$, and the yield is $i = 4\%$ per half-year.
> > - On the last coupon date the price was $P = 30\,a_{\overline{10}|0.04} + 1{,}000\,(1.04)^{-10} = 918.89$.
> > - Two months is $t = 1/3$ of a coupon period, so the full price is $918.89 \times (1.04)^{1/3} = 930.98$.
> > - The accrued interest is $30 \times \tfrac{1}{3} = 10$.
> > - The clean price is $930.98 - 10 = 920.98$.
