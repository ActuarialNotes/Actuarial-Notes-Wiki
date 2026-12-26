---
verification:
  status: verified
  confidence: medium
  last_checked: 2026-12-11
  last_checked_by: agent:validate-v1
  content_hash: sha256:aae143efb8867f21711d0a8cbc6b7aaa288ec91be14018a2f0a01bf77ee4cc9a
  sources:
    - "SOA, Notation and terminology used for Exam FM, p.1, sha256:f6cfa778c3c08d8118ff41f1cda86eda553cf5542b73ade914082fa55a292a0c — https://www.soa.org/globalassets/assets/Files/Edu/2019/exam-fm-notation-terminology2.pdf"
    - "Finan, A Basic Course in the Theory of Interest and Derivatives Markets, p.144-146, sha256:41664968f8b6dcf60e4af92ed71bad63eda94dded40bc63e619fd3c2755efa93 — https://web.archive.org/web/20110515191344/http://faculty.atu.edu/mfinan/actuarieshall/mainf.pdf"
    - "SOA Exam FM Sample Solutions (rev. Aug 2026), Q 4, solutions PDF p.4, sha256:ae4ec6082b43944a0c44cefaf02cdc24cf2e011dcd57366ea5f9cb32d3323f69 — https://www.soa.org/globalassets/assets/files/edu/2018/2018-10-exam-fm-sample-solutions.pdf"
    - "Finan, A Basic Course in the Theory of Interest and Derivatives Markets, p.144-147, 157-161, 168, 176-178, 184, 192, 210-213, 218-220, 228-232, 237-239, 268, sha256:41664968f8b6dcf60e4af92ed71bad63eda94dded40bc63e619fd3c2755efa93 — https://web.archive.org/web/20110515191344/http://faculty.atu.edu/mfinan/actuarieshall/mainf.pdf"
    - "SOA, Notation and terminology used for Exam FM, p.1-2, sha256:f6cfa778c3c08d8118ff41f1cda86eda553cf5542b73ade914082fa55a292a0c — https://www.soa.org/globalassets/assets/Files/Edu/2019/exam-fm-notation-terminology2.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Annuity Immediate.md
---

![[Media/Figures/Annuity_Immediate.svg|340]]

An **Annuity Immediate** is an annuity whose payments are made at the end of each period. An annuity-immediate of $n$ payments of 1 pays at times $1, 2, \ldots, n$. Its present value one period before the first payment, at an [[Effective Rate|effective rate]] $i$ per period, is

> $$a_{\overline{n}|i} = v + v^2 + \cdots + v^n$$

> $$a_{\overline{n}|i} = \frac{1 - v^n}{i}$$

- $v = \frac{1}{1+i}$ is the [[Discount Factor|discount factor]].
- The subscript $i$ is dropped when only one rate is in use.

A level payment $K$ at the end of each period has present value $K\,a_{\overline{n}|}$. A [[Bond Price|bond]]'s coupons are valued this way. An [[Annuity Due|annuity-due]] makes the same payments one period earlier, at times $0$ to $n - 1$. The rate $i$ is the effective rate for the period between payments, so monthly payments are valued at the effective rate per month.

> [!idea] The idea
> A deposit of 1 for $n$ periods pays interest $i$ at the end of each period and is returned at time $n$, so $1 = i\,a_{\overline{n}|} + v^n$.

With no last payment the annuity is a [[Perpetuity|perpetuity-immediate]], worth $a_{\overline{\infty}|} = \frac{1}{i}$. Since $i\,a_{\overline{n}|} = 1 - v^n$, the perpetuity's first $n$ payments make up the share $1 - v^n$ of that value. For the same reason, $\frac{1 - v^m}{1 - v^k} = \frac{a_{\overline{m}|}}{a_{\overline{k}|}}$.

> [!example]- At $i = 6\%$, what is the present value of $\$1{,}200$ at the end of each year for 5 years? {Example}
> - The discount factor for 5 years is $v^5 = (1.06)^{-5} = 0.747258$.
> - The annuity factor is $a_{\overline{5}|0.06} = \frac{1 - 0.747258}{0.06} = 4.212364$.
> - The present value is $1{,}200 \times 4.212364 = 5{,}054.84$.

## Accumulated value

The [[Accumulated Value|accumulated value]] of an annuity-immediate of $n$ payments of 1, at the time of the last payment, is

> $$s_{\overline{n}|i} = \frac{(1+i)^n - 1}{i}$$

> $$s_{\overline{n}|i} = (1+i)^n\,a_{\overline{n}|i}$$

- The last payment is made on the valuation date and earns no interest.

> [!example]- $\$500$ is deposited at the end of each year for 10 years at $i = 4\%$. What is the fund worth just after the last deposit? {Example}
> - The accumulation factor for 10 years is $(1.04)^{10} = 1.480244$.
> - The annuity factor is $s_{\overline{10}|0.04} = \frac{1.480244 - 1}{0.04} = 12.006107$.
> - The fund is $500 \times 12.006107 = 6{,}003.05$.

## Deferred annuity-immediate

When the first payment is at time $k + 1$, the formula gives the value at time $k$. The present value at time 0 of this [[Deferred Annuity|deferred annuity]] is

> $$v^k\,a_{\overline{n}|}$$

> $$a_{\overline{k+n}|} - a_{\overline{k}|}$$

- $k$ is the number of periods from time 0 to one period before the first payment.

A loan whose first payment is deferred is accumulated to time $k$, and that amount is set equal to $K\,a_{\overline{n}|}$.

> [!example]- At $i = 6\%$, five yearly payments of $\$1{,}000$ start at the end of year 4. What is their present value? {Example}
> - The first payment is at time 4, so the formula gives the value at time 3: $1{,}000\,a_{\overline{5}|} = 4{,}212.36$.
> - Discounting 3 years, $v^3 = (1.06)^{-3} = 0.839619$.
> - The present value is $4{,}212.36 \times 0.839619 = 3{,}536.78$.
> - As a check, $1{,}000\,(a_{\overline{8}|} - a_{\overline{3}|}) = 3{,}536.78$.

## Loan repaid by level payments

A [[Loans|loan]] of amount $L$ equals the present value of its payments at the loan rate. For $n$ level payments at the end of each period, the payment is

> $$K = \frac{L}{a_{\overline{n}|i}}$$

Just after the $t$th payment, the [[Outstanding Balance|outstanding balance]] is the present value of the payments left, $\text{OB}_t = K\,a_{\overline{n-t}|}$.

> [!example]- A loan of $\$15{,}000$ at $i^{(12)} = 6\%$ is repaid by 36 monthly payments at the end of each month. What is each payment? {Example}
> - The effective rate per month is $\frac{0.06}{12} = 0.005$.
> - The annuity factor is $a_{\overline{36}|0.005} = \frac{1 - (1.005)^{-36}}{0.005} = 32.871016$.
> - The payment is $\frac{15{,}000}{32.871016} = 456.33$.

> [!trap] Dividing an effective annual rate by 12
> Monthly payments of $\$100$ for 10 years at an effective annual rate of $6\%$ are 120 payments at the monthly rate $j = (1.06)^{1/12} - 1 = 0.486755\%$. Their present value is $100\,a_{\overline{120}|j} = 9{,}072.43$. Using $\frac{6\%}{12} = 0.5\%$ gives $9{,}007.35$, which is wrong.
