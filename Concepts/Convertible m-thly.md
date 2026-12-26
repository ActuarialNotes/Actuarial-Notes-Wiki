---
verification:
  status: verified
  confidence: medium
  last_checked: 2026-12-11
  last_checked_by: agent:validate-v1
  content_hash: sha256:fb08e8c285332e5c3100849fb1c1c7c2f7aad170ea94bbd88afa431259044a31
  sources:
    - "SOA, Notation and terminology used for Exam FM (rev. Dec 2025), PDF p.1, sha256:f6cfa778c3c08d8118ff41f1cda86eda553cf5542b73ade914082fa55a292a0c — https://www.soa.org/globalassets/assets/Files/Edu/2019/exam-fm-notation-terminology2.pdf"
    - "SOA Financial Mathematics Exam syllabus, December 2026, Topic 1 Time Value of Money, learning outcomes a)-c), PDF p.2, sha256:b4189b65d60ab3c9250a8bf5ed48a28a8365c92ab7d673aba25d50ee339edb39 — https://www.soa.org/globalassets/assets/files/edu/2026/fall/syllabi/2026-12-exam-fm-syllabus.pdf"
    - "Finan, A Basic Course in the Theory of Interest and Derivatives Markets (Arkansas Tech, 2011), §9, PDF p.66-67, sha256:41664968f8b6dcf60e4af92ed71bad63eda94dded40bc63e619fd3c2755efa93 — https://web.archive.org/web/20110515191344/http://faculty.atu.edu/mfinan/actuarieshall/mainf.pdf"
    - "Finan, A Basic Course in the Theory of Interest and Derivatives Markets (Arkansas Tech, 2011), §10, PDF p.78-79, sha256:41664968f8b6dcf60e4af92ed71bad63eda94dded40bc63e619fd3c2755efa93 — https://web.archive.org/web/20110515191344/http://faculty.atu.edu/mfinan/actuarieshall/mainf.pdf"
    - "Broverman, Review of Calculator Functions for the Texas Instruments BA II Plus (SOA study note FM-23-05), PDF p.6, sha256:1b71586cc1b08d7bc36c04ecb3d4e6b367fce30f394e63efafc879e6b6e466fa — https://www.soa.org/globalassets/assets/files/edu/FM-23-05.pdf"
    - "Finan, A Basic Course in the Theory of Interest and Derivatives Markets, p.66, sha256:41664968f8b6dcf60e4af92ed71bad63eda94dded40bc63e619fd3c2755efa93 — https://web.archive.org/web/20110515191344/http://faculty.atu.edu/mfinan/actuarieshall/mainf.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Convertible m-thly.md
---

![[Media/Figures/Convertible_m-thly.svg|340]]

A rate is **Convertible m-thly** when interest is paid, and reinvested, $m$ times in each period the rate is quoted for. Each $\frac{1}{m}$ of the period is an interest conversion period, and the rate per conversion period is the quoted rate divided by $m$. "Payable $m$-thly" and "compounded $m$ times a year" mean the same.

| Words in a question | $m$ | Conversion period |
| :--- | ---: | :--- |
| Convertible semiannually | 2 | half a year |
| Convertible quarterly | 4 | 3 months |
| Convertible monthly | 12 | 1 month |
| Convertible daily | 365 | 1 day |

A rate of interest convertible $m$-thly is the [[Nominal Interest Rate Convertible m-thly|nominal interest rate]] $i^{(m)}$, paid at the end of each conversion period. A rate of discount convertible $m$-thly is the [[Nominal Discount Rate Convertible m-thly|nominal discount rate]] $d^{(m)}$, paid at the start of each one. Over $t$ years at $i^{(m)}$ there are $mt$ conversion periods, so 1 accumulates to

> $$\left(1 + \frac{i^{(m)}}{m}\right)^{mt}$$

A rate convertible $m$-thly is equivalent to the annual effective rate $i$ with $1 + i = \left(1 + i^{(m)}/m\right)^m$. It is equivalent to the [[Force of Interest|force of interest]] $\delta = m \ln\left(1 + i^{(m)}/m\right)$.

> [!example]- At 7% convertible semiannually, what is the present value of $\$8{,}000$ due in 5 years, and at 7% payable in advance and convertible semiannually? {Example}
> - At 7% convertible semiannually, the rate is $3.5\%$ for each of 10 half-years: $8{,}000 \times 1.035^{-10} = 5{,}671.35$.
> - At 7% payable in advance, the discount rate is $3.5\%$ for each of 10 half-years: $8{,}000 \times 0.965^{10} = 5{,}602.26$.

## Payments made more or less often than interest is converted

When payments are made at a different frequency from the conversion period, the rate is first turned into the [[Effective Rate|effective rate]] for the payment period. A rate $j$ per conversion period gives $(1+j)^k - 1$ over $k$ conversion periods. An annual effective rate $i$ gives the monthly rate $j$ by solving $(1+j)^{12} = 1 + i$.

> [!example]- Payments are monthly, and the rate is 8% convertible quarterly. What is the effective rate per month? {Example}
> - The rate per quarter is $2\%$.
> - A quarter is 3 months, so the monthly rate $j$ satisfies $(1+j)^3 = 1.02$.
> - $j = 1.02^{1/3} - 1 = 0.6623\%$.
