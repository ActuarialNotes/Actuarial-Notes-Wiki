---
verification:
  status: verified
  confidence: medium
  last_checked: 2026-12-11
  last_checked_by: agent:validate-v1
  content_hash: sha256:9f33bb049207d0c6839b0bf3d9cee7afd10994ed0f7c553b2181849c66eea1c7
  sources:
    - "SOA, Notation and terminology used for Exam FM, p.1, sha256:f6cfa778c3c08d8118ff41f1cda86eda553cf5542b73ade914082fa55a292a0c — https://www.soa.org/globalassets/assets/Files/Edu/2019/exam-fm-notation-terminology2.pdf"
    - "SOA, Notation and terminology used for Exam FM, p.2, sha256:f6cfa778c3c08d8118ff41f1cda86eda553cf5542b73ade914082fa55a292a0c — https://www.soa.org/globalassets/assets/Files/Edu/2019/exam-fm-notation-terminology2.pdf"
    - "Finan, A Basic Course in the Theory of Interest and Derivatives Markets, p.16, sha256:41664968f8b6dcf60e4af92ed71bad63eda94dded40bc63e619fd3c2755efa93 — https://web.archive.org/web/20110515191344/http://faculty.atu.edu/mfinan/actuarieshall/mainf.pdf"
    - "Finan, A Basic Course in the Theory of Interest and Derivatives Markets, p.31, sha256:41664968f8b6dcf60e4af92ed71bad63eda94dded40bc63e619fd3c2755efa93 — https://web.archive.org/web/20110515191344/http://faculty.atu.edu/mfinan/actuarieshall/mainf.pdf"
    - "Finan, A Basic Course in the Theory of Interest and Derivatives Markets, p.51, sha256:41664968f8b6dcf60e4af92ed71bad63eda94dded40bc63e619fd3c2755efa93 — https://web.archive.org/web/20110515191344/http://faculty.atu.edu/mfinan/actuarieshall/mainf.pdf"
    - "Finan, A Basic Course in the Theory of Interest and Derivatives Markets, p.82, sha256:41664968f8b6dcf60e4af92ed71bad63eda94dded40bc63e619fd3c2755efa93 — https://web.archive.org/web/20110515191344/http://faculty.atu.edu/mfinan/actuarieshall/mainf.pdf"
    - "Finan, A Basic Course in the Theory of Interest and Derivatives Markets, p.101, sha256:41664968f8b6dcf60e4af92ed71bad63eda94dded40bc63e619fd3c2755efa93 — https://web.archive.org/web/20110515191344/http://faculty.atu.edu/mfinan/actuarieshall/mainf.pdf"
    - "Finan, A Basic Course in the Theory of Interest and Derivatives Markets, p.102, sha256:41664968f8b6dcf60e4af92ed71bad63eda94dded40bc63e619fd3c2755efa93 — https://web.archive.org/web/20110515191344/http://faculty.atu.edu/mfinan/actuarieshall/mainf.pdf"
    - "SOA Exam FM Sample Solutions (rev. Aug 2026), Q 112, solutions PDF p.32, sha256:ae4ec6082b43944a0c44cefaf02cdc24cf2e011dcd57366ea5f9cb32d3323f69 — https://www.soa.org/globalassets/assets/files/edu/2018/2018-10-exam-fm-sample-solutions.pdf"
    - "SOA Financial Mathematics Exam syllabus, December 2026, p.2, sha256:b4189b65d60ab3c9250a8bf5ed48a28a8365c92ab7d673aba25d50ee339edb39 — https://www.soa.org/globalassets/assets/files/edu/2026/fall/syllabi/2026-12-exam-fm-syllabus.pdf"
    - "SOA, Notation and terminology used for Exam FM, pp.1-2, sha256:f6cfa778c3c08d8118ff41f1cda86eda553cf5542b73ade914082fa55a292a0c — https://www.soa.org/globalassets/assets/Files/Edu/2019/exam-fm-notation-terminology2.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Current Value.md
---

![[Media/Figures/Current_Value.svg|340]]

