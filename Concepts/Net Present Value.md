---
verification:
  status: verified
  confidence: medium
  last_checked: 2026-12-11
  last_checked_by: agent:validate-v1
  content_hash: sha256:50b12403ecf392725eb3cf1d2b8b90c00ebb920cd3297324f5e5fc56cda48122
  sources:
    - "SOA, Notation and terminology used for Exam FM (rev. Dec 2025), PDF p.1, sha256:f6cfa778c3c08d8118ff41f1cda86eda553cf5542b73ade914082fa55a292a0c — https://www.soa.org/globalassets/assets/Files/Edu/2019/exam-fm-notation-terminology2.pdf"
    - "SOA Financial Mathematics Exam syllabus, December 2026, Topic 1 Time Value of Money (5-15%), learning outcomes a)-d), PDF p.2, sha256:b4189b65d60ab3c9250a8bf5ed48a28a8365c92ab7d673aba25d50ee339edb39 — https://www.soa.org/globalassets/assets/files/edu/2026/fall/syllabi/2026-12-exam-fm-syllabus.pdf"
    - "Finan, A Basic Course in the Theory of Interest and Derivatives Markets (Arkansas Tech, 2011), Part 'Rate of Return of an Investment' introduction, PDF p.275, sha256:41664968f8b6dcf60e4af92ed71bad63eda94dded40bc63e619fd3c2755efa93 — https://web.archive.org/web/20110515191344/http://faculty.atu.edu/mfinan/actuarieshall/mainf.pdf"
    - "Finan, A Basic Course in the Theory of Interest and Derivatives Markets (Arkansas Tech, 2011), §30 Discounted Cash Flow Technique, PDF p.277, sha256:41664968f8b6dcf60e4af92ed71bad63eda94dded40bc63e619fd3c2755efa93 — https://web.archive.org/web/20110515191344/http://faculty.atu.edu/mfinan/actuarieshall/mainf.pdf"
    - "Finan, A Basic Course in the Theory of Interest and Derivatives Markets (Arkansas Tech, 2011), §30 Discounted Cash Flow Technique, PDF p.278, sha256:41664968f8b6dcf60e4af92ed71bad63eda94dded40bc63e619fd3c2755efa93 — https://web.archive.org/web/20110515191344/http://faculty.atu.edu/mfinan/actuarieshall/mainf.pdf"
    - "Finan, A Basic Course in the Theory of Interest and Derivatives Markets, §31 Theorem 31.1 p.286, sha256:41664968f8b6dcf60e4af92ed71bad63eda94dded40bc63e619fd3c2755efa93 — https://web.archive.org/web/20110515191344/http://faculty.atu.edu/mfinan/actuarieshall/mainf.pdf"
    - "Finan, A Basic Course in the Theory of Interest and Derivatives Markets, §31 proof of Theorem 31.1 p.287, sha256:41664968f8b6dcf60e4af92ed71bad63eda94dded40bc63e619fd3c2755efa93 — https://web.archive.org/web/20110515191344/http://faculty.atu.edu/mfinan/actuarieshall/mainf.pdf"
    - "Finan, A Basic Course in the Theory of Interest and Derivatives Markets, pp.276-278, 286, sha256:41664968f8b6dcf60e4af92ed71bad63eda94dded40bc63e619fd3c2755efa93 — https://web.archive.org/web/20110515191344/http://faculty.atu.edu/mfinan/actuarieshall/mainf.pdf"
    - "SOA, Exam FM syllabus, December 2026, pp.2-3, sha256:b4189b65d60ab3c9250a8bf5ed48a28a8365c92ab7d673aba25d50ee339edb39 — https://www.soa.org/globalassets/assets/files/edu/2026/fall/syllabi/2026-12-exam-fm-syllabus.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Net Present Value.md
---

![[Media/Figures/Net_Present_Value.svg|340]]

The **Net Present Value** of a set of [[Cash Flow|cash flows]] at an [[Interest Rate|interest rate]] $i$ is the [[Present Value|present value]] of its cash inflows minus the present value of its cash outflows.

Writing $C_t$ for the net cash flow at time $t$, the net present value at an [[Effective Rate|effective rate]] $i$ per period is

> $$\text{NPV}(i) = \sum_t C_t\,v^t$$

- $C_t$ is the amount received at time $t$ minus the amount paid at time $t$, so an outflow counts as negative.
- $v^t = (1+i)^{-t}$ is the [[Discount Factor|discount factor]] for $t$ periods.

Amounts paid and received at the same time are netted into one cash flow before discounting. An outlay at time 0 has $v^0 = 1$ and is not discounted.

> [!example]- A project costs $\$10{,}000$ today and returns $\$4{,}000$ at the end of each of the next 3 years. What is its net present value at 6%? {Example}
> - The returns are an [[Annuity Immediate|annuity-immediate]] of $4{,}000$ for 3 years, with $a_{\overline{3}|0.06} = 2.673012$.
> - Their present value is $4{,}000 \times 2.673012 = 10{,}692.05$.
> - The net present value is $10{,}692.05 - 10{,}000 = 692.05$.

## Accepting or rejecting a project

At a required rate $i$, a project with a positive net present value is accepted and a project with a negative net present value is rejected. A negative net present value means the project returns less than the rate $i$ requires. At a net present value of zero, the project neither gains nor loses value at rate $i$.

Of two projects, the one with the higher net present value at rate $i$ is preferred. Net present values add across projects, since each is a sum over cash flows. When any set of independent projects may be taken, the best set is the projects with a positive net present value, the highest first when their number is limited.

> [!example]- Which project has the higher net present value at 6%? {Example}
> Each project costs $\$10{,}000$ today. Project A returns $\$4{,}000$ at the end of each of the next 3 years. Project B returns $\$12{,}500$ at the end of year 3.
>
> > [!answer]-
> > - Project A's net present value is $692.05$, from the example above.
> > - Project B's return has present value $12{,}500(1.06)^{-3} = 10{,}495.24$.
> > - Project B's net present value is $10{,}495.24 - 10{,}000 = 495.24$.
> > - Both are positive, so both are acceptable at 6%.
> > - Project A has the higher net present value and is preferred.

## Net present value and the yield rate

The [[Rate of Return|yield rate]] of a set of cash flows is a rate $i$ at which the net present value is zero. The equation it solves is

> $$\text{NPV}(i) = 0$$

Setting the net present value to zero is the same as setting the present value of the inflows equal to the present value of the outflows, which is an [[Equation of Value|equation of value]].

When every outlay comes before every receipt, the yield rate is unique. The net present value is then positive at every rate below the yield rate and negative at every rate above it. The sign of the net present value at a trial rate therefore says on which side of the trial rate the yield rate lies.

> [!example]- An investment pays out $\$10{,}000$ today and receives $\$6{,}000$ in one year and $\$5{,}500$ in two years. Is its yield rate above or below 8%? {Example}
> - The outlay comes before both receipts, so the yield rate is unique.
> - The receipts have present value $6{,}000(1.08)^{-1} + 5{,}500(1.08)^{-2} = 10{,}270.92$ at 8%.
> - The net present value at 8% is $10{,}270.92 - 10{,}000 = 270.92$.
> - It is positive, so the yield rate is above 8%. It is in fact 10%.

> [!trap] Discounting the time-0 outlay
> The initial investment is already at time 0. Multiplying it by $v$ understates the cost. For Project A above, it would give $-10{,}000(1.06)^{-1} + 10{,}692.05 = 1{,}258.09$ instead of $692.05$.
