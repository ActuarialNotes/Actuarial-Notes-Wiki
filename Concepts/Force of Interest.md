---
verification:
  status: verified
  confidence: medium
  last_checked: 2026-12-11
  last_checked_by: agent:validate-v1
  content_hash: sha256:7829d10d566adb210e42daf5fe779f7fe4e7154d8bf6956d343d6c4eb6554580
  sources:
    - "SOA, Notation and terminology used for Exam FM (rev. Dec 2025), PDF p.1, sha256:f6cfa778c3c08d8118ff41f1cda86eda553cf5542b73ade914082fa55a292a0c — https://www.soa.org/globalassets/assets/Files/Edu/2019/exam-fm-notation-terminology2.pdf"
    - "SOA Financial Mathematics Exam syllabus, December 2026, Topic 1 Time Value of Money, learning outcomes a)-c), PDF p.2, sha256:b4189b65d60ab3c9250a8bf5ed48a28a8365c92ab7d673aba25d50ee339edb39 — https://www.soa.org/globalassets/assets/files/edu/2026/fall/syllabi/2026-12-exam-fm-syllabus.pdf"
    - "SOA Exam FM Sample Solutions (rev. Aug 2026), Q 10, solutions PDF p.5, sha256:ae4ec6082b43944a0c44cefaf02cdc24cf2e011dcd57366ea5f9cb32d3323f69 — https://www.soa.org/globalassets/assets/files/edu/2018/2018-10-exam-fm-sample-solutions.pdf"
    - "SOA Exam FM Sample Solutions (rev. Aug 2026), Q 214, solutions PDF p.54, sha256:ae4ec6082b43944a0c44cefaf02cdc24cf2e011dcd57366ea5f9cb32d3323f69 — https://www.soa.org/globalassets/assets/files/edu/2018/2018-10-exam-fm-sample-solutions.pdf"
    - "Finan, A Basic Course in the Theory of Interest and Derivatives Markets (Arkansas Tech, 2011), §10, PDF p.78-82, sha256:41664968f8b6dcf60e4af92ed71bad63eda94dded40bc63e619fd3c2755efa93 — https://web.archive.org/web/20110515191344/http://faculty.atu.edu/mfinan/actuarieshall/mainf.pdf"
    - "Finan, A Basic Course in the Theory of Interest and Derivatives Markets, p.78, sha256:41664968f8b6dcf60e4af92ed71bad63eda94dded40bc63e619fd3c2755efa93 — https://web.archive.org/web/20110515191344/http://faculty.atu.edu/mfinan/actuarieshall/mainf.pdf"
    - "Finan, A Basic Course in the Theory of Interest and Derivatives Markets, p.79, sha256:41664968f8b6dcf60e4af92ed71bad63eda94dded40bc63e619fd3c2755efa93 — https://web.archive.org/web/20110515191344/http://faculty.atu.edu/mfinan/actuarieshall/mainf.pdf"
  open_findings: 1
  open_critical: 0
  log: .verify/Concepts/Force of Interest.md
---

![[Media/Figures/Force_of_Interest.svg|340]]

The **Force of Interest** at time $t$, $\delta_t$, is the rate of interest at the moment $t$. It is the rate of growth of the [[Accumulation Function|accumulation function]] at $t$, per unit of the amount at $t$. With accumulation function $a(t)$ and amount function $A(t)$, it is

> $$\delta_t = \frac{a'(t)}{a(t)} = \frac{A'(t)}{A(t)}$$

Since $a'(t)/a(t)$ is the derivative of $\ln a(t)$, integrating the force of interest gives back the accumulation function:

> $$a(t) = \exp\left(\int_0^t \delta_r\,dr\right)$$

A force of interest that changes with time is a [[Variable Force of Interest|variable force of interest]]. Under [[Simple Interest#Force of interest under simple interest|simple interest]] at rate $i$, $\delta_t = i/(1+it)$, which falls as $t$ grows.

## Constant force of interest

Under [[Compound Interest|compound interest]] at an [[Effective Rate|effective rate]] $i$, the force of interest is the same at every moment and is written $\delta$:

> $$\delta = \ln(1+i)$$

> $$i = e^{\delta} - 1$$

The accumulation factor over $t$ years is $e^{\delta t}$, so one year grows by a factor of $e^{\delta}$. The [[Discount Factor|discount factor]] is $v = e^{-\delta}$, and the present value of 1 due at time $t$ is $e^{-\delta t}$. The present value of a stream of payments is the sum of each payment times $e^{-\delta t}$ for its own time $t$.

> [!example]- The force of interest is a constant 5% a year. What is the equivalent annual effective rate? {Example}
> - $i = e^{0.05} - 1 = 5.127\%$.

> [!example]- Under a constant force of interest of 4.2%, what is the present value of $\$1{,}000$ due in 8 years? {Example}
> - The discount factor for 8 years is $e^{-8 \times 0.042} = e^{-0.336} = 0.714623$.
> - The present value is $1{,}000 \times 0.714623 = 714.62$.

## Force of interest as continuous compounding

The force of interest is the limit of the [[Nominal Interest Rate Convertible m-thly|nominal rate]] $i^{(m)}$, and of the nominal discount rate $d^{(m)}$, as $m$ grows without bound. Every measure of interest equivalent to $\delta$ satisfies

> $$\left(1 + \frac{i^{(m)}}{m}\right)^m = 1 + i = e^{\delta}$$

> $$\left(1 - \frac{d^{(p)}}{p}\right)^{-p} = (1-d)^{-1} = e^{\delta}$$

- $d$ is the [[Effective Discount Rate|effective discount rate]].
- $m$ and $p$ are any numbers of periods a year.

So a nominal rate converts to a force of interest by $\delta = m \ln\left(1 + i^{(m)}/m\right)$.

> [!example]- What force of interest is equivalent to 12% convertible monthly? {Example}
> - The annual effective rate is $1.01^{12} - 1 = 12.6825\%$.
> - $\delta = \ln 1.126825 = 11.9404\%$.

The force of interest, the effective discount rate and a simple interest rate are three different measures. The force of interest is a rate at a moment, the discount rate is interest paid at the start of a period, and a simple interest rate is earned on the principal only.

> [!trap] Using $\delta$ as an annual effective rate
> A force of interest of 5% grows money by $e^{0.05} = 1.05127$ in a year, not by $1.05$. Convert with $i = e^{\delta} - 1$ before using it in $(1+i)^t$.
