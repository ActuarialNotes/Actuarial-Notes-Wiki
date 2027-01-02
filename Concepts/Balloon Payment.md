---
verification:
  status: verified
  confidence: medium
  last_checked: 2027-01-02
  last_checked_by: agent:validate-v1
  content_hash: sha256:ca2f9e8e12f05dc83fb54fccc7cadd107b5eb7c43ae8e0740527abdc4326ef2c
  sources:
    - "SOA Financial Mathematics Exam syllabus, December 2026, p.3, sha256:b4189b65d60ab3c9250a8bf5ed48a28a8365c92ab7d673aba25d50ee339edb39 — https://www.soa.org/globalassets/assets/files/edu/2026/fall/syllabi/2026-12-exam-fm-syllabus.pdf"
    - "Finan, A Basic Course in the Theory of Interest and Derivatives Markets, p.184-185, sha256:41664968f8b6dcf60e4af92ed71bad63eda94dded40bc63e619fd3c2755efa93 — https://web.archive.org/web/20110515191344/http://faculty.atu.edu/mfinan/actuarieshall/mainf.pdf"
    - "Finan, A Basic Course in the Theory of Interest and Derivatives Markets, p.335, sha256:41664968f8b6dcf60e4af92ed71bad63eda94dded40bc63e619fd3c2755efa93 — https://web.archive.org/web/20110515191344/http://faculty.atu.edu/mfinan/actuarieshall/mainf.pdf"
    - "Finan, A Basic Course in the Theory of Interest and Derivatives Markets, p.376, sha256:41664968f8b6dcf60e4af92ed71bad63eda94dded40bc63e619fd3c2755efa93 — https://web.archive.org/web/20110515191344/http://faculty.atu.edu/mfinan/actuarieshall/mainf.pdf"
    - "SOA study note FM-23-05, Broverman, Review of Calculator Functions for the Texas Instruments BA II Plus, p.11-12, sha256:1b71586cc1b08d7bc36c04ecb3d4e6b367fce30f394e63efafc879e6b6e466fa — https://www.soa.org/globalassets/assets/files/edu/FM-23-05.pdf"
    - "SOA Exam FM Sample Questions (rev. Aug 2026), Q 232, questions PDF pp.96-97, sha256:d20b5cf2b78cb4cddb3dc556e0df62c40b7d510b7941b546809cc58c4b71a069 — https://www.soa.org/globalassets/assets/files/edu/2018/2018-10-exam-fm-sample-questions.pdf"
    - "SOA Exam FM Sample Solutions (rev. Aug 2026), Q 337, solutions PDF p.89, sha256:ae4ec6082b43944a0c44cefaf02cdc24cf2e011dcd57366ea5f9cb32d3323f69 — https://www.soa.org/globalassets/assets/files/edu/2018/2018-10-exam-fm-sample-solutions.pdf"
    - "SOA Exam FM Sample Solutions (rev. Aug 2026), Q 126, solutions PDF p.35, sha256:ae4ec6082b43944a0c44cefaf02cdc24cf2e011dcd57366ea5f9cb32d3323f69 — https://www.soa.org/globalassets/assets/files/edu/2018/2018-10-exam-fm-sample-solutions.pdf"
    - "Finan, A Basic Course in the Theory of Interest and Derivatives Markets, p.184-186, sha256:41664968f8b6dcf60e4af92ed71bad63eda94dded40bc63e619fd3c2755efa93 — https://web.archive.org/web/20110515191344/http://faculty.atu.edu/mfinan/actuarieshall/mainf.pdf"
    - "Finan, A Basic Course in the Theory of Interest and Derivatives Markets, p.334-335, sha256:41664968f8b6dcf60e4af92ed71bad63eda94dded40bc63e619fd3c2755efa93 — https://web.archive.org/web/20110515191344/http://faculty.atu.edu/mfinan/actuarieshall/mainf.pdf"
    - "SOA Exam FM Sample Solutions, Q126: 4000 = 600·a + X·v^16, a balloon payment after 11 regular payments (PDF p.35), read 2027-01-02, sha256:076a1d2dc907b35831c761e49bd4f2541cbaa513f63ad9e635c68c70aec195f5 — https://www.soa.org/globalassets/assets/files/edu/2018/2018-10-exam-fm-sample-solutions.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Balloon Payment.md
