---
verification:
  status: verified
  confidence: medium
  last_checked: 2026-12-11
  last_checked_by: agent:validate-v1
  content_hash: sha256:3137e7b9c67dc4ee699328aa695ce5f82402a024d592d1fd43fc1d396ea615a9
  sources:
    - "Finan, A Basic Course in the Theory of Interest and Derivatives Markets, p.218-219, sha256:41664968f8b6dcf60e4af92ed71bad63eda94dded40bc63e619fd3c2755efa93 — https://web.archive.org/web/20110515191344/http://faculty.atu.edu/mfinan/actuarieshall/mainf.pdf"
    - "SOA, Notation and terminology used for Exam FM, p.1, sha256:f6cfa778c3c08d8118ff41f1cda86eda553cf5542b73ade914082fa55a292a0c — https://www.soa.org/globalassets/assets/Files/Edu/2019/exam-fm-notation-terminology2.pdf"
    - "SOA Financial Mathematics Exam syllabus, December 2026, p.3, sha256:b4189b65d60ab3c9250a8bf5ed48a28a8365c92ab7d673aba25d50ee339edb39 — https://www.soa.org/globalassets/assets/files/edu/2026/fall/syllabi/2026-12-exam-fm-syllabus.pdf"
    - "Finan, A Basic Course in the Theory of Interest and Derivatives Markets (Arkansas Tech, 2011), §24 annuities payable more frequently than interest is convertible, PDF p.218-219, sha256:41664968f8b6dcf60e4af92ed71bad63eda94dded40bc63e619fd3c2755efa93 — https://web.archive.org/web/20110515191344/http://faculty.atu.edu/mfinan/actuarieshall/mainf.pdf"
    - "Finan, A Basic Course in the Theory of Interest and Derivatives Markets (Arkansas Tech, 2011), §28 varying m-thly annuities, PDF p.259, sha256:41664968f8b6dcf60e4af92ed71bad63eda94dded40bc63e619fd3c2755efa93 — https://web.archive.org/web/20110515191344/http://faculty.atu.edu/mfinan/actuarieshall/mainf.pdf"
    - "Finan, A Basic Course in the Theory of Interest and Derivatives Markets, p.144-147, 157-161, 168, 176-178, 184, 192, 210-213, 218-220, 228-232, 237-239, 268, sha256:41664968f8b6dcf60e4af92ed71bad63eda94dded40bc63e619fd3c2755efa93 — https://web.archive.org/web/20110515191344/http://faculty.atu.edu/mfinan/actuarieshall/mainf.pdf"
    - "SOA, Notation and terminology used for Exam FM, p.1-2, sha256:f6cfa778c3c08d8118ff41f1cda86eda553cf5542b73ade914082fa55a292a0c — https://www.soa.org/globalassets/assets/Files/Edu/2019/exam-fm-notation-terminology2.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Payable m-thly.md
---

![[Media/Figures/Payable_m-thly.svg|340]]

An annuity is **Payable m-thly** when it makes $m$ payments a year, each of $\frac{1}{m}$ of the year's total. For payments of $\frac{1}{m}$ at the end of each $m$th of a year for $n$ years, at an effective annual rate $i$, the present value is

> $$a^{(m)}_{\overline{n}|} = \frac{1 - v^n}{i^{(m)}}$$

- $i^{(m)}$ is the [[Nominal Interest Rate Convertible m-thly|nominal rate of interest convertible $m$-thly]] equal to $i$, with $1 + i = \left(1 + \frac{i^{(m)}}{m}\right)^m$.
- $v = \frac{1}{1+i}$.

The symbol counts the 1 paid over each year, not each payment. A payment of $K$ at the end of each month has present value $12K\,a^{(12)}_{\overline{n}|}$, over $12n$ payments.

