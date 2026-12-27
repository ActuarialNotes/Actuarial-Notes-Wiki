---
verification:
  status: verified
  confidence: medium
  last_checked: 2026-12-11
  last_checked_by: agent:validate-v1
  content_hash: sha256:8a278863e2f7de6e89fc3a31452152247d9382890f893c325746810947ff8aad
  sources:
    - "SOA, Notation and terminology used for Exam FM (rev. Dec 2025), PDF p.1, sha256:f6cfa778c3c08d8118ff41f1cda86eda553cf5542b73ade914082fa55a292a0c — https://www.soa.org/globalassets/assets/Files/Edu/2019/exam-fm-notation-terminology2.pdf"
    - "SOA, Notation and terminology used for Exam FM (rev. Dec 2025), PDF p.2, sha256:f6cfa778c3c08d8118ff41f1cda86eda553cf5542b73ade914082fa55a292a0c — https://www.soa.org/globalassets/assets/Files/Edu/2019/exam-fm-notation-terminology2.pdf"
    - "SOA Financial Mathematics Exam syllabus, December 2026, Topic 1 Time Value of Money (5-15%), learning outcomes a)-d), PDF p.2, sha256:b4189b65d60ab3c9250a8bf5ed48a28a8365c92ab7d673aba25d50ee339edb39 — https://www.soa.org/globalassets/assets/files/edu/2026/fall/syllabi/2026-12-exam-fm-syllabus.pdf"
    - "SOA Financial Mathematics Exam syllabus, December 2026, Topic 3 Loans (15-25%), learning outcomes a)-b), PDF p.3, sha256:b4189b65d60ab3c9250a8bf5ed48a28a8365c92ab7d673aba25d50ee339edb39 — https://www.soa.org/globalassets/assets/files/edu/2026/fall/syllabi/2026-12-exam-fm-syllabus.pdf"
    - "Finan, A Basic Course in the Theory of Interest and Derivatives Markets (Arkansas Tech, 2011), §1 The Meaning of Interest, Practice Problems 1.5-1.7, PDF p.12, sha256:41664968f8b6dcf60e4af92ed71bad63eda94dded40bc63e619fd3c2755efa93 — https://web.archive.org/web/20110515191344/http://faculty.atu.edu/mfinan/actuarieshall/mainf.pdf"
    - "Finan, A Basic Course in the Theory of Interest and Derivatives Markets (Arkansas Tech, 2011), §6 Exponential Accumulation Functions: Compound Interest (Example 6.2), PDF p.44, sha256:41664968f8b6dcf60e4af92ed71bad63eda94dded40bc63e619fd3c2755efa93 — https://web.archive.org/web/20110515191344/http://faculty.atu.edu/mfinan/actuarieshall/mainf.pdf"
    - "Finan, A Basic Course in the Theory of Interest and Derivatives Markets (Arkansas Tech, 2011), §10 Force of Interest: Continuous Compounding, PDF p.78, sha256:41664968f8b6dcf60e4af92ed71bad63eda94dded40bc63e619fd3c2755efa93 — https://web.archive.org/web/20110515191344/http://faculty.atu.edu/mfinan/actuarieshall/mainf.pdf"
    - "Finan, A Basic Course in the Theory of Interest and Derivatives Markets (Arkansas Tech, 2011), §11 Time Varying Interest Rates, PDF p.93, sha256:41664968f8b6dcf60e4af92ed71bad63eda94dded40bc63e619fd3c2755efa93 — https://web.archive.org/web/20110515191344/http://faculty.atu.edu/mfinan/actuarieshall/mainf.pdf"
    - "Finan, A Basic Course in the Theory of Interest and Derivatives Markets (Arkansas Tech, 2011), §14 Solving for Unknown Time, PDF p.116, sha256:41664968f8b6dcf60e4af92ed71bad63eda94dded40bc63e619fd3c2755efa93 — https://web.archive.org/web/20110515191344/http://faculty.atu.edu/mfinan/actuarieshall/mainf.pdf"
    - "Finan, A Basic Course in the Theory of Interest and Derivatives Markets (Arkansas Tech, 2011), §14 Solving for Unknown Time (Rule of 72), PDF p.117, sha256:41664968f8b6dcf60e4af92ed71bad63eda94dded40bc63e619fd3c2755efa93 — https://web.archive.org/web/20110515191344/http://faculty.atu.edu/mfinan/actuarieshall/mainf.pdf"
    - "Finan, A Basic Course in the Theory of Interest and Derivatives Markets (Arkansas Tech, 2011), §19 Solving for the Unknown Number of Payments of an Annuity, PDF p.184, sha256:41664968f8b6dcf60e4af92ed71bad63eda94dded40bc63e619fd3c2755efa93 — https://web.archive.org/web/20110515191344/http://faculty.atu.edu/mfinan/actuarieshall/mainf.pdf"
    - "SOA, Notation and terminology used for Exam FM, pp.1-2, sha256:f6cfa778c3c08d8118ff41f1cda86eda553cf5542b73ade914082fa55a292a0c — https://www.soa.org/globalassets/assets/Files/Edu/2019/exam-fm-notation-terminology2.pdf"
    - "Finan, A Basic Course in the Theory of Interest and Derivatives Markets, pp.116-117, sha256:41664968f8b6dcf60e4af92ed71bad63eda94dded40bc63e619fd3c2755efa93 — https://web.archive.org/web/20110515191344/http://faculty.atu.edu/mfinan/actuarieshall/mainf.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Number of Periods.md
