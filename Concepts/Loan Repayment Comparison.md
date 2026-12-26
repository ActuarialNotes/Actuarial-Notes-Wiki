---
verification:
  status: verified
  confidence: medium
  last_checked: 2026-12-11
  last_checked_by: agent:validate-v1
  content_hash: sha256:2f219a045e44479f397c629261885fd1473950068c9b25e4b1ed72e72f913a6d
  sources:
    - "Finan, A Basic Course in the Theory of Interest and Derivatives Markets, p.335, sha256:41664968f8b6dcf60e4af92ed71bad63eda94dded40bc63e619fd3c2755efa93 — https://web.archive.org/web/20110515191344/http://faculty.atu.edu/mfinan/actuarieshall/mainf.pdf"
    - "Finan, A Basic Course in the Theory of Interest and Derivatives Markets, p.342, sha256:41664968f8b6dcf60e4af92ed71bad63eda94dded40bc63e619fd3c2755efa93 — https://web.archive.org/web/20110515191344/http://faculty.atu.edu/mfinan/actuarieshall/mainf.pdf"
    - "SOA Exam FM Sample Questions (rev. Aug 2026), Q 12, questions PDF p.7, sha256:d20b5cf2b78cb4cddb3dc556e0df62c40b7d510b7941b546809cc58c4b71a069 — https://www.soa.org/globalassets/assets/files/edu/2018/2018-10-exam-fm-sample-questions.pdf"
    - "SOA Exam FM Sample Solutions (rev. Aug 2026), Q 12, solutions PDF p.6, sha256:ae4ec6082b43944a0c44cefaf02cdc24cf2e011dcd57366ea5f9cb32d3323f69 — https://www.soa.org/globalassets/assets/files/edu/2018/2018-10-exam-fm-sample-solutions.pdf"
    - "SOA Financial Mathematics Exam syllabus, December 2026, p.3, sha256:b4189b65d60ab3c9250a8bf5ed48a28a8365c92ab7d673aba25d50ee339edb39 — https://www.soa.org/globalassets/assets/files/edu/2026/fall/syllabi/2026-12-exam-fm-syllabus.pdf"
    - "Finan, A Basic Course in the Theory of Interest and Derivatives Markets, p.333, sha256:41664968f8b6dcf60e4af92ed71bad63eda94dded40bc63e619fd3c2755efa93 — https://web.archive.org/web/20110515191344/http://faculty.atu.edu/mfinan/actuarieshall/mainf.pdf"
    - "Finan, A Basic Course in the Theory of Interest and Derivatives Markets, p.353-355, sha256:41664968f8b6dcf60e4af92ed71bad63eda94dded40bc63e619fd3c2755efa93 — https://web.archive.org/web/20110515191344/http://faculty.atu.edu/mfinan/actuarieshall/mainf.pdf"
    - "Finan, A Basic Course in the Theory of Interest and Derivatives Markets, p.371-372, sha256:41664968f8b6dcf60e4af92ed71bad63eda94dded40bc63e619fd3c2755efa93 — https://web.archive.org/web/20110515191344/http://faculty.atu.edu/mfinan/actuarieshall/mainf.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Loan Repayment Comparison.md
---

![[Media/Figures/Loan_Repayment_Comparison.svg|340]]

A **Loan Repayment Comparison** sets two ways of repaying the same [[Loans|loan]] side by side, by their payments, their total interest or their rates. The usual pair is level payments by the [[Amortization|amortization method]] and equal installments of [[Principal|principal]] plus interest on the unpaid balance.

Each payment repays principal or pays [[Interest|interest]], and the principal repaid adds up to the loan amount $L$. So over the whole loan, the total interest is

> $$\text{Total interest} = \text{Total of the payments} - L$$

Interest each period is $i$ times the [[Outstanding Balance|outstanding balance]] at the start of the period, so the total interest is also

> $$\text{Total interest} = i \sum_{t=1}^{n} \text{OB}_{t-1}$$

- $n$ is the number of payments, and $\text{OB}_0 = L$.

With level payments $K$, the total of the payments is $nK$, so the total interest is $nK - L$.

## Equal principal installments

When the loan is repaid by $L/n$ of principal each period plus interest on the unpaid balance, the balance at the start of period $t$ is $L(n-t+1)/n$. The interest payments fall by the same amount each period, and their total is

> $$\text{Total interest} = i\,L\,\frac{n+1}{2}$$

> [!example]- What rate $j$ makes the two options' totals equal? {Example}
> A $\$3{,}000$ loan is repaid over 5 years in one of two ways. Option 1 is level annual payments at $i = 10\%$. Option 2 is $\$600$ of principal a year plus interest on the unpaid balance at rate $j$. The two options have the same total of payments.
>
> > [!answer]-
> > - Option 1's payment is $3{,}000 / a_{\overline{5}|0.10} = 3{,}000 / 3.790787 = 791.3924$.
> > - Its total interest is $5 \times 791.3924 - 3{,}000 = 956.96$.
> > - Option 2's total interest is $j \times 3{,}000 \times 6/2 = 9{,}000\,j$.
> > - Equal totals of payments mean equal total interest, so $9{,}000\,j = 956.96$ and $j = 10.63\%$.

## Two options at the same rate

When two options for the same loan are at the same unknown rate, the rate is solved from the option whose payments are all given. That rate then gives the unknown payment of the other option, since the loan amount is the [[Present Value|present value]] of each option's payments.

> [!example]- What payment $X$ does the second option need? {Example}
> A $\$10{,}000$ loan can be repaid by 5 annual payments of $\$2{,}500$ at the end of each year, or by 10 annual payments of $X$ at the start of each year, at the same rate.
>
> > [!answer]-
> > - The rate solves $2{,}500\,a_{\overline{5}|i} = 10{,}000$, which gives $i = 7.931\%$.
> > - At that rate, $\ddot{a}_{\overline{10}|i} = 7.264897$.
> > - So $X = 10{,}000 / 7.264897 = 1{,}376.48$.

## The sinking fund method

By the **sinking fund method**, the borrower pays the lender only the interest $iL$ each period and repays the whole loan $L$ at the end of $n$ periods. To have $L$ then, the borrower makes level deposits into a fund that earns rate $j$. The total paid each period is

> $$i\,L + \frac{L}{s_{\overline{n}|j}}$$

- $s_{\overline{n}|j} = \frac{(1+j)^n - 1}{j}$.

When $j = i$, this equals the amortization payment $L / a_{\overline{n}|i}$, because $\frac{1}{a_{\overline{n}|i}} = i + \frac{1}{s_{\overline{n}|i}}$. When the fund earns less than the loan charges, $j < i$, the sinking fund method costs more each period.

> [!example]- What is the total paid each year if the fund earns 8%, and if it earns 6%? {Example}
> A $\$1{,}000$ loan at $i = 8\%$ is repaid by the sinking fund method over 4 years.
>
> > [!answer]-
> > - The interest paid to the lender is $0.08 \times 1{,}000 = 80$ a year.
> > - At 8%, the deposit is $1{,}000 / s_{\overline{4}|0.08} = 1{,}000/4.506112 = 221.92$, and the total is $301.92$, the amortization payment $1{,}000 / a_{\overline{4}|0.08}$.
> > - At 6%, the deposit is $1{,}000 / s_{\overline{4}|0.06} = 1{,}000/4.374616 = 228.59$, and the total is $308.59$.
