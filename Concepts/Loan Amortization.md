---
verification:
  status: stale
  confidence: null
  last_checked: 2026-09-29
  last_checked_by: agent:validate-v1
  content_hash: sha256:e98f324806120c74880bedb821c23f7faccd4c2b0da0e89a287ef788ba529714
  sources:
    - "SOA Financial Mathematics Exam syllabus, December 2026, p.3, sha256:b4189b65d60ab3c9250a8bf5ed48a28a8365c92ab7d673aba25d50ee339edb39 — https://www.soa.org/globalassets/assets/files/edu/2026/fall/syllabi/2026-12-exam-fm-syllabus.pdf"
    - "Finan, A Basic Course in the Theory of Interest and Derivatives Markets, p.333-335, sha256:41664968f8b6dcf60e4af92ed71bad63eda94dded40bc63e619fd3c2755efa93 — https://web.archive.org/web/20110515191344/http://faculty.atu.edu/mfinan/actuarieshall/mainf.pdf"
    - "Finan, A Basic Course in the Theory of Interest and Derivatives Markets, p.342-343, sha256:41664968f8b6dcf60e4af92ed71bad63eda94dded40bc63e619fd3c2755efa93 — https://web.archive.org/web/20110515191344/http://faculty.atu.edu/mfinan/actuarieshall/mainf.pdf"
    - "Finan, A Basic Course in the Theory of Interest and Derivatives Markets, p.345-346, sha256:41664968f8b6dcf60e4af92ed71bad63eda94dded40bc63e619fd3c2755efa93 — https://web.archive.org/web/20110515191344/http://faculty.atu.edu/mfinan/actuarieshall/mainf.pdf"
    - "SOA Exam FM Sample Questions (rev. Aug 2026), Q 125, questions PDF p.53, sha256:d20b5cf2b78cb4cddb3dc556e0df62c40b7d510b7941b546809cc58c4b71a069 — https://www.soa.org/globalassets/assets/files/edu/2018/2018-10-exam-fm-sample-questions.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Loan Amortization.md
---

**Loan Amortization** is the repayment of a [[Loans|loan]] by the [[Amortization|amortization method]]. The borrower makes a series of payments $K_1, K_2, \ldots, K_n$ whose present value at the loan rate equals the amount lent. Each payment first pays the interest due on the balance at the start of its period, with the rest repaying principal.

For a loan of $L$ at rate $i$ per payment period, one period of the loan is the recursion

> $$\text{OB}_t = \text{OB}_{t-1}(1+i) - K_t$$

> $$I_t = i\,\text{OB}_{t-1}$$

> $$\text{PR}_t = K_t - I_t$$

- $\text{OB}_t$ is the [[Outstanding Balance|outstanding balance]] just after payment $t$, and $\text{OB}_0 = L$.
- $K_t$ is payment $t$.
- $I_t$ is the interest in payment $t$.
- $\text{PR}_t$ is the principal repaid by payment $t$, which is also $\text{OB}_{t-1} - \text{OB}_t$.

Each $t$ gives one row of an [[Amortization Schedule|amortization schedule]]. The [[Outstanding Balance|prospective]] and [[Outstanding Balance#The retrospective method|retrospective]] methods give $\text{OB}_{t-1}$ directly, so any one row can be built without the rows before it.

The relations hold whether or not the payments are level. A payment equal to the interest due repays no principal and leaves the balance unchanged. A smaller payment makes the balance grow. A loan whose payments never exceed the interest due is never paid off.

> [!example]- How much is the 5th payment, and how much of it is interest and principal? {Example}
> A $\$10{,}000$ loan at an annual effective rate of 5% is repaid by 8 payments at the end of each year: $\$1{,}000$ in each of years 1 to 4, and a level amount $X$ in each of years 5 to 8.
>
> > [!answer]-
> > - The loan is the present value of the payments, with $a_{\overline{4}|} = 3.545951$ and $v^4 a_{\overline{4}|} = 2.917262$:
> >
> > > $$
> > > \begin{aligned}
> > > 10000 &= 1000\,a_{\overline{4}|} + X\,v^4\,a_{\overline{4}|} \\
> > > X &= \frac{10000 - 3545.95}{2.917262} \\
> > > &= 2{,}212.37
> > > \end{aligned}
> > > $$
> >
> > - Retrospectively, the balance just after the 4th payment is $\text{OB}_4 = 10{,}000(1.05)^4 - 1{,}000\,s_{\overline{4}|}$.
> > - With $(1.05)^4 = 1.21550625$ and $s_{\overline{4}|} = 4.310125$, this is $12{,}155.06 - 4{,}310.13 = 7{,}844.94$.
> > - Prospectively it is the four remaining payments, $2{,}212.37 \times 3.545951 = 7{,}844.94$, the same balance.
> > - The interest in the 5th payment is $I_5 = 0.05 \times 7{,}844.94 = 392.25$.
> > - The principal repaid is $\text{PR}_5 = 2{,}212.37 - 392.25 = 1{,}820.12$, leaving $\text{OB}_5 = 6{,}024.82$.
> > - Retrospectively, the loan accumulates to $10{,}000(1.05)^3 = 11{,}576.25$ by time 3 and the payments to $1{,}000\,s_{\overline{3}|} = 3{,}152.50$, so $\text{OB}_3 = 8{,}423.75$.
> > - So the 4th payment repaid $1{,}000 - 0.05 \times 8{,}423.75 = 578.81$ of principal, and the larger 5th payment more than triples it.

## Principal and interest over several payments

Adding up rows of the schedule, the principal repaid in payments $j+1$ through $k$ is

> $$\sum_{t=j+1}^{k} \text{PR}_t = \text{OB}_j - \text{OB}_k$$

The interest paid in those payments is their total less $\text{OB}_j - \text{OB}_k$. Over the whole loan the principal portions add up to $L$, so the total interest is the total of the payments less $L$.

> [!example]- A $\$50{,}000$ loan is repaid by 20 level annual payments at 6%. How much principal and how much interest do payments 6 to 10 contain? {Example}
> - The payment is $K = 50{,}000 / a_{\overline{20}|} = 50{,}000 / 11.469921 = 4{,}359.2279$.
> - Prospectively, $\text{OB}_5 = 4{,}359.2279\,a_{\overline{15}|} = 4{,}359.2279 \times 9.712249 = 42{,}337.91$.
> - Prospectively, $\text{OB}_{10} = 4{,}359.2279\,a_{\overline{10}|} = 4{,}359.2279 \times 7.360087 = 32{,}084.30$.
> - The principal repaid in payments 6 to 10 is $42{,}337.91 - 32{,}084.30 = 10{,}253.61$.
> - The five payments total $5 \times 4{,}359.2279 = 21{,}796.14$, so the interest in them is $21{,}796.14 - 10{,}253.61 = 11{,}542.53$.

## Level payments

With level payments $K$ for $n$ periods, the principal repaid by payment $t$ is

> $$\text{PR}_t = K\,v^{\,n-t+1}$$

- $v = \frac{1}{1+i}$.

The principal portions grow geometrically, so $\text{PR}_{t+1} = \text{PR}_t(1+i)$. This is the [[Amortization#Level payments|level-payment amortization]] of a loan.

> [!example]- A loan is repaid by level annual payments at 5%. The 3rd payment repays $\$400$ of principal. How much principal does the 7th payment repay? {Example}
> - Each payment repays $1.05$ times the principal of the one before.
> - The 7th payment is 4 payments after the 3rd, so it repays $400 \times 1.05^4 = 486.20$.
