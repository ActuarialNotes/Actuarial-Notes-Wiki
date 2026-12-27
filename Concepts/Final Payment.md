---
verification:
  status: verified
  confidence: medium
  last_checked: 2026-12-11
  last_checked_by: agent:validate-v1
  content_hash: sha256:88b42d20372fa2ec8578977c4fe8d551c62f896fc619019ce50b162db8b6acee
  sources:
    - "SOA Financial Mathematics Exam syllabus, December 2026, p.3, sha256:b4189b65d60ab3c9250a8bf5ed48a28a8365c92ab7d673aba25d50ee339edb39 — https://www.soa.org/globalassets/assets/files/edu/2026/fall/syllabi/2026-12-exam-fm-syllabus.pdf"
    - "Finan, A Basic Course in the Theory of Interest and Derivatives Markets, p.184-185, sha256:41664968f8b6dcf60e4af92ed71bad63eda94dded40bc63e619fd3c2755efa93 — https://web.archive.org/web/20110515191344/http://faculty.atu.edu/mfinan/actuarieshall/mainf.pdf"
    - "Finan, A Basic Course in the Theory of Interest and Derivatives Markets, p.335, sha256:41664968f8b6dcf60e4af92ed71bad63eda94dded40bc63e619fd3c2755efa93 — https://web.archive.org/web/20110515191344/http://faculty.atu.edu/mfinan/actuarieshall/mainf.pdf"
    - "SOA Exam FM Sample Questions (rev. Aug 2026), Q 87, questions PDF p.39, sha256:d20b5cf2b78cb4cddb3dc556e0df62c40b7d510b7941b546809cc58c4b71a069 — https://www.soa.org/globalassets/assets/files/edu/2018/2018-10-exam-fm-sample-questions.pdf"
    - "SOA Exam FM Sample Solutions (rev. Aug 2026), Q 380, solutions PDF p.100, sha256:ae4ec6082b43944a0c44cefaf02cdc24cf2e011dcd57366ea5f9cb32d3323f69 — https://www.soa.org/globalassets/assets/files/edu/2018/2018-10-exam-fm-sample-solutions.pdf"
    - "SOA Exam FM Sample Solutions (rev. Aug 2026), Q 337, solutions PDF p.89, sha256:ae4ec6082b43944a0c44cefaf02cdc24cf2e011dcd57366ea5f9cb32d3323f69 — https://www.soa.org/globalassets/assets/files/edu/2018/2018-10-exam-fm-sample-solutions.pdf"
    - "Finan, A Basic Course in the Theory of Interest and Derivatives Markets, p.184-186, sha256:41664968f8b6dcf60e4af92ed71bad63eda94dded40bc63e619fd3c2755efa93 — https://web.archive.org/web/20110515191344/http://faculty.atu.edu/mfinan/actuarieshall/mainf.pdf"
    - "Finan, A Basic Course in the Theory of Interest and Derivatives Markets, p.334-335, sha256:41664968f8b6dcf60e4af92ed71bad63eda94dded40bc63e619fd3c2755efa93 — https://web.archive.org/web/20110515191344/http://faculty.atu.edu/mfinan/actuarieshall/mainf.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Final Payment.md
---

![[Media/Figures/Final_Payment.svg|340]]

The **Final Payment** of a [[Loans|loan]] is the last payment, the one that reduces the [[Outstanding Balance|outstanding balance]] to zero. It differs from the regular payment when the regular payments do not repay the loan exactly.

The final payment repays the balance left after the payment before it, with one period's interest. If it is made at time $t$, one period after the previous payment, at rate $i$ per period, it is

> $$X = \text{OB}_{t-1}\,(1+i)$$

- $X$ is the final payment.
- $\text{OB}_{t-1}$ is the outstanding balance just after the payment at time $t-1$.

Prospectively, $\text{OB}_{t-1}$ is the present value of the one payment left, $X v$.

## Number of regular payments

A loan of $L$ repaid by payments of $K$ at the end of each period "for as long as necessary" satisfies $L = K\,a_{\overline{n}|i}$. Solving for $n$ gives

> $$n = \frac{-\ln\left(1 - iL/K\right)}{\ln(1+i)}$$

The answer is usually not a whole number. The loan then has as many full payments of $K$ as the whole-number part of $n$, and a final payment of a different size. The remainder is paid in one of two ways.

- Added to the last full payment, it makes a final payment larger than $K$, a **[[Balloon Payment|balloon payment]]**.
- Paid one period after the last full payment, it is a final payment smaller than $K$, a **[[Drop Payment|drop payment]]**.

Either final payment can also be found from the equation of value, which sets the loan amount equal to the present value of the full payments plus the present value of the final payment.

> [!example]- A $\$1{,}000$ loan at $i = 6\%$ is repaid by annual payments of $\$250$ for as long as necessary. What is the final payment, if it is a drop payment? {Example}
> - From $a_{\overline{n}|0.06} = 1{,}000/250 = 4$, $v^n = 1 - 0.06 \times 4 = 0.76$.
> - So $n = -\ln 0.76 / \ln 1.06 = 4.71$, and 4 full payments are made.
> - The balance just after the 4th is $\text{OB}_4 = 1{,}000(1.06)^4 - 250\,s_{\overline{4}|0.06}$, which is $1{,}262.48 - 1{,}093.65 = 168.82$.
> - The final payment at time 5 is $168.82 \times 1.06 = 178.95$.

## Rounded payments

When a level payment is rounded, the payments no longer repay the loan exactly, and the final payment makes up the difference. It is found from the equation of value, which sets the loan amount equal to the present value of the rounded payments plus the present value of the final payment.

> [!example]- A $\$10{,}000$ loan at $i = 5\%$ is repaid by 4 annual payments, the first 3 rounded to $\$2{,}800$. What is the 4th payment? {Example}
> - The 3 rounded payments have present value $2{,}800\,a_{\overline{3}|0.05} = 2{,}800 \times 2.723248 = 7{,}625.09$.
> - The 4th payment must have present value $10{,}000 - 7{,}625.09 = 2{,}374.91$.
> - The 4th payment is $2{,}374.91 \times (1.05)^4 = 2{,}886.71$.