> [!example]- At $i = 6\%$, what is $\$100$ at the end of each month for 10 years worth today? {Example}
> - The nominal rate is $i^{(12)} = 12\left[(1.06)^{1/12} - 1\right] = 0.058411$.
> - The annuity factor is $a^{(12)}_{\overline{10}|} = \frac{1 - (1.06)^{-10}}{0.058411} = 7.560360$.
> - The payments total $1{,}200$ a year, so the present value is $1{,}200 \times 7.560360 = 9{,}072.43$.

## Annuity-due payable m-thly

When each $\frac{1}{m}$ is paid at the start of each $m$th of a year, the present value is

> $$\ddot{a}^{(m)}_{\overline{n}|} = \frac{1 - v^n}{d^{(m)}}$$

- $d^{(m)}$ is the [[Nominal Discount Rate Convertible m-thly|nominal rate of discount convertible $m$-thly]], with $1 - d = \left(1 - \frac{d^{(m)}}{m}\right)^m$.

A premium of $P$ at the start of each month has an annual rate of $12P$ and a present value of $12P\,\ddot{a}^{(12)}$.

> [!example]- At $i = 5\%$, what is rent of $\$1{,}500$ at the start of each month for 5 years worth today? {Example}
> - The nominal rate of discount is $d^{(12)} = 12\left[1 - (1.05)^{-1/12}\right] = 0.048691$.
> - The annuity factor is $\ddot{a}^{(12)}_{\overline{5}|} = \frac{1 - (1.05)^{-5}}{0.048691} = 4.445859$.
> - The rent totals $18{,}000$ a year, so the present value is $18{,}000 \times 4.445859 = 80{,}025.47$.

## Accumulated value

The accumulated value just after the last payment of an annuity-immediate payable $m$-thly is

> $$s^{(m)}_{\overline{n}|} = \frac{(1+i)^n - 1}{i^{(m)}}$$

For the annuity-due, one $m$th of a year after the last payment, $d^{(m)}$ replaces $i^{(m)}$.

> [!example]- $\$250$ is deposited at the end of each month for 10 years at $i = 6\%$. What is the fund just after the last deposit? {Example}
> - The deposits total $3{,}000$ a year, and $i^{(12)} = 0.058411$.
> - The annuity factor is $s^{(12)}_{\overline{10}|} = \frac{(1.06)^{10} - 1}{0.058411} = 13.539454$.
> - The fund is $3{,}000 \times 13.539454 = 40{,}618.36$.

## Valuing at the rate per payment period

The same payments are $mn$ payments of $\frac{1}{m}$ at the effective rate per $m$th of a year, $j = (1+i)^{1/m} - 1$. So the present value is also

> $$a^{(m)}_{\overline{n}|} = \frac{1}{m}\,a_{\overline{mn}|j}$$

> $$a^{(m)}_{\overline{n}|} = \frac{i}{i^{(m)}}\,a_{\overline{n}|}$$

- $\frac{i}{i^{(m)}} = s^{(m)}_{\overline{1}|}$ is the value at the end of a year of that year's $m$ payments of $\frac{1}{m}$.
- $a_{\overline{n}|} = \frac{1 - v^n}{i}$ is the [[Annuity Immediate|annuity-immediate]] of 1 per year.

When the payments are level within each year but change from year to year, each year's payments are replaced by their value at the end of that year. The yearly amounts are then valued at $i$.

> [!example]- At $i = 6\%$, what is $\$100$ at the end of each month for 10 years worth, valued at the monthly rate? {Example}
> - The monthly rate is $j = (1.06)^{1/12} - 1 = 0.486755\%$.
> - There are 120 payments, so the present value is $100\,a_{\overline{120}|j} = 9{,}072.43$, as above.

> [!trap] Multiplying by the monthly payment
> $a^{(12)}_{\overline{n}|}$ values 1 a year paid in twelve parts. For $\$100$ a month for 10 years at $6\%$, the present value is $1{,}200 \times 7.560360 = 9{,}072.43$. Multiplying $7.560360$ by $100$ gives $756.04$, which is wrong.
