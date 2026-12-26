---
verification:
  status: verified
  confidence: medium
  last_checked: 2026-12-11
  last_checked_by: agent:validate-v1
  content_hash: sha256:092617d95ef2afd681ea8d4c223bb3197592b1e16e3efd7246cd8b8e74534705
  sources:
    - "Finan, A Basic Course in the Theory of Interest and Derivatives Markets (Arkansas Tech, 2011), Part 'The Basics of Annuity Theory' introduction, PDF p.143, sha256:41664968f8b6dcf60e4af92ed71bad63eda94dded40bc63e619fd3c2755efa93 — https://web.archive.org/web/20110515191344/http://faculty.atu.edu/mfinan/actuarieshall/mainf.pdf"
    - "Finan, A Basic Course in the Theory of Interest and Derivatives Markets (Arkansas Tech, 2011), §22 Annuities Payable at a Different Frequency than Interest is Convertible, PDF p.206, sha256:41664968f8b6dcf60e4af92ed71bad63eda94dded40bc63e619fd3c2755efa93 — https://web.archive.org/web/20110515191344/http://faculty.atu.edu/mfinan/actuarieshall/mainf.pdf"
    - "Finan, A Basic Course in the Theory of Interest and Derivatives Markets (Arkansas Tech, 2011), §24 Analysis of Annuities Payable More Frequently than Interest is Convertible, PDF p.218-220, sha256:41664968f8b6dcf60e4af92ed71bad63eda94dded40bc63e619fd3c2755efa93 — https://web.archive.org/web/20110515191344/http://faculty.atu.edu/mfinan/actuarieshall/mainf.pdf"
    - "SOA Financial Mathematics Exam syllabus, December 2026, Topic 3 Loans (15-25%), learning outcomes a)-b), PDF p.3, sha256:b4189b65d60ab3c9250a8bf5ed48a28a8365c92ab7d673aba25d50ee339edb39 — https://www.soa.org/globalassets/assets/files/edu/2026/fall/syllabi/2026-12-exam-fm-syllabus.pdf"
    - "SOA, Notation and terminology used for Exam FM (rev. Dec 2025), PDF p.1, sha256:f6cfa778c3c08d8118ff41f1cda86eda553cf5542b73ade914082fa55a292a0c — https://www.soa.org/globalassets/assets/Files/Edu/2019/exam-fm-notation-terminology2.pdf"
    - "Finan, A Basic Course in the Theory of Interest and Derivatives Markets, §22-24 annuities payable at a different frequency, PDF p.206-207, 210-211, 218, sha256:41664968f8b6dcf60e4af92ed71bad63eda94dded40bc63e619fd3c2755efa93 — https://web.archive.org/web/20110515191344/http://faculty.atu.edu/mfinan/actuarieshall/mainf.pdf"
    - "Finan, A Basic Course in the Theory of Interest and Derivatives Markets, Basics of Annuity Theory, §15-16, PDF p.143-145, 157, sha256:41664968f8b6dcf60e4af92ed71bad63eda94dded40bc63e619fd3c2755efa93 — https://web.archive.org/web/20110515191344/http://faculty.atu.edu/mfinan/actuarieshall/mainf.pdf"
    - "SOA, Notation and terminology used for Exam FM, p.1-2, sha256:f6cfa778c3c08d8118ff41f1cda86eda553cf5542b73ade914082fa55a292a0c — https://www.soa.org/globalassets/assets/Files/Edu/2019/exam-fm-notation-terminology2.pdf"
  open_findings: 1
  open_critical: 0
  log: .verify/Concepts/Payment Period.md
---

The **Payment Period** of an annuity or loan is the interval between successive payments. Annuity formulas work in payment periods: the rate in $a_{\overline{n}|}$ or $s_{\overline{n}|}$ is the effective rate per payment period, and $n$ is the number of payment periods.

With $m$ payments a year for $T$ years there are $mT$ payments. Two rates are equivalent when they give the same accumulation over the same time, so the effective rate $j$ per payment period equivalent to an [[Effective Rate|effective annual rate]] $i$ is

> $$j = (1+i)^{1/m} - 1$$

- In the other direction, $i = (1+j)^m - 1$.

When the rate is a [[Nominal Interest Rate Convertible m-thly|nominal rate]] $i^{(k)}$ convertible $k$ times a year, the rate per conversion period is $i^{(k)}/k$, and the equivalent rate per payment period is

> $$j = \left(1 + \frac{i^{(k)}}{k}\right)^{k/m} - 1$$