---

The **Number of Periods** is the length of time over which an amount is [[Accumulated Value|accumulated]] or [[Present Value|discounted]], counted in periods of the [[Interest Rate|interest rate]]. It is the unknown found when the rate, the present value and the [[Future Value|future value]] are given.

Under [[Compound Interest|compound interest]] at an [[Effective Rate|effective rate]] $i$ per period, the number of periods for a present value to grow to a future value is

> $$n = \frac{\ln(\text{FV}/\text{PV})}{\ln(1+i)}$$

- The formula solves $\text{FV} = \text{PV}\,(1+i)^n$ by taking logarithms.

An equation of the form $(1+i)^{-n} = x$ is solved the same way, as $n = -\ln x / \ln(1+i)$. The number of periods need not be a whole number.

> [!example]- At an effective annual rate of 4%, how long does $\$2{,}000{,}000$ take to grow to $\$2{,}500{,}000$? {Example}
> - The growth factor is $2{,}500{,}000 / 2{,}000{,}000 = 1.25$.
> - The number of years is $n = \ln 1.25 / \ln 1.04 = 0.223144 / 0.039221 = 5.69$.

## Periods of a nominal rate

The number of periods is in the unit of the rate. A [[Nominal Interest Rate|nominal rate]] $i^{(m)}$ is a rate of $i^{(m)}/m$ per $\frac{1}{m}$ of a year, so the formula with that rate gives $n$ in $m$ths of a year. Dividing by $m$ gives years. A period is 6 months when $m = 2$ and 1 month when $m = 12$.

> [!example]- At 6% convertible monthly, how long does an amount take to double? {Example}
> - The rate is $0.06/12 = 0.5\%$ a month.
> - The number of months is $\ln 2 / \ln 1.005 = 138.98$.
> - Dividing by 12, this is $11.58$ years.

## Simple interest

Under [[Simple Interest|simple interest]] at rate $i$, the time for a present value to grow to a future value is

> $$t = \frac{\text{FV}/\text{PV} - 1}{i}$$

> [!example]- At 4% simple interest, how long does $\$2{,}000{,}000$ take to grow to $\$2{,}500{,}000$? {Example}
> - The growth factor is $1.25$, so the interest earned is $0.25$ of the amount invested.
> - The time is $t = 0.25 / 0.04 = 6.25$ years, longer than the $5.69$ years under compound interest.

## Under an accumulation function

For an [[Accumulation Function|accumulation function]] $a(t)$, the time $t$ solves $a(t) = \text{FV}/\text{PV}$. Under a constant [[Force of Interest|force of interest]] $\delta$, $n = \ln(\text{FV}/\text{PV})/\delta$. Under a [[Variable Force of Interest|varying force]] $\delta_t$, the time $n$ solves

> $$\int_0^n \delta_t\,dt = \ln\frac{\text{FV}}{\text{PV}}$$

> [!example]- Under the force of interest $\delta_t = 0.02 + 0.004t$, how long does a deposit take to grow to 150% of its amount? {Example}
> - The integral is $\int_0^n (0.02 + 0.004t)\,dt = 0.02n + 0.002n^2$.
> - Setting it equal to $\ln 1.5 = 0.405465$ gives $0.002n^2 + 0.02n - 0.405465 = 0$.
> - The positive root of this quadratic is $n = 10.09$ years.

## Number of payments

For an annuity, a loan or a [[Bond Price|bond]], the number of payments is found by solving the equation of value for $v^n$ or $(1+i)^n$ and taking logarithms. When the answer is not a whole number, a question that asks when a target is first reached takes the next whole period. A loan with a non-integer term ends with a smaller [[Drop Payment|drop payment]] or a larger [[Balloon Payment|balloon payment]].

> [!example]- Deposits of $\$1{,}000$ are made at the end of each year into a fund earning 5%. How many deposits does the fund need to reach $\$10{,}000$? {Example}
> - The equation of value is $1{,}000\,s_{\overline{n}|0.05} = 10{,}000$, so $\frac{(1.05)^n - 1}{0.05} = 10$.
> - This gives $(1.05)^n = 1.5$ and $n = \ln 1.5 / \ln 1.05 = 8.31$.
> - After 8 deposits the fund holds $9{,}549.11$, short of the target.
> - The fund needs 9 deposits, after which it holds $11{,}026.56$.
