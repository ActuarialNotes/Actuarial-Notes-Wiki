---
verification:
  status: verified
  confidence: medium
  last_checked: 2026-12-11
  last_checked_by: agent:validate-v1
  content_hash: sha256:721c47194959230e7f90c3569b277616ba5f5751045a8645b4d85f4b5c8837ce
  sources:
    - "SOA Financial Mathematics Exam syllabus, December 2026, p.3, sha256:b4189b65d60ab3c9250a8bf5ed48a28a8365c92ab7d673aba25d50ee339edb39 — https://www.soa.org/globalassets/assets/files/edu/2026/fall/syllabi/2026-12-exam-fm-syllabus.pdf"
    - "SOA, Notation and terminology used for Exam FM, p.1, sha256:f6cfa778c3c08d8118ff41f1cda86eda553cf5542b73ade914082fa55a292a0c — https://www.soa.org/globalassets/assets/Files/Edu/2019/exam-fm-notation-terminology2.pdf"
    - "Finan, A Basic Course in the Theory of Interest and Derivatives Markets, p.333, sha256:41664968f8b6dcf60e4af92ed71bad63eda94dded40bc63e619fd3c2755efa93 — https://web.archive.org/web/20110515191344/http://faculty.atu.edu/mfinan/actuarieshall/mainf.pdf"
    - "Finan, A Basic Course in the Theory of Interest and Derivatives Markets, p.334-335, sha256:41664968f8b6dcf60e4af92ed71bad63eda94dded40bc63e619fd3c2755efa93 — https://web.archive.org/web/20110515191344/http://faculty.atu.edu/mfinan/actuarieshall/mainf.pdf"
    - "Finan, A Basic Course in the Theory of Interest and Derivatives Markets, p.184-185, sha256:41664968f8b6dcf60e4af92ed71bad63eda94dded40bc63e619fd3c2755efa93 — https://web.archive.org/web/20110515191344/http://faculty.atu.edu/mfinan/actuarieshall/mainf.pdf"
    - "Finan, A Basic Course in the Theory of Interest and Derivatives Markets, p.371-372, sha256:41664968f8b6dcf60e4af92ed71bad63eda94dded40bc63e619fd3c2755efa93 — https://web.archive.org/web/20110515191344/http://faculty.atu.edu/mfinan/actuarieshall/mainf.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Loans.md
---

![[Media/Figures/Loans.svg|340]]

A **Loan** is an amount of money a lender gives a borrower now, which the borrower repays with [[Interest|interest]] by later payments. The amount lent is the loan amount $L$, also called the [[Principal|principal]].

At the loan's [[Effective Rate|effective rate of interest]] $i$ per payment period, the loan amount equals the [[Present Value|present value]] of the payments. For a payment $K_t$ at the end of each period $t$ for $n$ periods, the loan amount is

> $$L = \sum_{t=1}^{n} K_t\,v^t$$

- $v = \frac{1}{1+i}$ is the [[Discount Factor|discount factor]].

When the payments are a level amount $K$, they form an [[Annuity Immediate|annuity-immediate]], and the loan amount is

> $$L = K\,a_{\overline{n}|i}$$

- $a_{\overline{n}|i} = \frac{1 - v^n}{i}$.

Solving for $K$ gives the level payment, $K = L / a_{\overline{n}|i}$.

> [!example]- A $\$200{,}000$ mortgage is repaid by level monthly payments for 30 years at 6% convertible monthly. What is the monthly payment? {Example}
> - The rate per month is $i^{(12)}/12 = 0.06/12 = 0.005$.
> - There are $n = 12 \times 30 = 360$ monthly payments.
> - The annuity factor is $a_{\overline{360}|0.005} = 166.791614$.
> - The monthly payment is $K = 200{,}000 / 166.791614 = 1{,}199.10$.

## Rates and payment periods

The rate $i$ in these formulas is the effective rate for one payment period. A [[Nominal Interest Rate|nominal rate]] $i^{(m)}$ convertible $m$ times a year, with payments $m$ times a year, gives the rate per period $i^{(m)}/m$. A loan of $N$ years then has $n = mN$ payments.

## The outstanding balance

The [[Outstanding Balance|outstanding balance]] $\text{OB}_t$ is the amount still owed just after the payment at time $t$. It is found in either of two ways.

- By the **prospective method**, it is the present value at time $t$ of the payments still to be made, at the loan's rate.
- By the **retrospective method**, it is the loan amount accumulated to time $t$, less the [[Accumulated Value|accumulated value]] at time $t$ of the payments already made.

## Methods of repaying a loan

A loan is repaid by one of two methods.

- By the **[[Amortization|amortization method]]**, each payment pays the interest due and repays part of the principal, so the outstanding balance falls to zero by the last payment.
- By the **[[Loan Repayment Comparison#The sinking fund method|sinking fund method]]**, the borrower pays the interest due each period and repays the whole principal in one sum at the end of the term, often from a fund built up for the purpose.

The [[Term of Loan|term]], the interest rate, the [[Payment Amount|payment amount]], the [[Payment Period|payment period]] and the principal are related by the equation of value above. Given any four of them, the fifth can be found.