The **Current Value** of a set of cash flows as of a given date is the [[Accumulated Value|accumulated value]] of the cash flows occurring before that date plus the discounted value of the cash flows occurring on or after it. It is the [[Present Value|present value]] when every cash flow is discounted and the [[Future Value|future value]] when every cash flow is accumulated.

At an [[Effective Rate|effective rate of interest]] $i$ per period, the current value at time $T$ of cash flows $C_t$ at times $t$ is

> $$\text{CV}_T = \sum_t C_t\,(1+i)^{T-t}$$

- A cash flow before $T$ has $T - t > 0$ and is accumulated.
- A cash flow after $T$ has $T - t < 0$ and is discounted.

> [!example]- At an effective annual rate of 5%, what is the current value at time 2 of $\$1{,}000$ paid at time 0 and $\$1{,}000$ paid at time 4? {Example}
> - The payment at time 0 is accumulated for 2 years, to $1{,}000(1.05)^2 = 1{,}102.50$.
> - The payment at time 4 is discounted for 2 years, to $1{,}000(1.05)^{-2} = 907.03$.
> - The current value at time 2 is $1{,}102.50 + 907.03 = 2{,}009.53$.

Cash flows paid and received are given opposite signs. An investor counts a purchase as a negative cash flow and a sale as a positive one.

> [!example]- An investor bought a share for $\$1{,}000$ two years ago and will sell it for $\$1{,}200$ in one year. At 5%, what is the current value of these cash flows today? {Example}
> - The purchase is $-1{,}000$ at time $-2$, accumulated to $-1{,}000(1.05)^2 = -1{,}102.50$.
> - The sale is $1{,}200$ at time 1, discounted to $1{,}200(1.05)^{-1} = 1{,}142.86$.
> - The current value is $-1{,}102.50 + 1{,}142.86 = 40.36$.

## Current value under an accumulation function

When interest is described by an [[Accumulation Function|accumulation function]] $a(t)$, such as one built from a [[Variable Force of Interest|varying force of interest]], each cash flow is moved by the ratio of accumulation factors. The current value at time $T$ is

> $$\text{CV}_T = \sum_t C_t\,\frac{a(T)}{a(t)}$$

- The ratio is greater than 1 for a cash flow before $T$ and less than 1 for one after it.

Under [[Compound Interest|compound interest]], $a(t) = (1+i)^t$, and the ratio is $(1+i)^{T-t}$.

> [!example]- Under the force of interest $\delta_t = 0.01t$, what is the current value at time 2 of $\$100$ paid at time 1 and $\$100$ paid at time 3? {Example}
> - The accumulation function is $a(t) = e^{0.005t^2}$, so $a(1) = e^{0.005}$, $a(2) = e^{0.02}$ and $a(3) = e^{0.045}$.
> - The payment at time 1 is accumulated to $100\,e^{0.02 - 0.005} = 101.51$.
> - The payment at time 3 is discounted to $100\,e^{0.02 - 0.045} = 97.53$.
> - The current value at time 2 is $101.51 + 97.53 = 199.04$.

## Current value under simple interest

When a question specifies [[Simple Interest|simple interest]], each cash flow has its own accumulation function $1 + ui$, with $u$ measured from the date the cash flow occurs. A cash flow before $T$ is multiplied by $1 + i(T - t)$, and a cash flow after $T$ is divided by $1 + i(t - T)$. The current value is

> $$\begin{aligned} \text{CV}_T = {} & \sum_{t < T} C_t\bigl[1 + i(T-t)\bigr] \\ & + \sum_{t \ge T} \frac{C_t}{1 + i(t-T)} \end{aligned}$$

Simple interest does not move cash flows by a ratio $a(T)/a(t)$ of one function starting at time 0.

> [!example]- At 5% simple interest, what is the current value at time 2 of $\$1{,}000$ paid at time 0 and $\$1{,}000$ paid at time 4? {Example}
> - The payment at time 0 earns 2 years of simple interest, to $1{,}000(1 + 2 \times 0.05) = 1{,}100$.
> - The payment at time 4 is divided by $1 + 2 \times 0.05 = 1.1$, to $909.09$.
> - The current value at time 2 is $1{,}100 + 909.09 = 2{,}009.09$.
