---
verification:
  status: verified
  confidence: medium
  last_checked: 2027-01-02
  last_checked_by: agent:validate-v1
  content_hash: sha256:7c8f77ff5868fa46564098097668ce8435f94d66bf05c3e54afb6280422f5802
  sources:
    - "SOA, Notation and terminology used for Exam FM, p.1, sha256:f6cfa778c3c08d8118ff41f1cda86eda553cf5542b73ade914082fa55a292a0c — https://www.soa.org/globalassets/assets/Files/Edu/2019/exam-fm-notation-terminology2.pdf"
    - "SOA, Notation and terminology used for Exam FM, p.2, sha256:f6cfa778c3c08d8118ff41f1cda86eda553cf5542b73ade914082fa55a292a0c — https://www.soa.org/globalassets/assets/Files/Edu/2019/exam-fm-notation-terminology2.pdf"
    - "Finan, A Basic Course in the Theory of Interest and Derivatives Markets, p.41, sha256:41664968f8b6dcf60e4af92ed71bad63eda94dded40bc63e619fd3c2755efa93 — https://web.archive.org/web/20110515191344/http://faculty.atu.edu/mfinan/actuarieshall/mainf.pdf"
    - "SOA Exam FM Sample Questions (rev. Aug 2026), Q 403, questions PDF pp.170-171, sha256:d20b5cf2b78cb4cddb3dc556e0df62c40b7d510b7941b546809cc58c4b71a069 — https://www.soa.org/globalassets/assets/files/edu/2018/2018-10-exam-fm-sample-questions.pdf"
    - "SOA Exam FM Sample Solutions (rev. Aug 2026), Q 403, solutions PDF p.106, sha256:ae4ec6082b43944a0c44cefaf02cdc24cf2e011dcd57366ea5f9cb32d3323f69 — https://www.soa.org/globalassets/assets/files/edu/2018/2018-10-exam-fm-sample-solutions.pdf"
    - "Finan, A Basic Course in the Theory of Interest and Derivatives Markets (Arkansas Tech, 2011), §32 interest reinvested at a different rate, PDF p.292-293, sha256:41664968f8b6dcf60e4af92ed71bad63eda94dded40bc63e619fd3c2755efa93 — https://web.archive.org/web/20110515191344/http://faculty.atu.edu/mfinan/actuarieshall/mainf.pdf"
    - "Finan, A Basic Course in the Theory of Interest and Derivatives Markets (Arkansas Tech, 2011), §26 (Is)_n, PDF p.235, sha256:41664968f8b6dcf60e4af92ed71bad63eda94dded40bc63e619fd3c2755efa93 — https://web.archive.org/web/20110515191344/http://faculty.atu.edu/mfinan/actuarieshall/mainf.pdf"
    - "Finan, A Basic Course in the Theory of Interest and Derivatives Markets, pp.292-294, sha256:41664968f8b6dcf60e4af92ed71bad63eda94dded40bc63e619fd3c2755efa93 — https://web.archive.org/web/20110515191344/http://faculty.atu.edu/mfinan/actuarieshall/mainf.pdf"
    - "SOA Exam FM Sample Solutions, Q171: deposits at the end of each year, 100(25) + 9(s_25|0.08 − 25)/0.08 (PDF p.45), read 2027-01-02, sha256:076a1d2dc907b35831c761e49bd4f2541cbaa513f63ad9e635c68c70aec195f5 — https://www.soa.org/globalassets/assets/files/edu/2018/2018-10-exam-fm-sample-solutions.pdf"
    - "SOA Exam FM Sample Solutions, Q178: deposits at the start of each year, 10X + 0.12X(s_11|0.08 − 11)/0.08 (PDF p.47), read 2027-01-02, sha256:076a1d2dc907b35831c761e49bd4f2541cbaa513f63ad9e635c68c70aec195f5 — https://www.soa.org/globalassets/assets/files/edu/2018/2018-10-exam-fm-sample-solutions.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Fund Accumulation.md
---

![[Media/Figures/Fund_Accumulation.svg|340]]

**Fund Accumulation** is the growth of a fund's balance from the deposits made into it, less the withdrawals made from it, and the interest that the balance earns.

For a fund earning an [[Effective Rate|effective rate]] $i$ per period, with a net deposit $C_t$ at time $t$, the balance at time $n$ is

> $$\text{AV}_n = \sum_{t \le n} C_t\,(1+i)^{n-t}$$

- $C_t$ is negative for a withdrawal.
- An initial deposit is $C_0$, accumulated for all $n$ periods.

The balance is the [[Accumulated Value|accumulated value]] of the deposits minus the accumulated value of the withdrawals. Level deposits $K$ at the end of each period accumulate to $K\,s_{\overline{n}|i}$, an [[Annuity Immediate|annuity-immediate]], and level deposits at the start of each period to $K\,\ddot{s}_{\overline{n}|i}$, an [[Annuity Due|annuity-due]].

