---
verification:
  status: verified
  confidence: medium
  last_checked: 2026-12-11
  last_checked_by: agent:validate-v1
  content_hash: sha256:7421ddd2be7e68b63db89a0308cc0a5774b7b5cc30d6695146cc337726525f5d
  sources:
    - "SOA Financial Mathematics Exam syllabus, December 2026, p.3, sha256:b4189b65d60ab3c9250a8bf5ed48a28a8365c92ab7d673aba25d50ee339edb39 — https://www.soa.org/globalassets/assets/files/edu/2026/fall/syllabi/2026-12-exam-fm-syllabus.pdf"
    - "Finan, A Basic Course in the Theory of Interest and Derivatives Markets, p.333, sha256:41664968f8b6dcf60e4af92ed71bad63eda94dded40bc63e619fd3c2755efa93 — https://web.archive.org/web/20110515191344/http://faculty.atu.edu/mfinan/actuarieshall/mainf.pdf"
    - "Finan, A Basic Course in the Theory of Interest and Derivatives Markets, p.334-335, sha256:41664968f8b6dcf60e4af92ed71bad63eda94dded40bc63e619fd3c2755efa93 — https://web.archive.org/web/20110515191344/http://faculty.atu.edu/mfinan/actuarieshall/mainf.pdf"
    - "Finan, A Basic Course in the Theory of Interest and Derivatives Markets, p.342-343, sha256:41664968f8b6dcf60e4af92ed71bad63eda94dded40bc63e619fd3c2755efa93 — https://web.archive.org/web/20110515191344/http://faculty.atu.edu/mfinan/actuarieshall/mainf.pdf"
    - "Finan, A Basic Course in the Theory of Interest and Derivatives Markets, p.346, sha256:41664968f8b6dcf60e4af92ed71bad63eda94dded40bc63e619fd3c2755efa93 — https://web.archive.org/web/20110515191344/http://faculty.atu.edu/mfinan/actuarieshall/mainf.pdf"
    - "Finan, A Basic Course in the Theory of Interest and Derivatives Markets, p.342, sha256:41664968f8b6dcf60e4af92ed71bad63eda94dded40bc63e619fd3c2755efa93 — https://web.archive.org/web/20110515191344/http://faculty.atu.edu/mfinan/actuarieshall/mainf.pdf"
    - "Finan, A Basic Course in the Theory of Interest and Derivatives Markets, p.371-372, sha256:41664968f8b6dcf60e4af92ed71bad63eda94dded40bc63e619fd3c2755efa93 — https://web.archive.org/web/20110515191344/http://faculty.atu.edu/mfinan/actuarieshall/mainf.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Amortization.md
---

![[Media/Figures/Amortization.svg|340]]

**Amortization** is the repayment of a [[Loans|loan]] by a series of payments, each of which pays the [[Interest|interest]] due on the [[Outstanding Balance|outstanding balance]] and repays part of the [[Principal|principal]]. The outstanding balance falls with each payment and is zero after the last one.

The loan amount equals the [[Present Value|present value]] of the payments at the loan's rate. For payments $K_t$ at the end of each period $t$ for $n$ periods, at rate $i$ per period, the loan amount is

> $$L = \sum_{t=1}^{n} K_t\,v^t$$

- $v = \frac{1}{1+i}$.

The interest in each payment is $i$ times the outstanding balance at the start of its period, and the rest of the payment is principal repaid. The [[Amortization Schedule|amortization schedule]] lists these amounts payment by payment.

## Level payments

When the payments are a level amount $K$, the loan amount is $L = K\,a_{\overline{n}|i}$, so the level payment is

> $$K = \frac{L}{a_{\overline{n}|i}}$$

- $a_{\overline{n}|i} = \frac{1 - v^n}{i}$ is the present value of an [[Annuity Immediate|annuity-immediate]] of 1 for $n$ periods.

The principal repaid in payment $t$, $\text{PR}_t$, and the interest in it, $I_t$, are

> $$\text{PR}_t = K\,v^{\,n-t+1}$$

> $$I_t = K\left(1 - v^{\,n-t+1}\right)$$

- $\text{PR}_t + I_t = K$.

The interest in each payment falls over time and the principal repaid rises, while the payment stays the same.

> [!example]- A $\$10{,}000$ loan is repaid by 4 level annual payments at $i = 5\%$. How much interest and how much principal does the third payment contain? {Example}
> - The annuity factor is $a_{\overline{4}|0.05} = 3.545951$, so the payment is $K = 10{,}000 / 3.545951 = 2{,}820.12$.
> - For $t = 3$, the exponent is $n - t + 1 = 2$, and $v^2 = (1.05)^{-2} = 0.907029$.
> - The principal repaid is $\text{PR}_3 = 2{,}820.12 \times 0.907029 = 2{,}557.93$.
> - The interest is $I_3 = 2{,}820.12 - 2{,}557.93 = 262.19$.

## Changing the payment during the loan

When a borrower pays an extra amount with a payment, or the payments are reset partway through, the loan continues from its outstanding balance at that time. The new level payment is the new balance divided by the annuity factor for the number of payments still to be made, at the same rate.

> [!example]- How much is the new payment? {Example}
> A loan is repaid by 20 annual payments of $\$2{,}000$ at $i = 6\%$. With the 5th payment the borrower pays an extra $\$3{,}000$, and repays the rest by 10 level annual payments.
>
> > [!answer]-
> > - Just after the 5th payment, 15 payments of $2{,}000$ remain, so the outstanding balance is $2{,}000\,a_{\overline{15}|0.06} = 19{,}424.50$.
> > - The extra payment lowers it to $19{,}424.50 - 3{,}000 = 16{,}424.50$.
> > - The annuity factor for 10 payments is $a_{\overline{10}|0.06} = 7.360087$.
> > - The new payment is $16{,}424.50 / 7.360087 = 2{,}231.56$.
