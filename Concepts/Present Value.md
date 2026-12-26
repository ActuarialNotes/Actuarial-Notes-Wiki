---
verification:
  status: verified
  confidence: medium
  last_checked: 2026-12-11
  last_checked_by: agent:validate-v1
  content_hash: sha256:7a2df36e858a53c932f634e48860e30de02b5847582e1c4dcba74f8557fd9c13
  sources:
    - "SOA, Notation and terminology used for Exam FM, p.1, sha256:f6cfa778c3c08d8118ff41f1cda86eda553cf5542b73ade914082fa55a292a0c — https://www.soa.org/globalassets/assets/Files/Edu/2019/exam-fm-notation-terminology2.pdf"
    - "Finan, A Basic Course in the Theory of Interest and Derivatives Markets, p.50, sha256:41664968f8b6dcf60e4af92ed71bad63eda94dded40bc63e619fd3c2755efa93 — https://web.archive.org/web/20110515191344/http://faculty.atu.edu/mfinan/actuarieshall/mainf.pdf"
    - "SOA Financial Mathematics Exam syllabus, December 2026, p.2, sha256:b4189b65d60ab3c9250a8bf5ed48a28a8365c92ab7d673aba25d50ee339edb39 — https://www.soa.org/globalassets/assets/files/edu/2026/fall/syllabi/2026-12-exam-fm-syllabus.pdf"
    - "SOA, Notation and terminology used for Exam FM, pp.1-2, sha256:f6cfa778c3c08d8118ff41f1cda86eda553cf5542b73ade914082fa55a292a0c — https://www.soa.org/globalassets/assets/Files/Edu/2019/exam-fm-notation-terminology2.pdf"
    - "Finan, A Basic Course in the Theory of Interest and Derivatives Markets, p.66 (nominal rate i^(m), effective rate i^(m)/m per mth of a period), sha256:41664968f8b6dcf60e4af92ed71bad63eda94dded40bc63e619fd3c2755efa93 — https://web.archive.org/web/20110515191344/http://faculty.atu.edu/mfinan/actuarieshall/mainf.pdf"
    - "Alps, Using Duration and Convexity to Approximate Change in Present Value (SOA study note FM-24-17), §2 eq. (2.1) PV as a function of i, §3 modified duration, PDF pp.4-6, sha256:530436d4707ecadba3a7bef6e1a9661b8d9e9bb173486edfb6924bc4a4992040 — https://www.soa.org/globalassets/assets/Files/Edu/2017/fm-duration-convexity-present-value.pdf"
  open_findings: 1
  open_critical: 0
  log: .verify/Concepts/Present Value.md
---

![[Media/Figures/Present_Value.svg|340]]

The **Present Value** of a payment due in the future is the amount that, invested today at a given [[Interest Rate|interest rate]], [[Accumulated Value|accumulates]] to the payment by the date it is due.

At an [[Effective Rate|effective rate of interest]] $i$ per period, the present value of a payment $C$ due at time $t$ is

> $$\text{PV} = \frac{C}{(1+i)^t}$$

> $$\text{PV} = C\,v^t$$

- $v = \frac{1}{1+i}$ is the [[Discount Factor|discount factor]].
- $t$ is measured in periods of the rate $i$.

A value found at another time, such as an annuity's value one period before its first payment, is moved back to time 0 by multiplying it by $v^t$.

> [!example]- At an effective annual rate of 7%, what is the present value of $\$5{,}000$ due in 6 years? {Example}
> - The discount factor for 6 years is $v^6 = (1.07)^{-6} = 1 / 1.500730$.
> - The present value is $5{,}000 / 1.500730 = 3{,}331.71$.

## Present value of a set of cash flows

The present value of a set of cash flows is the sum of the present values of its payments. For cash flows $C_t$ at times $t$, the present value is

> $$\text{PV} = \sum_t C_t\,v^t$$

- The sum runs over every time $t$ at which a cash flow is paid.

A stream defined piecewise in time is valued in pieces, and the present values of the pieces are added. A stream of level payments is an [[Annuity Immediate|annuity]], and a stream whose payments grow at a constant rate is a [[Geometric Increasing Annuity|geometric increasing annuity]].

An [[Equation of Value|equation of value]] sets the present value of the payments made by one party equal to the present value of the payments made by the other. It is solved for an unknown amount, time or interest rate.

> [!example]- At $i = 5\%$, what is the present value of $\$1{,}000$ at the end of years 1 and 2 and $\$3{,}000$ at the end of year 4? {Example}
>
> | Time | Cash flow | Discount factor | Present value |
> | ---: | ---: | ---: | ---: |
> | 1 | 1,000 | $v = 0.952381$ | 952.38 |
> | 2 | 1,000 | $v^2 = 0.907029$ | 907.03 |
> | 4 | 3,000 | $v^4 = 0.822702$ | 2,468.11 |
>
> - Each cash flow is multiplied by $v^t$ for its own time $t$.
> - The present value is $952.38 + 907.03 + 2{,}468.11 = 4{,}327.52$.

## Present value as a function of the interest rate

The present value of a payment falls as the interest rate rises. The derivative of the present value of a payment $C$ due at time $t$ with respect to $i$ is

> $$\frac{d}{di}\,C(1+i)^{-t} = -t\,C(1+i)^{-t-1}$$

Summed over a set of cash flows, the derivative is $P'(i)$, where $P(i)$ is the present value as a function of $i$. The numerator of [[Modified Duration|modified duration]] is $-P'(i)$.

> [!example]- A payment of $\$1{,}000$ is due in 10 years. At $i = 5\%$, how fast does its present value change as $i$ rises? {Example}
> - The present value is $1{,}000(1.05)^{-10} = 613.91$.
> - The derivative is $-10 \times 1{,}000\,(1.05)^{-11} = -5{,}846.79$.
> - A rise of $0.01$ in $i$ is estimated to lower the present value by about $0.01 \times 5{,}846.79 = 58.47$.
> - The exact present value at $i = 6\%$ is $1{,}000(1.06)^{-10} = 558.39$, a fall of $55.52$.

## Price of a zero-coupon bond

A zero-coupon [[Bonds|bond]] pays a single amount at maturity and no [[Coupon|coupons]]. Its price is the present value of that payment. For a face amount $F$ paid in $n$ years at yield rate $i$, the price is

> $$P = F\,v^n$$

> [!example]- What is the price of a 10-year zero-coupon bond with face amount $\$1{,}000$, at a yield rate of 4%? {Example}
> - The discount factor for 10 years is $v^{10} = (1.04)^{-10} = 0.675564$.
> - The price is $1{,}000 \times 0.675564 = 675.56$.

> [!trap] Using a nominal rate as the rate per period
> A [[Nominal Interest Rate|nominal rate]] $i^{(m)}$ is $m$ times the rate per $\frac{1}{m}$ of a year. At $i^{(12)} = 6\%$, a payment of $\$1{,}000$ due in 18 months is discounted at $0.5\%$ for 18 months, to $1{,}000(1.005)^{-18} = 914.14$. Discounting at $6\%$ for 1.5 years gives $916.31$, which is wrong.
