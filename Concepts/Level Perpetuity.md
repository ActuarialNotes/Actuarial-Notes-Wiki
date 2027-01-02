---
verification:
  status: verified
  confidence: medium
  last_checked: 2027-01-02
  last_checked_by: agent:validate-v1
  content_hash: sha256:2397f918c6f4c40a790b75be5edc41f9447f3f0c97fc8661d5f2a2dec91adc05
  sources:
    - "Finan, A Basic Course in the Theory of Interest and Derivatives Markets (Arkansas Tech, 2011), §18 Annuities with Infinite Payments: Perpetuities, PDF p.176-177, sha256:41664968f8b6dcf60e4af92ed71bad63eda94dded40bc63e619fd3c2755efa93 — https://web.archive.org/web/20110515191344/http://faculty.atu.edu/mfinan/actuarieshall/mainf.pdf"
    - "SOA Exam FM Sample Solutions (rev. Aug 2026), Q 4, solutions PDF p.4, sha256:ae4ec6082b43944a0c44cefaf02cdc24cf2e011dcd57366ea5f9cb32d3323f69 — https://www.soa.org/globalassets/assets/files/edu/2018/2018-10-exam-fm-sample-solutions.pdf"
    - "SOA Financial Mathematics Exam syllabus, December 2026, Topic 2 Annuities/cash flows with non-contingent payments (20-30%), learning outcomes a)-b), PDF p.3, sha256:b4189b65d60ab3c9250a8bf5ed48a28a8365c92ab7d673aba25d50ee339edb39 — https://www.soa.org/globalassets/assets/files/edu/2026/fall/syllabi/2026-12-exam-fm-syllabus.pdf"
    - "Finan, A Basic Course in the Theory of Interest and Derivatives Markets, p.144-147, 157-161, 168, 176-178, 184, 192, 210-213, 218-220, 228-232, 237-239, 268, sha256:41664968f8b6dcf60e4af92ed71bad63eda94dded40bc63e619fd3c2755efa93 — https://web.archive.org/web/20110515191344/http://faculty.atu.edu/mfinan/actuarieshall/mainf.pdf"
    - "SOA, Notation and terminology used for Exam FM, p.1-2, sha256:f6cfa778c3c08d8118ff41f1cda86eda553cf5542b73ade914082fa55a292a0c — https://www.soa.org/globalassets/assets/Files/Edu/2019/exam-fm-notation-terminology2.pdf"
    - "Alghamdi, ACTU 371 (King Saud University), Chapter 2: Annuities, Theorem, perpetuity-immediate PV = P/i, perpetuity-due PV = P/d (PDF p.30), read 2027-01-02, sha256:8f8f11da08f1858aae9b2c613448d9def5a89335f820f838a18b6413e5a02fa4 — https://faculty.ksu.edu.sa/sites/default/files/__ACTU371_CH2MN_5.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Level Perpetuity.md
---

![[Media/Figures/Level_Perpetuity.svg|340]]

A **Level Perpetuity** is a [[Perpetuity|perpetuity]] whose payments are all the same amount. For a payment $K$ at the end of each period forever, at an [[Effective Rate|effective rate]] $i$ per period, the present value one period before the first payment is

> $$\text{PV} = \frac{K}{i} \quad \text{(immediate)}$$

When the payments are made at the start of each period, the present value at the first payment is

> $$\text{PV} = \frac{K}{d} \quad \text{(due)}$$

- $d = \frac{i}{1+i}$ is the [[Effective Discount Rate|effective rate of discount]], so $\frac{K}{d} = K + \frac{K}{i}$.

> [!idea] The idea
> A fund of $\frac{K}{i}$ earns exactly $K$ of interest each period, so it can pay $K$ forever without falling.

> [!example]- At $i = 4\%$, what fund pays a scholarship of $\$50{,}000$ at the end of each year forever? {Example}
> - The payments form a level perpetuity-immediate.
> - The fund is $\frac{50{,}000}{0.04} = 1{,}250{,}000$.

## Finding the payment from a price

A price or a fund buys a level perpetuity-immediate whose payment is

> $$K = i \times \text{PV}$$

- For a perpetuity-due the payment is $K = d \times \text{PV}$.

A fund built up by deposits buys the perpetuity on the date the deposits end. Its accumulated value on that date is the perpetuity's present value.

> [!example]- A fund gets $\$2{,}000$ at the end of each year for 20 years at $i = 5\%$, then buys a level perpetuity-immediate at $5\%$. What is its payment? {Example}
> - The fund at time 20 is $2{,}000\,s_{\overline{20}|} = 2{,}000 \times 33.065954 = 66{,}131.91$.
> - The perpetuity pays $K = 0.05 \times 66{,}131.91 = 3{,}306.60$ a year, from time 21.

## Deferred level perpetuity

When the first payment is at time $t + 1$, the value at time $t$ is $\frac{K}{i}$. The present value at time 0 is

> $$\text{PV} = v^t\,\frac{K}{i}$$

- $t$ is the number of periods from time 0 to one period before the first payment.

Payments that all fall a fraction $f$ of a period earlier are worth $(1+i)^f$ times as much. Valued just after a payment, the payments still to come form a new perpetuity-immediate, worth $\frac{K}{i}$ again.

> [!example]- At $i = 5\%$, $\$1{,}000$ is paid at the end of each year forever, starting at the end of year 6. What is the present value? {Example}
> - The first payment is at time 6, so $\frac{K}{i} = 20{,}000$ is the value at time 5.
> - Discounting 5 years, $v^5 = (1.05)^{-5} = 0.783526$.
> - The present value is $20{,}000 \times 0.783526 = 15{,}670.52$.

## Payments less often than each period

A level perpetuity paying $K$ at the end of every $k$ periods, at an effective rate $i$ per period, has present value

> $$\text{PV} = \frac{K}{(1+i)^k - 1}$$

- $(1+i)^k - 1$ is the effective rate for $k$ periods.

Paid at the start of every $k$ periods, the perpetuity is worth $K$ more, for the payment made at once.

> [!example]- At $i = 5\%$, $\$1{,}000$ is paid every 3 years forever, the first at the end of year 3. What is it worth? {Example}
> - The effective rate for 3 years is $(1.05)^3 - 1 = 0.157625$.
> - The present value is $\frac{1{,}000}{0.157625} = 6{,}344.17$.
> - With the first payment today, it would be worth $1{,}000 + 6{,}344.17 = 7{,}344.17$.

> [!trap] Discounting a deferred perpetuity one period too far
> The value $\frac{K}{i}$ sits one period before the first payment. For $\$1{,}000$ a year from the end of year 6 at $5\%$, discount $20{,}000$ for 5 years, to $15{,}670.52$. Discounting it for 6 years gives $14{,}924.31$, which is wrong.
