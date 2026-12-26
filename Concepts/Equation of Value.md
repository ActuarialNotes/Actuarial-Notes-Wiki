---
verification:
  status: verified
  confidence: medium
  last_checked: 2026-12-11
  last_checked_by: agent:validate-v1
  content_hash: sha256:c2ea1bb069aabe35243e1e2702c062d44ec99b0fccffe76db05c126f72c8fc54
  sources:
    - "SOA, Notation and terminology used for Exam FM, p.1, sha256:f6cfa778c3c08d8118ff41f1cda86eda553cf5542b73ade914082fa55a292a0c — https://www.soa.org/globalassets/assets/Files/Edu/2019/exam-fm-notation-terminology2.pdf"
    - "SOA, Notation and terminology used for Exam FM, p.2, sha256:f6cfa778c3c08d8118ff41f1cda86eda553cf5542b73ade914082fa55a292a0c — https://www.soa.org/globalassets/assets/Files/Edu/2019/exam-fm-notation-terminology2.pdf"
    - "Finan, A Basic Course in the Theory of Interest and Derivatives Markets, p.100, sha256:41664968f8b6dcf60e4af92ed71bad63eda94dded40bc63e619fd3c2755efa93 — https://web.archive.org/web/20110515191344/http://faculty.atu.edu/mfinan/actuarieshall/mainf.pdf"
    - "Finan, A Basic Course in the Theory of Interest and Derivatives Markets, p.101, sha256:41664968f8b6dcf60e4af92ed71bad63eda94dded40bc63e619fd3c2755efa93 — https://web.archive.org/web/20110515191344/http://faculty.atu.edu/mfinan/actuarieshall/mainf.pdf"
    - "Finan, A Basic Course in the Theory of Interest and Derivatives Markets, p.102, sha256:41664968f8b6dcf60e4af92ed71bad63eda94dded40bc63e619fd3c2755efa93 — https://web.archive.org/web/20110515191344/http://faculty.atu.edu/mfinan/actuarieshall/mainf.pdf"
    - "SOA Exam FM Sample Questions (rev. Aug 2026), Q 403, questions PDF pp.170-171, sha256:d20b5cf2b78cb4cddb3dc556e0df62c40b7d510b7941b546809cc58c4b71a069 — https://www.soa.org/globalassets/assets/files/edu/2018/2018-10-exam-fm-sample-questions.pdf"
    - "SOA Exam FM Sample Solutions (rev. Aug 2026), Q 403, solutions PDF p.106, sha256:ae4ec6082b43944a0c44cefaf02cdc24cf2e011dcd57366ea5f9cb32d3323f69 — https://www.soa.org/globalassets/assets/files/edu/2018/2018-10-exam-fm-sample-solutions.pdf"
    - "SOA Financial Mathematics Exam syllabus, December 2026, p.2, sha256:b4189b65d60ab3c9250a8bf5ed48a28a8365c92ab7d673aba25d50ee339edb39 — https://www.soa.org/globalassets/assets/files/edu/2026/fall/syllabi/2026-12-exam-fm-syllabus.pdf"
    - "Finan, A Basic Course in the Theory of Interest and Derivatives Markets, pp.100-102, 206, sha256:41664968f8b6dcf60e4af92ed71bad63eda94dded40bc63e619fd3c2755efa93 — https://web.archive.org/web/20110515191344/http://faculty.atu.edu/mfinan/actuarieshall/mainf.pdf"
    - "SOA, Exam FM syllabus, December 2026, pp.2-3, sha256:b4189b65d60ab3c9250a8bf5ed48a28a8365c92ab7d673aba25d50ee339edb39 — https://www.soa.org/globalassets/assets/files/edu/2026/fall/syllabi/2026-12-exam-fm-syllabus.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Equation of Value.md
---

![[Media/Figures/Equation_of_Value.svg|340]]

An **Equation of Value** sets the value of the payments made by one party equal to the value of the payments made by the other, with every payment moved to one common date, the **comparison date**. Each side is a [[Current Value|current value]] at that date.

At an [[Effective Rate|effective rate of interest]] $i$ per period and a comparison date $T$, the equation of value is

> $$\sum_{\text{in}} C_t\,(1+i)^{T-t} = \sum_{\text{out}} C_t\,(1+i)^{T-t}$$