---

![[Media/Figures/Balloon_Payment.svg|340]]

A **Balloon Payment** is a [[Final Payment|final payment]] on a [[Loans|loan]] that is larger than the regular payment, made at the time the last regular payment would be made.

For a loan of $L$ at rate $i$ per period with regular payments $K$ at times $1, \ldots, n-1$ and a balloon payment $X$ at time $n$, the balloon payment is

> $$
> \begin{aligned}
> & X = \left(L - K\,a_{\overline{n-1}|i}\right)(1+i)^n \\
> & \text{at time } n, \text{ after } n-1 \text{ payments of } K
> \end{aligned}
> $$

It is the loan amount less the present value of the regular payments, accumulated to time $n$.

The balloon payment is also the [[Outstanding Balance|outstanding balance]] just after the payment at time $n-1$, accumulated one period, $X = \text{OB}_{n-1}(1+i)$. Prospectively, $\text{OB}_{n-1}$ is the present value of the balloon payment, $X v$.

## Paying a loan off for as long as necessary

A loan repaid by payments of $K$ "for as long as necessary" usually needs a number of payments $n$ that is not a whole number, solved from $L = K\,a_{\overline{n}|i}$. With a balloon payment, the whole-number part of $n$ is the number of payments, and the remainder is added to the last of them. That last payment is $K$ plus the balance left just after a full payment at its time. The remainder is less than $K$, so the balloon payment is less than $2K$.

> [!example]- A $\$10{,}000$ loan at $i = 8\%$ is repaid by payments of $\$1{,}500$ a year for as long as necessary, with a balloon payment. What is the balloon payment? {Example}
> - From $a_{\overline{n}|0.08} = 10{,}000/1{,}500 = 6.666667$, $v^n = 1 - 0.08 \times 6.666667 = 0.466667$.
> - So $n = -\ln 0.466667 / \ln 1.08 = 9.90$.
> - There are 9 payments, the 9th being the balloon payment.
> - Nine full payments would leave $10{,}000(1.08)^9 - 1{,}500\,s_{\overline{9}|0.08}$ owing at time 9, which is $19{,}990.05 - 18{,}731.34 = 1{,}258.71$.
> - The balloon payment at time 9 is $1{,}500 + 1{,}258.71 = 2{,}758.71$.
> - The formula above with $n = 9$ gives the same answer, $1{,}380.04 \times 1.999005 = 2{,}758.71$, with $1{,}380.04 = 10{,}000 - 1{,}500\,a_{\overline{8}|0.08}$.

## A loan scheduled with a balloon payment

A loan can also be scheduled with regular payments too small to repay it, and a balloon payment at the end that repays the rest.

> [!example]- What is the balloon payment on this loan? {Example}
> A $\$10{,}000$ loan at $i = 8\%$ is repaid by $\$1{,}200$ at the end of each of years 1 to 9 and a balloon payment at the end of year 10.
>
> > [!answer]-
> > - The balance just after the 9th payment is $10{,}000(1.08)^9 - 1{,}200\,s_{\overline{9}|0.08}$.
> > - That is $19{,}990.05 - 14{,}985.07 = 5{,}004.98$.
> > - The balloon payment is $5{,}004.98 \times 1.08 = 5{,}405.38$.

> [!trap] Balloon payment or drop payment
> A balloon payment is made with the last full payment and is larger than $K$. A [[Drop Payment|drop payment]] is made one period later and is smaller than $K$. In the first example, paying the remainder a year after the 9th full payment gives a drop payment of $1{,}258.71 \times 1.08 = 1{,}359.41$ at time 10, not a balloon payment of $2{,}758.71$ at time 9.
