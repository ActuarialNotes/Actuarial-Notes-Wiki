---
verification:
  status: verified
  confidence: medium
  last_checked: 2026-12-11
  last_checked_by: agent:validate-v1
  content_hash: sha256:0f3637b3b8178ab2ee3f08f3b301c9f9ae1a09b71a28b680af3181b085f264b7
  sources:
    - "Alps, Using Duration and Convexity to Approximate Change in Present Value (SOA study note FM-24-17, 2017), §2 Cash Flow Series and Present Value, (2.1), PDF p.4, sha256:530436d4707ecadba3a7bef6e1a9661b8d9e9bb173486edfb6924bc4a4992040 — https://www.soa.org/globalassets/assets/Files/Edu/2017/fm-duration-convexity-present-value.pdf"
    - "SOA, Notation and terminology used for Exam FM (rev. Dec 2025), PDF p.1, sha256:f6cfa778c3c08d8118ff41f1cda86eda553cf5542b73ade914082fa55a292a0c — https://www.soa.org/globalassets/assets/Files/Edu/2019/exam-fm-notation-terminology2.pdf"
    - "Finan, A Basic Course in the Theory of Interest and Derivatives Markets (Arkansas Tech, 2011), §30 Discounted Cash Flow Technique, PDF p.276, sha256:41664968f8b6dcf60e4af92ed71bad63eda94dded40bc63e619fd3c2755efa93 — https://web.archive.org/web/20110515191344/http://faculty.atu.edu/mfinan/actuarieshall/mainf.pdf"
    - "SOA Financial Mathematics Exam syllabus, December 2026, Topic 5 General Cash Flows, Portfolios, and Asset Liability Management (20-30%), learning outcomes a)-c), PDF p.5, sha256:b4189b65d60ab3c9250a8bf5ed48a28a8365c92ab7d673aba25d50ee339edb39 — https://www.soa.org/globalassets/assets/files/edu/2026/fall/syllabi/2026-12-exam-fm-syllabus.pdf"
    - "Finan, A Basic Course in the Theory of Interest and Derivatives Markets, pp.276-279, sha256:41664968f8b6dcf60e4af92ed71bad63eda94dded40bc63e619fd3c2755efa93 — https://web.archive.org/web/20110515191344/http://faculty.atu.edu/mfinan/actuarieshall/mainf.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Cash Flow.md
---

![[Media/Figures/Cash_Flow.svg|340]]

A **Cash Flow** is an amount of money paid or received at a given time. From one party's side, an amount received is a positive cash flow, or inflow, and an amount paid is a negative cash flow, or outflow.

When amounts are both received and paid at time $t$, the net cash flow at time $t$ is

> $$C_t = (\text{amount received at } t) - (\text{amount paid at } t)$$

The other party to a transaction has the same cash flows with the signs reversed. A loan payment is an inflow to the lender and an outflow to the borrower.

> [!example]- At the end of year 1, an insurer collects $\$500$ of premium and pays a $\$300$ claim. What is its net cash flow at time 1? {Example}
> - The premium is an inflow of $500$ and the claim an outflow of $300$.
> - The net cash flow is $C_1 = 500 - 300 = 200$.

## Value of a set of cash flows

A set of cash flows is valued at an [[Interest Rate|interest rate]] by moving each cash flow to one date and adding. At an [[Effective Rate|effective rate]] $i$, a cash flow $C_t$ at time $t$ has [[Present Value|present value]] $C_t\,v^t$, and the present value of the set is

> $$\text{PV} = \sum_t C_t\,v^t$$

- $v = \frac{1}{1+i}$ is the [[Discount Factor|discount factor]].

The value at a later date is the [[Accumulated Value|accumulated value]], and the value at any chosen date is the [[Current Value|current value]]. With outflows counted as negative, the present value is the [[Net Present Value|net present value]].

> [!example]- A project pays $\$500$ at time 1, $-\$200$ at time 2 and $\$1{,}000$ at time 3. What is its present value at 8%? {Example}
> - The cash flow at time 1 has present value $500(1.08)^{-1} = 462.96$.
> - The cash flow at time 2 has present value $-200(1.08)^{-2} = -171.47$.
> - The cash flow at time 3 has present value $1{,}000(1.08)^{-3} = 793.83$.
> - The present value is the sum of the three, $1{,}085.33$.

## Cash flows in other exams

The same valuation is used wherever amounts fall due at different times. The [[Duration|duration]] and [[Convexity|convexity]] of a set of cash flows measure how its present value changes with the interest rate. In life insurance, the projected cash flows of a policy are discounted in [[Profit Testing|profit testing]].