- The left side sums over the payments one party receives, and the right side over the payments it makes.
- A payment before $T$ is accumulated to $T$, and a payment after $T$ is discounted to it.

The equation is solved for the one quantity it leaves unknown: a payment, a time or an interest rate.

> [!example]- At 6%, what single payment at the end of year 3 replaces debts of $\$1{,}000$ due in 2 years and $\$2{,}000$ due in 5 years? {Example}
> - Take time 3 as the comparison date and call the payment $X$.
> - The debt due at time 2 is accumulated 1 year, to $1{,}000(1.06) = 1{,}060.00$.
> - The debt due at time 5 is discounted 2 years, to $2{,}000(1.06)^{-2} = 1{,}779.99$.
> - The payment is $X = 1{,}060.00 + 1{,}779.99 = 2{,}839.99$.

## Choice of comparison date

Under [[Compound Interest|compound interest]] at one rate, every comparison date gives the same answer. Moving the comparison date multiplies every term on both sides by the same power of $(1+i)$. A [[Present Value|present value]] equation at time 0 becomes an [[Accumulated Value|accumulated value]] equation at time $n$ by multiplying both sides by $(1+i)^n$.

> [!example]- Does time 0 as the comparison date give the same payment for the two debts above? {Example}
> - At time 0 the equation is $X(1.06)^{-3} = 1{,}000(1.06)^{-2} + 2{,}000(1.06)^{-5}$.
> - The right side is $890.00 + 1{,}494.52 = 2{,}384.51$.
> - So $X = 2{,}384.51 \times (1.06)^3 = 2{,}839.99$, the same payment.

## Solving for the unknown

An unknown payment appears multiplied by a known factor, so it is found by dividing. A level payment over several periods is multiplied by an [[Annuity Immediate|annuity]] factor. An unknown [[Number of Periods|number of periods]] is found by taking logarithms. An unknown [[Rate of Return|rate of return]] is found numerically, or with the quadratic formula when the equation is a quadratic in $v$.

When payments are made at a different frequency from the rate, each stream is valued as an annuity at the equivalent rate for its own payment period. Monthly deposits are valued at the monthly rate $j$, with $(1+j)^{12} = 1+i$, and annual withdrawals at the annual rate $i$. Both values are then moved to the same date.

> [!example]- What level deposit at the end of each year for 5 years, at 4%, accumulates to $\$10{,}000$ at the end of year 5? {Example}
> - Take time 5 as the comparison date and call the deposit $K$.
> - The deposits accumulate to $K\,s_{\overline{5}|0.04} = 5.416323\,K$.
> - The deposit is $K = 10{,}000 / 5.416323 = 1{,}846.27$.

## More than one interest rate

Each payment is moved to the comparison date at the rate that applies to it. Two funds earning different rates are compared by accumulating each at its own rate. When a rate changes during the term, a payment is accumulated at the first rate to the date of the change and at the new rate after it.

> [!example]- How long until the two funds are equal? {Example}
> Fund A starts with $\$1{,}000$ and earns 6% a year. Fund B starts with $\$1{,}200$ and earns 4% a year.
>
> > [!answer]-
> > - The equation of value at time $t$ is $1{,}000(1.06)^t = 1{,}200(1.04)^t$.
> > - Dividing gives $(1.06/1.04)^t = 1.2$.
> > - Taking logarithms, $t = \ln 1.2 / \ln(1.06/1.04) = 9.57$ years.

## The comparison date under simple interest

Under [[Simple Interest|simple interest]], each payment earns interest from its own date, and the answer can depend on the comparison date.

> [!example]- What payment at the end of 10 years replaces the two payments, with comparison dates of 10 and 15 years? {Example}
> Two payments of $\$100$, one now and one at the end of 5 years, are replaced by one payment $X$ at the end of 10 years. Money earns 5% simple interest from the date each payment is made.
>
> > [!answer]-
> > - At comparison date 10, the payment now grows to $100(1 + 10 \times 0.05) = 150$.
> > - The payment at time 5 grows to $100(1 + 5 \times 0.05) = 125$, so $X = 275$.
> > - At comparison date 15, the two payments grow to $100(1 + 15 \times 0.05) = 175$ and $100(1 + 10 \times 0.05) = 150$.
> > - $X$ itself earns 5 years of interest to time 15, so $1.25X = 175 + 150$.
> > - That gives $X = 325/1.25 = 260$.
> > - The two comparison dates give different payments.
