---
verification:
  status: verified
  confidence: medium
  last_checked: 2026-12-11
  last_checked_by: agent:validate-v1
  content_hash: sha256:15d869723629ff63ab383bf087e742da0c76f9afe54dc1f83f94bee1a664c872
  sources:
    - "Finan, A Basic Course in the Theory of Interest and Derivatives Markets, p.82, sha256:41664968f8b6dcf60e4af92ed71bad63eda94dded40bc63e619fd3c2755efa93 — https://web.archive.org/web/20110515191344/http://faculty.atu.edu/mfinan/actuarieshall/mainf.pdf"
    - "Finan, A Basic Course in the Theory of Interest and Derivatives Markets, p.93, sha256:41664968f8b6dcf60e4af92ed71bad63eda94dded40bc63e619fd3c2755efa93 — https://web.archive.org/web/20110515191344/http://faculty.atu.edu/mfinan/actuarieshall/mainf.pdf"
    - "SOA, Notation and terminology used for Exam FM, p.1, sha256:f6cfa778c3c08d8118ff41f1cda86eda553cf5542b73ade914082fa55a292a0c — https://www.soa.org/globalassets/assets/Files/Edu/2019/exam-fm-notation-terminology2.pdf"
    - "SOA Financial Mathematics Exam syllabus, December 2026, p.2, sha256:b4189b65d60ab3c9250a8bf5ed48a28a8365c92ab7d673aba25d50ee339edb39 — https://www.soa.org/globalassets/assets/files/edu/2026/fall/syllabi/2026-12-exam-fm-syllabus.pdf"
    - "SOA Exam FM Sample Solutions (rev. Aug 2026), Q 10, solutions PDF pp.5-6, sha256:ae4ec6082b43944a0c44cefaf02cdc24cf2e011dcd57366ea5f9cb32d3323f69 — https://www.soa.org/globalassets/assets/files/edu/2018/2018-10-exam-fm-sample-solutions.pdf"
    - "SOA Exam FM Sample Solutions (rev. Aug 2026), Q 86, solutions PDF p.25, sha256:ae4ec6082b43944a0c44cefaf02cdc24cf2e011dcd57366ea5f9cb32d3323f69 — https://www.soa.org/globalassets/assets/files/edu/2018/2018-10-exam-fm-sample-solutions.pdf"
    - "Finan, A Basic Course in the Theory of Interest and Derivatives Markets, p.94, sha256:41664968f8b6dcf60e4af92ed71bad63eda94dded40bc63e619fd3c2755efa93 — https://web.archive.org/web/20110515191344/http://faculty.atu.edu/mfinan/actuarieshall/mainf.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Variable Force of Interest.md
---

![[Media/Figures/Variable_Force_of_Interest.svg|340]]

A **Variable Force of Interest** is a [[Force of Interest|force of interest]] $\delta_t$ that changes with time $t$. An amount invested at time $t_1$ grows by time $t_2$ by the accumulation factor

> $$\frac{a(t_2)}{a(t_1)} = \exp\left(\int_{t_1}^{t_2} \delta_r\,dr\right)$$

- $a(t)$ is the [[Accumulation Function|accumulation function]].

From time 0 the accumulation function is $a(t) = \exp\left(\int_0^t \delta_r\,dr\right)$. The present value at time $t_1$ of 1 due at time $t_2$ is the reciprocal, $\exp\left(-\int_{t_1}^{t_2} \delta_r\,dr\right)$. A nominal or effective rate equivalent to the force of interest over an interval is found by setting its accumulation factor over the interval equal to this one and solving for the rate.

> [!example]- The force of interest is $\delta_t = 0.04 + 0.002t$. What does 1 invested at time 0 accumulate to by time 3? {Example}
> - $\int_0^3 (0.04 + 0.002r)\,dr = 0.04 \times 3 + 0.001 \times 9 = 0.129$.
> - The accumulated value is $e^{0.129} = 1.1377$.

> [!example]- With $\delta_t = 0.2 - 0.02t$, what does $\$10$ invested at time 2 accumulate to by time 5? {Example}
> - $\int_2^5 (0.2 - 0.02r)\,dr = \left[0.2r - 0.01r^2\right]_2^5 = 0.75 - 0.36 = 0.39$.
> - The accumulated value is $10\,e^{0.39} = 14.77$.

## Force of interest of the form $f'(t)/f(t)$

The integral of $f'(r)/f(r)$ is $\ln f(r)$, and $\exp(\ln x) = x$. So when $\delta_t = f'(t)/f(t)$, the accumulation factor from $t_1$ to $t_2$ is

> $$\frac{f(t_2)}{f(t_1)}$$

> [!example]- The force of interest is $\delta_t = \dfrac{0.04t}{1 + 0.02t^2}$. What does $\$100$ invested at time 1 accumulate to by time 3? {Example}
> - The numerator is the derivative of $f(t) = 1 + 0.02t^2$, so the accumulation factor is $f(3)/f(1)$.
> - $f(3) = 1.18$ and $f(1) = 1.02$.
> - The accumulated value is $100 \times 1.18 / 1.02 = 115.69$.

## Effective rate in one year

The [[Effective Rate|effective rate of interest]] in year $n$ is $i_n = \left[A(n) - A(n-1)\right]/A(n-1)$. So $1 + i_n$ is the accumulation factor from time $n-1$ to time $n$:

> $$1 + i_n = \exp\left(\int_{n-1}^{n} \delta_r\,dr\right)$$

> [!example]- With $\delta_t = 0.04 + 0.002t$, what is the effective rate of interest in year 2? {Example}
> - $\int_1^2 (0.04 + 0.002r)\,dr = 0.04 + 0.001(4 - 1) = 0.043$.
> - $i_2 = e^{0.043} - 1 = 4.394\%$.

> [!trap] Starting the integral at 0 for a later deposit
> A deposit made at time $t_1$ grows by the integral from $t_1$, not from 0. Using $a(t_2)$ alone for the $\$10$ deposited at time 2 above gives $10\,e^{0.75} = 21.17$ in place of $14.77$.
