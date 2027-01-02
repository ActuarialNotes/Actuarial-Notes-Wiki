---
verification:
  status: verified
  confidence: medium
  last_checked: 2027-01-02
  last_checked_by: agent:validate-v1
  content_hash: sha256:e394acb4e8b5cedf93e912339227405a1ab30ddfc45244cf318ed9254fedfc85
  sources:
    - "Finan, A Basic Course in the Theory of Interest and Derivatives Markets, p.238-239, sha256:41664968f8b6dcf60e4af92ed71bad63eda94dded40bc63e619fd3c2755efa93 — https://web.archive.org/web/20110515191344/http://faculty.atu.edu/mfinan/actuarieshall/mainf.pdf"
    - "SOA Exam FM Sample Solutions (rev. Aug 2026), Q 443, solutions PDF pp.115-116, sha256:ae4ec6082b43944a0c44cefaf02cdc24cf2e011dcd57366ea5f9cb32d3323f69 — https://www.soa.org/globalassets/assets/files/edu/2018/2018-10-exam-fm-sample-solutions.pdf"
    - "Finan, A Basic Course in the Theory of Interest and Derivatives Markets (Arkansas Tech, 2011), §26 geometric progression, PDF p.238-239, sha256:41664968f8b6dcf60e4af92ed71bad63eda94dded40bc63e619fd3c2755efa93 — https://web.archive.org/web/20110515191344/http://faculty.atu.edu/mfinan/actuarieshall/mainf.pdf"
    - "Finan, A Basic Course in the Theory of Interest and Derivatives Markets (Arkansas Tech, 2011), §26 AV=(1+i)^n PV eq. 26.4, PDF p.234, sha256:41664968f8b6dcf60e4af92ed71bad63eda94dded40bc63e619fd3c2755efa93 — https://web.archive.org/web/20110515191344/http://faculty.atu.edu/mfinan/actuarieshall/mainf.pdf"
    - "Finan, A Basic Course in the Theory of Interest and Derivatives Markets (Arkansas Tech, 2011), §27 geometric annuity-due, PDF p.251, sha256:41664968f8b6dcf60e4af92ed71bad63eda94dded40bc63e619fd3c2755efa93 — https://web.archive.org/web/20110515191344/http://faculty.atu.edu/mfinan/actuarieshall/mainf.pdf"
    - "Finan, A Basic Course in the Theory of Interest and Derivatives Markets, §26 geometric progression, PDF p.238-239, sha256:41664968f8b6dcf60e4af92ed71bad63eda94dded40bc63e619fd3c2755efa93 — https://web.archive.org/web/20110515191344/http://faculty.atu.edu/mfinan/actuarieshall/mainf.pdf"
    - "Finan, A Basic Course in the Theory of Interest and Derivatives Markets, §27 Varying Annuity-Due, PDF p.249, 251, sha256:41664968f8b6dcf60e4af92ed71bad63eda94dded40bc63e619fd3c2755efa93 — https://web.archive.org/web/20110515191344/http://faculty.atu.edu/mfinan/actuarieshall/mainf.pdf"
    - "SOA, Notation and terminology used for Exam FM, p.1-2, sha256:f6cfa778c3c08d8118ff41f1cda86eda553cf5542b73ade914082fa55a292a0c — https://www.soa.org/globalassets/assets/Files/Edu/2019/exam-fm-notation-terminology2.pdf"
    - "Alghamdi, ACTU 371 (King Saud University), Chapter 2: Annuities, Annuities with Terms in Geometric Progression: present values for g ≠ i and g = i, annuity-due, future value, perpetuity for i > g (PDF pp.97-99), read 2027-01-02, sha256:8f8f11da08f1858aae9b2c613448d9def5a89335f820f838a18b6413e5a02fa4 — https://faculty.ksu.edu.sa/sites/default/files/__ACTU371_CH2MN_5.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Geometric Increasing Annuity.md
---

![[Media/Figures/Geometric_Increasing_Annuity.svg|340]]

A **Geometric Increasing Annuity** is an annuity whose payments grow by the same percentage $g$ each period, so that each payment is $(1+g)$ times the one before. With first payment $P$, the $k$th payment is $P(1+g)^{k-1}$, and the $n$th is $P(1+g)^{n-1}$. When the growth rate changes after $m$ increases, the payment then is $P(1+g)^m$, and each later payment is the one before times one plus the new rate.

If the first payment is made at the end of the first period, the present value of $n$ payments at an effective rate $i \ne g$ per period is

> $$\text{PV} = P\,\frac{1 - \left(\frac{1+g}{1+i}\right)^n}{i - g} \quad \text{for } g \ne i$$

- The formula holds when $g > i$ as well, with the numerator and denominator both negative.

The present value is the sum $P v + P(1+g)v^2 + \cdots + P(1+g)^{n-1}v^n$, a geometric series with first term $Pv$ and ratio $(1+g)v = \frac{1+g}{1+i}$, where $v = \frac{1}{1+i}$.

