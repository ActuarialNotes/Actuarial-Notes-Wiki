---
verification:
  status: verified
  confidence: medium
  last_checked: 2027-01-02
  last_checked_by: agent:validate-v1
  content_hash: sha256:1cbea15247d3deec8ed027214c4c7a1fb7491eec4a39810bd29f9067bb9cb5a6
  sources:
    - "SOA, Notation and terminology used for Exam FM, p.1, sha256:f6cfa778c3c08d8118ff41f1cda86eda553cf5542b73ade914082fa55a292a0c — https://www.soa.org/globalassets/assets/Files/Edu/2019/exam-fm-notation-terminology2.pdf"
    - "Finan, A Basic Course in the Theory of Interest and Derivatives Markets, p.143-144, 158-160, sha256:41664968f8b6dcf60e4af92ed71bad63eda94dded40bc63e619fd3c2755efa93 — https://web.archive.org/web/20110515191344/http://faculty.atu.edu/mfinan/actuarieshall/mainf.pdf"
    - "SOA Financial Mathematics Exam syllabus, December 2026, p.3, sha256:b4189b65d60ab3c9250a8bf5ed48a28a8365c92ab7d673aba25d50ee339edb39 — https://www.soa.org/globalassets/assets/files/edu/2026/fall/syllabi/2026-12-exam-fm-syllabus.pdf"
    - "Finan, A Basic Course in the Theory of Interest and Derivatives Markets, p.144-147, 157-161, 168, 176-178, 184, 192, 210-213, 218-220, 228-232, 237-239, 268, sha256:41664968f8b6dcf60e4af92ed71bad63eda94dded40bc63e619fd3c2755efa93 — https://web.archive.org/web/20110515191344/http://faculty.atu.edu/mfinan/actuarieshall/mainf.pdf"
    - "SOA, Notation and terminology used for Exam FM, p.1-2, sha256:f6cfa778c3c08d8118ff41f1cda86eda553cf5542b73ade914082fa55a292a0c — https://www.soa.org/globalassets/assets/Files/Edu/2019/exam-fm-notation-terminology2.pdf"
    - "Alghamdi, ACTU 371 (King Saud University), Chapter 2: Annuities, Theorem, ä_n = (1 − νⁿ)/d and d = i/(1 + i) for i ≠ 0 (PDF p.17), read 2027-01-02, sha256:8f8f11da08f1858aae9b2c613448d9def5a89335f820f838a18b6413e5a02fa4 — https://faculty.ksu.edu.sa/sites/default/files/__ACTU371_CH2MN_5.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Level Annuity.md
---

![[Media/Figures/Level_Annuity.svg|340]]

A **Level Annuity** is an annuity of a finite [[Term of Annuity|term]] whose payments are all the same amount. For a payment $K$ at the end of each of $n$ periods, at an [[Effective Rate|effective rate]] $i$ per period, its present value is

> $$\text{PV} = K\,a_{\overline{n}|i}$$

- $a_{\overline{n}|i} = \frac{1 - v^n}{i}$ is the present value of an [[Annuity Immediate|annuity-immediate]] of 1, with $v = \frac{1}{1+i}$.

When the payments are made at the start of each period, it is an [[Annuity Due|annuity-due]] and its present value is

> $$\text{PV} = K\,\ddot{a}_{\overline{n}|i}$$

- $\ddot{a}_{\overline{n}|i} = \frac{1 - v^n}{d} = (1+i)\,a_{\overline{n}|i}$, with $d = \frac{i}{1+i}$.

> [!idea] The idea
> The present value, payment, term and rate of a level annuity are tied by one equation, so any one of them can be found from the other three.

Dividing the present value by the annuity factor gives the [[Level Payment Annuity#Finding the level payment|level payment]].

> [!example]- At $i = 5\%$, what are 4 yearly payments of $\$1{,}000$ worth at time 0, as an annuity-immediate and as an annuity-due? {Example}
> - The annuity-immediate factor is $a_{\overline{4}|} = \frac{1 - (1.05)^{-4}}{0.05} = 3.545951$.
> - Paid at the end of each year, the payments are worth $1{,}000 \times 3.545951 = 3{,}545.95$.
> - Paid at the start of each year, they are worth $1.05 \times 3{,}545.95 = 3{,}723.25$.

## Finding the term

Solving $\text{PV} = K\,a_{\overline{n}|i}$ for $n$, the number of payments is

> $$
> \begin{aligned}
> & \text{If PV} = K\,a_{\overline{n}|i}: \\
> & n = \frac{-\ln\left(1 - i\,\text{PV}/K\right)}{\ln(1+i)}
> \end{aligned}
> $$

- $i\,\text{PV} < K$, or the payments never repay the present value.

For payments at the start of each period, $\text{PV} = K\,\ddot{a}_{\overline{n}|i}$, the discount rate $d$ takes the place of $i$ inside the logarithm, and the number of payments is

> $$
> \begin{aligned}
> & \text{If PV} = K\,\ddot{a}_{\overline{n}|i}: \\
> & n = \frac{-\ln\left(1 - d\,\text{PV}/K\right)}{\ln(1+i)}
> \end{aligned}
> $$

When $n$ is not a whole number, the whole part of $n$ is the number of full payments, and a balance is left after the last of them.

> [!example]- A fund of $\$50{,}000$ earns $i = 4\%$ and pays $\$4{,}000$ at the end of each year. How many full payments can it make? {Example}
> - The interest on the fund is $0.04 \times 50{,}000 = 2{,}000$, so $1 - i\,\text{PV}/K = 1 - \frac{2{,}000}{4{,}000} = 0.5$.
> - The term is $n = \frac{-\ln 0.5}{\ln 1.04} = 17.67$.
> - The fund makes 17 full payments, with a balance left after the 17th.

## Finding the interest rate

The equation $\text{PV} = K\,a_{\overline{n}|i}$ is a polynomial in $v$ of degree $n$. For small $n$, such as $n = 2$, it can be solved algebraically. Otherwise it is solved numerically, with a calculator's financial functions or by trial. A higher rate gives a lower $a_{\overline{n}|i}$, which tells each trial which way to move.

> [!example]- Ten yearly payments of $\$1{,}000$, the first in one year, cost $\$7{,}500$. What is the annual effective rate? {Example}
> - The equation is $1{,}000\,a_{\overline{10}|i} = 7{,}500$, so $a_{\overline{10}|i} = 7.5$.
> - At $5\%$, $a_{\overline{10}|} = 7.721735$, which is too high, so $i > 5\%$.
> - At $6\%$, $a_{\overline{10}|} = 7.360087$, which is too low, so $i < 6\%$.
> - Solving numerically gives $i = 5.604\%$.
