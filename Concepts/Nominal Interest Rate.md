---
verification:
  status: verified
  confidence: medium
  last_checked: 2026-12-11
  last_checked_by: agent:validate-v1
  content_hash: sha256:4690d199d0c9c9819c1ec385c722bb16c218dc9419e6bf04651063324cfc8e6f
  sources:
    - "SOA, Notation and terminology used for Exam FM (rev. Dec 2025), PDF p.1, sha256:f6cfa778c3c08d8118ff41f1cda86eda553cf5542b73ade914082fa55a292a0c — https://www.soa.org/globalassets/assets/Files/Edu/2019/exam-fm-notation-terminology2.pdf"
    - "SOA Financial Mathematics Exam syllabus, December 2026, Topic 1 Time Value of Money, learning outcomes a)-c), PDF p.2, sha256:b4189b65d60ab3c9250a8bf5ed48a28a8365c92ab7d673aba25d50ee339edb39 — https://www.soa.org/globalassets/assets/files/edu/2026/fall/syllabi/2026-12-exam-fm-syllabus.pdf"
    - "Finan, A Basic Course in the Theory of Interest and Derivatives Markets (Arkansas Tech, 2011), §9, PDF p.66-67, sha256:41664968f8b6dcf60e4af92ed71bad63eda94dded40bc63e619fd3c2755efa93 — https://web.archive.org/web/20110515191344/http://faculty.atu.edu/mfinan/actuarieshall/mainf.pdf"
    - "Finan, A Basic Course in the Theory of Interest and Derivatives Markets (Arkansas Tech, 2011), §10, PDF p.78, sha256:41664968f8b6dcf60e4af92ed71bad63eda94dded40bc63e619fd3c2755efa93 — https://web.archive.org/web/20110515191344/http://faculty.atu.edu/mfinan/actuarieshall/mainf.pdf"
    - "Finan, A Basic Course in the Theory of Interest and Derivatives Markets (Arkansas Tech, 2011), §10, PDF p.86-87, sha256:41664968f8b6dcf60e4af92ed71bad63eda94dded40bc63e619fd3c2755efa93 — https://web.archive.org/web/20110515191344/http://faculty.atu.edu/mfinan/actuarieshall/mainf.pdf"
    - "Broverman, Review of Calculator Functions for the Texas Instruments BA II Plus (SOA study note FM-23-05), PDF p.6, sha256:1b71586cc1b08d7bc36c04ecb3d4e6b367fce30f394e63efafc879e6b6e466fa — https://www.soa.org/globalassets/assets/files/edu/FM-23-05.pdf"
    - "Finan, A Basic Course in the Theory of Interest and Derivatives Markets, p.66, sha256:41664968f8b6dcf60e4af92ed71bad63eda94dded40bc63e619fd3c2755efa93 — https://web.archive.org/web/20110515191344/http://faculty.atu.edu/mfinan/actuarieshall/mainf.pdf"
    - "Finan, A Basic Course in the Theory of Interest and Derivatives Markets, p.86, sha256:41664968f8b6dcf60e4af92ed71bad63eda94dded40bc63e619fd3c2755efa93 — https://web.archive.org/web/20110515191344/http://faculty.atu.edu/mfinan/actuarieshall/mainf.pdf"
    - "Finan, A Basic Course in the Theory of Interest and Derivatives Markets, p.454, sha256:41664968f8b6dcf60e4af92ed71bad63eda94dded40bc63e619fd3c2755efa93 — https://web.archive.org/web/20110515191344/http://faculty.atu.edu/mfinan/actuarieshall/mainf.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Nominal Interest Rate.md
---

![[Media/Figures/Nominal_Interest_Rate.svg|340]]

A **Nominal Interest Rate** is an annual rate quoted for interest paid more than once a year. It is $m$ times the effective rate of interest for each $\frac{1}{m}$ of a year. A nominal rate $i^{(m)}$ [[Convertible m-thly|convertible $m$ times a year]] credits interest at the rate

> $$j = \frac{i^{(m)}}{m}$$

- $j$ is the [[Effective Rate|effective rate]] per $\frac{1}{m}$ of a year.

So the nominal rate is $i^{(m)} = m\,j$. A nominal rate of 12% convertible monthly is 1% effective per month. A question works in periods of $\frac{1}{m}$ of a year at the rate $i^{(m)}/m$, and a term of $n$ years is $mn$ periods. On a loan where only interest is paid each period, the interest each period is the principal times $i^{(m)}/m$.

> [!example]- What is $\$1{,}000$ worth after 3 years at 24% convertible monthly? {Example}
> - The rate per month is $0.24/12 = 2\%$, and 3 years is 36 months.
> - The accumulated value is $1{,}000 \times 1.02^{36} = 2{,}039.89$.

## Nominal yields on bonds

A bond's yield is usually quoted as a nominal annual rate convertible as often as the coupons are paid. The yield per coupon period is the nominal yield divided by $m$, and an $n$-year bond has $mn$ coupon periods. The coupon per period is the nominal coupon rate divided by $m$, times the face amount.

> [!example]- A 10-year bond pays coupons semiannually and is priced at a yield of 6% convertible semiannually. What yield rate and number of periods price it? {Example}
> - The yield per half-year is $6\% / 2 = 3\%$.
> - Ten years is $2 \times 10 = 20$ half-years.
> - The [[Bond Price|price]] is found at $i = 3\%$ over $n = 20$ periods.

When a question gives the effective rate per period and asks for the nominal rate, it is $m$ times that rate: a 2.5% effective rate per half-year is a nominal rate of $i^{(2)} = 5\%$.

## Nominal rate and effective rate

Compounding the rate per period over a year gives the annual effective rate, $(1 + i^{(m)}/m)^m - 1$. For the same effective rate, a nominal rate convertible more than once a year is lower than the effective rate, because interest credited within the year earns interest before the year ends. Solving for the nominal rate gives the [[Nominal Interest Rate Convertible m-thly|nominal rate convertible $m$-thly]] equivalent to an effective rate $i$, $i^{(m)} = m\left[(1+i)^{1/m} - 1\right]$. The effective rate per $\frac{1}{m}$ of a year equivalent to an annual effective rate $i$ is $(1+i)^{1/m} - 1$, not $i/m$.

> [!example]- What annual effective rate is equivalent to 6% convertible monthly? {Example}
> - The rate per month is $0.5\%$.
> - The annual effective rate is $1.005^{12} - 1 = 6.168\%$.

## Nominal rate as the rate before inflation

In the study of inflation, "nominal rate" also means the rate charged in the market, before the effect of inflation is removed. Its counterpart is the [[Real Rate of Interest|real rate of interest]].

> [!trap] Using the nominal rate as the rate per period
> At $i^{(4)} = 8\%$, a payment due in 2 years is discounted at $2\%$ a quarter for 8 quarters, to $1.02^{-8} = 0.853490$ per unit. Discounting at $8\%$ a year for 2 years gives $0.857339$, which is wrong.