> [!example]- A pension pays $\$20{,}000$ at the end of year 1, rising 3% a year. At 7%, what are 20 payments worth today? {Example}
> - $P = 20{,}000$, $g = 0.03$, $i = 0.07$ and $n = 20$.
> - $\left(\frac{1.03}{1.07}\right)^{20} = 0.466733$.
> - The present value is $20{,}000 \times (1 - 0.466733)/0.04 = 266{,}633.27$.

## Growth rate equal to the interest rate

When $g = i$, every payment discounts to $Pv$, so the present value of $n$ payments is

> $$
> \begin{aligned}
> & \text{PV} = \frac{nP}{1+i} \\
> & \text{for } g = i
> \end{aligned}
> $$

> [!example]- At 4%, what are 10 annual payments worth if they start at $\$5{,}000$ at the end of year 1 and grow 4% a year? {Example}
> - Each payment discounts to $5{,}000/1.04$.
> - The present value is $10 \times 5{,}000/1.04 = 48{,}076.92$.

## Payments that decrease geometrically

Payments that fall by $r$ each period have $g = -r$, and each payment is $(1-r)$ times the one before. The present value of $n$ payments is then

> $$\text{PV} = P\,\frac{1 - \left(\frac{1-r}{1+i}\right)^n}{i + r}$$

> [!example]- At 5%, what are 8 annual payments worth if they start at $\$10{,}000$ at the end of year 1 and fall 10% a year? {Example}
> - $g = -0.10$, so the ratio is $\frac{0.90}{1.05}$ and $\left(\frac{0.90}{1.05}\right)^8 = 0.291357$.
> - The present value is $10{,}000 \times (1 - 0.291357)/0.15 = 47{,}242.86$.

## Accumulated value

The [[Accumulated Value|accumulated value]] at the last payment, time $n$, is $(1+i)^n$ times the present value. For $i \ne g$ it is

> $$\text{AV} = P\,\frac{(1+i)^n - (1+g)^n}{i - g} \quad \text{for } g \ne i$$

When $g = i$, the accumulated value is

> $$
> \begin{aligned}
> & \text{AV} = nP(1+i)^{n-1} \\
> & \text{for } g = i
> \end{aligned}
> $$

> [!example]- Yearly deposits start at $\$1{,}000$ at time 1 and grow 4% a year. At 6%, what are 10 deposits worth at the last one? {Example}
> - $(1.06)^{10} = 1.790848$ and $(1.04)^{10} = 1.480244$.
> - The accumulated value is $1{,}000 \times (1.790848 - 1.480244)/0.02 = 15{,}530.17$.

## Geometric increasing annuity-due

When the first payment is made now, each payment is one period earlier than in the annuity-immediate, so the present value is

> $$
> \begin{aligned}
> & \text{PV} = P\,(1+i)\,\frac{1 - \left(\frac{1+g}{1+i}\right)^n}{i - g} \\
> & \text{for } g \ne i
> \end{aligned}
> $$

> [!example]- If the pension's first $\$20{,}000$ is paid today, what are the 20 payments worth at 7%? {Example}
> - Each payment is one year earlier, so the present value is $1.07$ times $266{,}633.27$.
> - The present value is $285{,}297.60$.

## Valuing at a modified rate

Because $(1+g)v = \frac{1+g}{1+i}$, payments growing at rate $g$ and discounted at rate $i$ are valued as level payments at a rate $j$, where

> $$1 + j = \frac{1+i}{1+g}$$

> $$\text{PV} = \frac{P}{1+g}\,a_{\overline{n}|j}$$

- $a_{\overline{n}|j}$ is the present value of an [[Annuity Immediate|annuity-immediate]] of 1 for $n$ periods at rate $j$.
- For the annuity-due, the present value is $P\,\ddot{a}_{\overline{n}|j}$.

> [!example]- What is the pension worth at 7% when it is valued at the modified rate? {Example}
> - $j = 1.07/1.03 - 1 = 0.038835$.
> - $a_{\overline{20}|j} = 13.731613$.
> - The present value is $20{,}000 \times 13.731613/1.03 = 266{,}633.27$.

## Geometric perpetuity

When the payments go on forever and $g < i$, the present value one period before the first payment is

> $$\text{PV} = \frac{P}{i - g} \quad \text{for } g < i$$

- When payments fall by $r$ each period, the present value is $\frac{P}{i + r}$.
- When $g \ge i$, the payments' present values do not shrink, and the perpetuity has no finite value.

This is the [[Geometric Increasing Perpetuity|geometric increasing perpetuity]], the limit of the annuity's present value as $n$ grows.

> [!example]- A stock pays $\$5$ at the end of year 1, and dividends grow 2% a year forever. At 7%, what is it worth? {Example}
> - The present value is $5/(0.07 - 0.02) = 100$.

> [!trap] Raising $(1+g)$ to the power $n$ for the last payment
> The $n$th payment has had $n - 1$ increases, so it is $P(1+g)^{n-1}$. For the pension, the 20th payment is $20{,}000 \times 1.03^{19} = 35{,}070.12$, not $20{,}000 \times 1.03^{20}$.