- When $k = m$, the payments fall on the conversion dates and $j = i^{(m)}/m$.

Instead of converting the rate, time can be measured in the rate's own period. A payment at month 5 is $5/3$ quarters away and is discounted at a quarterly effective rate $k$ by $(1+k)^{-5/3}$.

> [!example]- A $\$300{,}000$ mortgage is repaid monthly over 25 years at 5% convertible semiannually. What is the monthly payment? {Example}
> - The rate per half-year is $2.5\%$, so $j = (1.025)^{2/12} - 1 = 0.0041239$ per month.
> - There are $12 \times 25 = 300$ payments, and $a_{\overline{300}|j} = 171.938004$.
> - The monthly payment is $300{,}000/171.938004 = 1{,}744.81$.

## Payments less frequent than the interest period

When payments are made every $k$ years, each $k$-year period is one payment period, at the effective rate $(1+i)^k - 1$. A payment of 1 at the end of every $k$ years, over a term of $n$ years, has present value

> $$\text{PV} = \frac{a_{\overline{n}|}}{s_{\overline{k}|}}$$

- $a_{\overline{n}|}$ and $s_{\overline{k}|}$ are at the annual rate $i$.
- $n$ is a multiple of $k$.

A [[Perpetuity|perpetuity]] paying 1 at the end of every $k$ years has present value $\frac{1}{(1+i)^k - 1}$, which is also $\frac{v^k}{1 - v^k}$ with $v = \frac{1}{1+i}$.

> [!example]- At 6%, what is the present value of $\$1{,}000$ at the end of every 5 years for 30 years, and of the same payments forever? {Example}
> - $a_{\overline{30}|} = 13.764831$ and $s_{\overline{5}|} = 5.637093$.
> - The 6 payments are worth $1{,}000 \times 13.764831/5.637093 = 2{,}441.83$.
> - The 5-year rate is $1.06^5 - 1 = 0.338226$, so the perpetuity is worth $1{,}000/0.338226 = 2{,}956.61$.

## Payments more frequent than the interest period

When payments are made $m$ times a year, the rate per payment period is $j$ above. A perpetuity paying $P$ at the end of every $\frac{1}{m}$ year is worth $P/j$, the same as $\frac{P v^{1/m}}{1 - v^{1/m}}$ at the annual rate.

The annual rate can also be kept, with $m$-thly symbols. The present value of 1 a year for $n$ years, paid in $m$ instalments of $\frac{1}{m}$ at the end of each $\frac{1}{m}$ year, is

> $$a^{(m)}_{\overline{n}|} = \frac{1 - v^n}{i^{(m)}}$$

- $i^{(m)} = m\,j$ is the nominal rate convertible $m$ times a year equivalent to $i$.

Two streams paid at different frequencies, such as monthly deposits and annual withdrawals, are each valued at the rate for their own payment period, then brought to the same date.

> [!example]- At an effective annual rate of 8%, what is the present value of $\$1{,}200$ a year for 10 years, paid in monthly instalments of $\$100$ at the end of each month? {Example}
> - $j = 1.08^{1/12} - 1 = 0.0064340$, so $i^{(12)} = 12j = 0.077208$.
> - $1 - v^{10} = 1 - 1.08^{-10} = 0.536807$.
> - The present value is $1{,}200 \times 0.536807/0.077208 = 8{,}343.24$.

## Solving for the rate

The rate per payment period is found from the equation of value, such as $L = P\,a_{\overline{n}|j}$ for a loan of $L$ repaid by $n$ payments of $P$, where $a_{\overline{n}|j} = \frac{1 - (1+j)^{-n}}{j}$. It has no closed form and is solved numerically, with a calculator. The annual rate follows as $i = (1+j)^m - 1$, or as the nominal rate $i^{(m)} = m\,j$.

> [!example]- A $\$10{,}000$ loan is repaid by 60 monthly payments of $\$200$ at the end of each month. What are the monthly rate and the annual effective rate? {Example}
> - Solving $200\,a_{\overline{60}|j} = 10{,}000$ numerically gives $j = 0.0061834$ per month.
> - The nominal rate convertible monthly is $12j = 7.42\%$.
> - The annual effective rate is $(1.0061834)^{12} - 1 = 7.68\%$.

> [!trap] Dividing an effective annual rate by 12
> Only a nominal rate convertible monthly is divided by 12. An effective annual rate of 8% is $1.08^{1/12} - 1 = 0.6434\%$ a month, not $8\%/12 = 0.6667\%$.
