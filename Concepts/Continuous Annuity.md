---
verification:
  status: verified
  confidence: medium
  last_checked: 2027-01-02
  last_checked_by: agent:validate-v1
  content_hash: sha256:e6aaf1b00ffe4c98094d350a70e7629848f6408cd0416bd0e712d248dec820c6
  sources:
    - "Finan, A Basic Course in the Theory of Interest and Derivatives Markets, p.228-230, sha256:41664968f8b6dcf60e4af92ed71bad63eda94dded40bc63e619fd3c2755efa93 — https://web.archive.org/web/20110515191344/http://faculty.atu.edu/mfinan/actuarieshall/mainf.pdf"
    - "SOA Exam FM Sample Solutions (rev. Aug 2026), Q 115, solutions PDF p.33, sha256:ae4ec6082b43944a0c44cefaf02cdc24cf2e011dcd57366ea5f9cb32d3323f69 — https://www.soa.org/globalassets/assets/files/edu/2018/2018-10-exam-fm-sample-solutions.pdf"
    - "SOA, Notation and terminology used for Exam FM, p.1, sha256:f6cfa778c3c08d8118ff41f1cda86eda553cf5542b73ade914082fa55a292a0c — https://www.soa.org/globalassets/assets/Files/Edu/2019/exam-fm-notation-terminology2.pdf"
    - "Finan, A Basic Course in the Theory of Interest and Derivatives Markets (Arkansas Tech, 2011), §29 continuous varying annuities eq. 29.1, PDF p.268, sha256:41664968f8b6dcf60e4af92ed71bad63eda94dded40bc63e619fd3c2755efa93 — https://web.archive.org/web/20110515191344/http://faculty.atu.edu/mfinan/actuarieshall/mainf.pdf"
    - "Finan, A Basic Course in the Theory of Interest and Derivatives Markets, p.144-147, 157-161, 168, 176-178, 184, 192, 210-213, 218-220, 228-232, 237-239, 268, sha256:41664968f8b6dcf60e4af92ed71bad63eda94dded40bc63e619fd3c2755efa93 — https://web.archive.org/web/20110515191344/http://faculty.atu.edu/mfinan/actuarieshall/mainf.pdf"
    - "SOA, Notation and terminology used for Exam FM, p.1-2, sha256:f6cfa778c3c08d8118ff41f1cda86eda553cf5542b73ade914082fa55a292a0c — https://www.soa.org/globalassets/assets/Files/Edu/2019/exam-fm-notation-terminology2.pdf"
    - "Alghamdi, ACTU 371 (King Saud University), Chapter 2: Annuities, Continuous annuities: ∫ v^t dt with v^t = e^(t ln v), δ = ln(1 + i) (PDF pp.37-38), read 2027-01-02, sha256:8f8f11da08f1858aae9b2c613448d9def5a89335f820f838a18b6413e5a02fa4 — https://faculty.ksu.edu.sa/sites/default/files/__ACTU371_CH2MN_5.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Continuous Annuity.md
---

![[Media/Figures/Continuous_Annuity.svg|340]]

A **Continuous Annuity** is an annuity whose payments are made continuously over its term, at a rate per year, rather than on separate dates. For payments at a rate of 1 per year for $n$ years, at a constant [[Force of Interest|force of interest]] $\delta$, the present value is

> $$\bar{a}_{\overline{n}|} = \int_0^n v^t\,dt$$

> $$\bar{a}_{\overline{n}|} = \frac{1 - v^n}{\delta}$$

- $v^t = e^{-\delta t}$, so $1 - v^n = 1 - e^{-\delta n}$.
- $\delta = \ln(1+i)$, where $i$ is the effective annual rate.

The payment between $t$ and $t + dt$ is $dt$, and the integral adds the present values of these payments. The formula is the [[Annuity Immediate|annuity-immediate]]'s with $\delta$ in place of $i$. It is the limit of an annuity [[Payable m-thly|payable $m$-thly]] as $m \to \infty$.

