---
verification:
  status: verified
  confidence: medium
  last_checked: 2026-12-11
  last_checked_by: agent:validate-v1
  content_hash: sha256:a87e170b2b5b7e0c31191fecd649c7f12339dfe46017bb09765dd759bcb9fe7e
  sources:
    - "SOA Financial Mathematics Exam syllabus, December 2026, p.3, sha256:b4189b65d60ab3c9250a8bf5ed48a28a8365c92ab7d673aba25d50ee339edb39 — https://www.soa.org/globalassets/assets/files/edu/2026/fall/syllabi/2026-12-exam-fm-syllabus.pdf"
    - "Finan, A Basic Course in the Theory of Interest and Derivatives Markets, p.184-185, sha256:41664968f8b6dcf60e4af92ed71bad63eda94dded40bc63e619fd3c2755efa93 — https://web.archive.org/web/20110515191344/http://faculty.atu.edu/mfinan/actuarieshall/mainf.pdf"
    - "SOA study note FM-23-05, Broverman, Review of Calculator Functions for the Texas Instruments BA II Plus, p.11-12, sha256:1b71586cc1b08d7bc36c04ecb3d4e6b367fce30f394e63efafc879e6b6e466fa — https://www.soa.org/globalassets/assets/files/edu/FM-23-05.pdf"
    - "SOA Exam FM Sample Questions (rev. Aug 2026), Q 87, questions PDF p.39, sha256:d20b5cf2b78cb4cddb3dc556e0df62c40b7d510b7941b546809cc58c4b71a069 — https://www.soa.org/globalassets/assets/files/edu/2018/2018-10-exam-fm-sample-questions.pdf"
    - "SOA Exam FM Sample Solutions (rev. Aug 2026), Q 337, solutions PDF p.89, sha256:ae4ec6082b43944a0c44cefaf02cdc24cf2e011dcd57366ea5f9cb32d3323f69 — https://www.soa.org/globalassets/assets/files/edu/2018/2018-10-exam-fm-sample-solutions.pdf"
    - "SOA Exam FM Sample Solutions (rev. Aug 2026), Q 380, solutions PDF p.100, sha256:ae4ec6082b43944a0c44cefaf02cdc24cf2e011dcd57366ea5f9cb32d3323f69 — https://www.soa.org/globalassets/assets/files/edu/2018/2018-10-exam-fm-sample-solutions.pdf"
    - "Finan, A Basic Course in the Theory of Interest and Derivatives Markets, p.184-186, sha256:41664968f8b6dcf60e4af92ed71bad63eda94dded40bc63e619fd3c2755efa93 — https://web.archive.org/web/20110515191344/http://faculty.atu.edu/mfinan/actuarieshall/mainf.pdf"
    - "Finan, A Basic Course in the Theory of Interest and Derivatives Markets, p.372, sha256:41664968f8b6dcf60e4af92ed71bad63eda94dded40bc63e619fd3c2755efa93 — https://web.archive.org/web/20110515191344/http://faculty.atu.edu/mfinan/actuarieshall/mainf.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Term of Loan.md
---

![[Media/Figures/Term_of_Loan.svg|340]]

The **Term of Loan** is the number of payment periods from the start of a [[Loans|loan]] to its last payment, $n$.

The term is one of five items in a loan calculation, with the [[Interest Rate|interest rate]], the [[Payment Amount|payment amount]], the [[Payment Period|payment period]] and the [[Principal|principal]]. Given any four, the fifth can be found from the equation of value $L = K\,a_{\overline{n}|i}$.

For a loan of $L$ repaid by level payments $K$ at the end of each period at rate $i$ per period, $v^n = 1 - iL/K$, and the term is

> $$n = \frac{-\ln\left(1 - iL/K\right)}{\ln(1+i)}$$

- $iL < K$.

If $K \le iL$, the payments do not repay any principal and the loan is never repaid.

The same equation, with the [[Outstanding Balance|outstanding balance]] in place of $L$, gives the number of payments still to be made at any time.

When $n$ is not a whole number, the loan has as many full payments as the whole-number part of $n$, and a [[Final Payment|final payment]] of a different size. It is either a larger [[Balloon Payment|balloon payment]] made with the last full payment, or a smaller [[Drop Payment|drop payment]] made one period later.

> [!example]- A $\$20{,}000$ loan at 6% convertible monthly is repaid by $\$400$ a month for as long as necessary. How many payments are made, if the last is a drop payment? {Example}
> - The rate per month is $0.06/12 = 0.005$.
> - Then $v^n = 1 - 0.005 \times 20{,}000/400 = 0.75$.
> - So $n = -\ln 0.75 / \ln 1.005 = 57.68$ months.
> - There are 57 full payments and a drop payment at the end of month 58, so 58 payments in all.

## Larger payments shorten the term

When a borrower starts paying more than the scheduled payment, the loan is repaid sooner. The new number of payments comes from setting the outstanding balance at that time equal to the new payment times $a_{\overline{n}|i}$ and solving for $n$, which is usually not a whole number.

> [!example]- How many payments are made in all? {Example}
> A $\$20{,}000$ loan at $i = 8\%$ is to be repaid by 10 level annual payments. After the 4th payment the borrower pays $\$5{,}000$ a year until the loan is repaid, with a smaller final payment.
>
> > [!answer]-
> > - The scheduled payment is $20{,}000 / a_{\overline{10}|0.08} = 20{,}000 / 6.710081 = 2{,}980.59$.
> > - After the 4th payment the balance is $2{,}980.59\,a_{\overline{6}|0.08} = 2{,}980.59 \times 4.622880 = 13{,}778.91$.
> > - For payments of $5{,}000$, $v^n = 1 - 0.08 \times 13{,}778.91/5{,}000 = 0.779537$.
> > - So $n = -\ln 0.779537/\ln 1.08 = 3.24$, so 3 full payments of $5{,}000$ are made and then a smaller one.
> > - The loan has $4 + 3 + 1 = 8$ payments in all.