> [!example]- What is the fund's balance at the end of year 6? {Example}
> $\$2{,}000$ is deposited into a fund today, and $\$300$ more at the end of each year for 6 years. The fund earns 5% a year.
>
> > [!answer]-
> > - The initial deposit accumulates to $2{,}000(1.05)^6 = 2{,}680.19$.
> > - The yearly deposits accumulate to $300\,s_{\overline{6}|0.05} = 300 \times 6.801913 = 2{,}040.57$.
> > - The balance is $2{,}680.19 + 2{,}040.57 = 4{,}720.76$.

Money moved from one fund into a second fund accumulates in the second fund at the second fund's rate.

## Interest paid out and reinvested

When a fund pays out its interest each period, the deposit stays in the fund and earns the same interest every period. A deposit $K$ earning rate $i$ pays $iK$ at the end of each period. If that interest is reinvested at a rate $j$, the total at the end of $n$ periods is

> $$\text{AV}_n = K + iK\,s_{\overline{n}|j}$$

- $s_{\overline{n}|j} = \frac{(1+j)^n - 1}{j}$ is the accumulated value of an annuity-immediate of 1 at rate $j$.

When $j = i$ this is $K(1+i)^n$. A deposit earning [[Simple Interest|simple interest]] behaves the same way. Its interest of $iK$ a year is not added to the deposit, and the deposit is returned at the end.

> [!example]- What is the total in the two funds at the end of year 4? {Example}
> $\$500$ is deposited into Fund A, which pays interest at 5% at the end of each year. The interest is moved into Fund B, which earns 8%.
>
> > [!answer]-
> > - Fund A keeps the $500$ and pays $500 \times 0.05 = 25$ a year.
> > - Fund B holds $25\,s_{\overline{4}|0.08} = 25 \times 4.506112 = 112.65$.
> > - The total is $500 + 112.65 = 612.65$.

## Level deposits with interest reinvested

When level deposits $K$ earn rate $i$ and the interest is paid out and reinvested at rate $j$, the balance on which interest is paid grows by $K$ with each deposit. The interest payments are $iK, 2iK, 3iK, \ldots$, an [[Arithmetic Progression|arithmetic progression]]. For $n$ deposits at the end of each period, the first interest payment is one period after the first deposit, and the total at time $n$ is

> $$
> \begin{aligned}
> & \text{Deposits at the end of each period:} \\
> & \text{AV}_n = nK + iK\,\frac{s_{\overline{n}|j} - n}{j}
> \end{aligned}
> $$

- $\frac{s_{\overline{n}|j} - n}{j}$ is the accumulated value at time $n$ of payments $0, 1, \ldots, n-1$ at times $1, \ldots, n$.

For $n$ deposits at the start of each period, there are $n$ interest payments $iK, \ldots, niK$ at times $1, \ldots, n$, and the total is

> $$
> \begin{aligned}
> & \text{Deposits at the start of each period:} \\
> & \text{AV}_n = nK + iK\,\frac{s_{\overline{n+1}|j} - (n+1)}{j}
> \end{aligned}
> $$

> [!example]- What is the total at the end of year 5? {Example}
> $\$1{,}000$ is deposited at the end of each year for 5 years into a fund paying 6%. The interest is paid out each year and reinvested at 4%.
>
> > [!answer]-
> > - The interest payments are $60, 120, 180, 240$ at times 2 to 5.
> > - With $s_{\overline{5}|0.04} = 5.416323$, the reinvested interest is $60 \times \frac{5.416323 - 5}{0.04} = 624.48$.
> > - The total is $5 \times 1{,}000 + 624.48 = 5{,}624.48$.

## Loan payments reinvested

A lender who reinvests each loan payment accumulates the payments at the reinvestment rate, whatever the loan's rate. The loan's rate sets the payment, and the reinvestment rate sets what the payments grow to. When the reinvestment rate changes during the term, the payments before the change are accumulated to the date of the change at the first rate, and that amount and the later payments grow at the new rate. The lender's [[Rate of Return|rate of return]] over the term solves $L(1+i)^n = \text{AV}_n$ for a loan amount $L$.

> [!example]- What is the lender's rate of return over the term? {Example}
> A loan of $\$10{,}000$ at 8% is repaid by 5 level payments at the end of each year. The lender reinvests each payment at 5%.
>
> > [!answer]-
> > - The payment is $10{,}000 / a_{\overline{5}|0.08} = 10{,}000 / 3.992710 = 2{,}504.56$.
> > - The payments accumulate to $2{,}504.56\,s_{\overline{5}|0.05} = 2{,}504.56 \times 5.525631 = 13{,}839.30$.
> > - The rate of return solves $10{,}000(1+i)^5 = 13{,}839.30$.
> > - So $i = 1.383930^{1/5} - 1 = 6.71\%$, less than the loan's 8%.