> [!example]- Payments flow at $\$1{,}000$ a year for 10 years. At $\delta = 0.06$, what is their present value? {Example}
> - The discount factor for 10 years is $e^{-0.06 \times 10} = 0.548812$.
> - The annuity factor is $\bar{a}_{\overline{10}|} = \frac{1 - 0.548812}{0.06} = 7.519806$.
> - The present value is $1{,}000 \times 7.519806 = 7{,}519.81$.

## Accumulated value

The accumulated value at time $n$ of payments at a rate of 1 per year for $n$ years is

> $$\bar{s}_{\overline{n}|} = \int_0^n (1+i)^{n-t}\,dt$$

> $$\bar{s}_{\overline{n}|} = \frac{(1+i)^n - 1}{\delta}$$

- It also equals $\frac{e^{\delta n} - 1}{\delta}$ and $(1+i)^n\,\bar{a}_{\overline{n}|}$.

> [!example]- A fund receives $\$500$ a year continuously for 8 years at $i = 5\%$. What is it worth at time 8? {Example}
> - The force of interest is $\delta = \ln 1.05 = 0.048790$.
> - The accumulation factor is $(1.05)^8 = 1.477455$.
> - The annuity factor is $\bar{s}_{\overline{8}|} = \frac{1.477455 - 1}{0.048790} = 9.785895$.
> - The fund is $500 \times 9.785895 = 4{,}892.95$.

## Payments at a varying rate

When payments are made at the rate $f(t)$ per year at time $t$, the present value is

> $$\text{PV} = \int_0^n f(t)\,v^t\,dt$$

- Under a varying force of interest $\delta_t$, $v^t$ is replaced by $e^{-\int_0^t \delta_s\,ds}$.

The accumulated value at time $n$ carries each payment from its time $t$ to time $n$ with the [[Accumulation Function|accumulation function]] $a(t)$:

> $$\text{AV} = \int_0^n f(t)\,\frac{a(n)}{a(t)}\,dt$$

> [!example]- Payments flow at the rate $100e^{0.02t}$ a year for 10 years. At $\delta = 0.05$, what is their present value? {Example}
> - Each instant's payment is discounted by $e^{-0.05t}$, so the integrand is $100e^{-0.03t}$.
> - The integral of $e^{ct}$ is $\frac{e^{ct}}{c}$, here with $c = -0.03$.
> - The present value is $\frac{100\,(1 - e^{-0.3})}{0.03} = \frac{100 \times 0.259182}{0.03} = 863.94$.

## Continuous perpetuity

As $n \to \infty$, payments at a rate of 1 per year forever have present value

> $$\bar{a}_{\overline{\infty}|} = \frac{1}{\delta}$$

When the rate of payment grows to $(1+g)^t$ at time $t$, the present value of the perpetuity is

> $$
> \begin{aligned}
> & \int_0^\infty (1+g)^t\,v^t\,dt = \frac{1}{\delta - \ln(1+g)} \\
> & \text{for } g < i
> \end{aligned}
> $$

- $g < i$ is the same as $\ln(1+g) < \delta$. Otherwise the present value is infinite.

> [!example]- A perpetuity paid continuously at $\$500$ a year costs $\$10{,}000$. What is the annual effective rate? {Example}
> - The price is $\frac{500}{\delta} = 10{,}000$, so $\delta = 0.05$.
> - The effective rate is $i = e^{0.05} - 1 = 5.127\%$.

## Life annuities

On Exam FAM the term of a continuous annuity can be the future lifetime $T_x$ of a life $(x)$. A [[Life Annuity|life annuity]] paid at a rate of 1 per year until $(x)$ dies has present value

> $$\bar{a}_{\overline{T_x}|} = \frac{1 - v^{T_x}}{\delta}$$

- $v^{T_x}$ is the present value of a whole life insurance of 1 paid at the moment of death, so the annuity's present value is a linear function of it.

> [!example]- At $\delta = 0.04$, $(x)$ dies at time 2.5. What is the present value of the life annuity of 1 a year? {Example}
> - The annuity pays for $T_x = 2.5$ years.
> - The present value is $\frac{1 - e^{-0.04 \times 2.5}}{0.04} = \frac{1 - 0.904837}{0.04} = 2.379065$.
