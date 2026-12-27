---
verification:
  status: verified
  confidence: medium
  last_checked: 2026-12-11
  last_checked_by: agent:validate-v1
  content_hash: sha256:ad0408ba9e7434c5274020dd890162d72cb2b9297c5068a976aca0fb05bb2a19
  sources:
    - "SOA Financial Mathematics Exam syllabus, December 2026, Topic 3 Loans (15-25%), learning outcomes a)-b), PDF p.3, sha256:b4189b65d60ab3c9250a8bf5ed48a28a8365c92ab7d673aba25d50ee339edb39 — https://www.soa.org/globalassets/assets/files/edu/2026/fall/syllabi/2026-12-exam-fm-syllabus.pdf"
    - "Finan, A Basic Course in the Theory of Interest and Derivatives Markets (Arkansas Tech, 2011), §1 The Meaning of Interest, PDF p.10, sha256:41664968f8b6dcf60e4af92ed71bad63eda94dded40bc63e619fd3c2755efa93 — https://web.archive.org/web/20110515191344/http://faculty.atu.edu/mfinan/actuarieshall/mainf.pdf"
    - "Finan, A Basic Course in the Theory of Interest and Derivatives Markets (Arkansas Tech, 2011), §38 Amortization Schedules, PDF p.342, sha256:41664968f8b6dcf60e4af92ed71bad63eda94dded40bc63e619fd3c2755efa93 — https://web.archive.org/web/20110515191344/http://faculty.atu.edu/mfinan/actuarieshall/mainf.pdf"
    - "SOA, Notation and terminology used for Exam FM (rev. Dec 2025), PDF p.1, sha256:f6cfa778c3c08d8118ff41f1cda86eda553cf5542b73ade914082fa55a292a0c — https://www.soa.org/globalassets/assets/Files/Edu/2019/exam-fm-notation-terminology2.pdf"
    - "Finan, A Basic Course in the Theory of Interest and Derivatives Markets, p.17, sha256:41664968f8b6dcf60e4af92ed71bad63eda94dded40bc63e619fd3c2755efa93 — https://web.archive.org/web/20110515191344/http://faculty.atu.edu/mfinan/actuarieshall/mainf.pdf"
    - "Finan, A Basic Course in the Theory of Interest and Derivatives Markets, p.22, sha256:41664968f8b6dcf60e4af92ed71bad63eda94dded40bc63e619fd3c2755efa93 — https://web.archive.org/web/20110515191344/http://faculty.atu.edu/mfinan/actuarieshall/mainf.pdf"
    - "Finan, A Basic Course in the Theory of Interest and Derivatives Markets, p.41, sha256:41664968f8b6dcf60e4af92ed71bad63eda94dded40bc63e619fd3c2755efa93 — https://web.archive.org/web/20110515191344/http://faculty.atu.edu/mfinan/actuarieshall/mainf.pdf"
    - "Actuarial Standards Board, ASOP No. 27, Selection of Economic Assumptions for Measuring Pension Obligations (2013), §3.1, p.10, sha256:ceff59c93c9a9f72fd1495e2e4517d14ec4957554c77ea1d48e79a733fe45f3a — https://www.actuarialstandardsboard.org/wp-content/uploads/2014/02/asop027_172.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Interest.md
---

![[Media/Figures/Interest.svg|340]]

**Interest** is the amount a borrower pays a lender for the use of the lender's money over a period of time. On an investment of [[Principal|principal]] $P$ that has grown to an amount $A$, the interest earned is

> $$I = A - P$$

Interest expressed as a share of the principal is an [[Interest Rate|interest rate]].

> [!example]- You borrow $\$100$ and promise to repay $\$105$ after one year. How much interest do you pay, and at what rate? {Example}
> - The interest is $105 - 100 = 5$.
> - As a share of the principal it is $5/100 = 5\%$ for the year.

## Interest earned in a period

The $n$th period runs from time $n-1$ to time $n$. With amount function $A(t)$, the interest earned in period $n$ is

> $$I_n = A(n) - A(n-1)$$

The interest earned between times $s$ and $t$ on an investment of $k$ is $A(t) - A(s) = k\left[a(t) - a(s)\right]$, where $a(t)$ is the [[Accumulation Function|accumulation function]]. The interest earned in period $n$ divided by the amount at its start is the [[Effective Rate|effective rate of interest]] for the period. Under [[Compound Interest#Interest earned under compound interest|compound interest]] at rate $i$, the interest earned in year $n$ on a deposit $P$ made at time 0 is $P\,i\,(1+i)^{n-1}$.

> [!example]- A fund's amount function is $A(t) = 100 + 5t$. How much interest is earned in year 5? {Example}
> - $A(5) = 125$ and $A(4) = 120$.
> - The interest earned in year 5 is $125 - 120 = 5$.

## Interest on a loan

On a loan, the interest due in a period is the effective rate per period times the [[Outstanding Balance|outstanding balance]] at the start of the period, which is the balance just after the previous payment:

> $$I_t = i \cdot \text{OB}_{t-1}$$

The rest of a payment $K$ repays [[Principal|principal]], and the outstanding balance falls by that amount:

> $$\text{PR}_t = K - I_t$$

> $$\text{OB}_t = \text{OB}_{t-1} - \text{PR}_t$$

- $\text{PR}_t$ is the principal repaid in period $t$.
- $\text{OB}_0 = L$, the loan amount, so the interest in period 1 is $iL$.

In a level-payment loan the interest portion falls and the principal portion rises from one payment to the next, as the balance is paid down. Writing $K = i\,\text{OB}_{t-1} + \text{PR}_t$ for two periods in a row gives two equations in the unknown balance and payment. The [[Amortization Schedule|amortization schedule]] sets these out for every payment.

> [!example]- A $\$10{,}000$ loan at 5% a year is repaid by 3 level payments at the end of each year. How is the first payment split? {Example}
> - The payment is $K = 10{,}000 / a_{\overline{3}|0.05} = 10{,}000 / 2.723248 = 3{,}672.09$.
> - The interest in year 1 is $0.05 \times 10{,}000 = 500.00$.
> - The principal repaid is $3{,}672.09 - 500.00 = 3{,}172.09$.
> - The balance after the first payment is $10{,}000 - 3{,}172.09 = 6{,}827.91$, so the interest in year 2 is $0.05 \times 6{,}827.91 = 341.40$.

## Interest on other kinds of loan

On a loan where only interest is paid each period and the principal is repaid at the end, the interest each period is the principal times the effective rate per period. The total interest is that amount times the number of periods. For a nominal annual rate [[Convertible m-thly|convertible $m$-thly]], the rate per period is the nominal rate divided by $m$.

On a loan that repays a fixed amount of principal $R$ each period plus interest on the unpaid balance, the balance at the start of period $k$ is $L - (k-1)R$. The interest in period $k$ is $i\left[L - (k-1)R\right]$. So the interest falls by $iR$ from each period to the next.

> [!example]- A $\$20{,}000$ loan charges 6% convertible monthly, and only interest is paid each month. What is each monthly payment? {Example}
> - The rate per month is $0.06/12 = 0.005$.
> - Each payment is $20{,}000 \times 0.005 = 100$.

## Interest as a valuation assumption

In measuring pension obligations, the discount rate is one of the economic assumptions used to convert future payments into present values. A higher interest rate lowers the present value of every future payment.
