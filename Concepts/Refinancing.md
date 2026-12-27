---
verification:
  status: verified
  confidence: medium
  last_checked: 2026-12-11
  last_checked_by: agent:validate-v1
  content_hash: sha256:d6a555d3c7d3844401ff14ac3501ed90d5671f9387cd78dbc450ad520e4194a2
  sources:
    - "SOA Financial Mathematics Exam syllabus, December 2026, p.3, sha256:b4189b65d60ab3c9250a8bf5ed48a28a8365c92ab7d673aba25d50ee339edb39 — https://www.soa.org/globalassets/assets/files/edu/2026/fall/syllabi/2026-12-exam-fm-syllabus.pdf"
    - "SOA, Notation and terminology used for Exam FM, p.2, sha256:f6cfa778c3c08d8118ff41f1cda86eda553cf5542b73ade914082fa55a292a0c — https://www.soa.org/globalassets/assets/Files/Edu/2019/exam-fm-notation-terminology2.pdf"
    - "Finan, A Basic Course in the Theory of Interest and Derivatives Markets, p.335, sha256:41664968f8b6dcf60e4af92ed71bad63eda94dded40bc63e619fd3c2755efa93 — https://web.archive.org/web/20110515191344/http://faculty.atu.edu/mfinan/actuarieshall/mainf.pdf"
    - "SOA Exam FM Sample Solutions (rev. Aug 2026), Q 60, solutions PDF p.18, sha256:ae4ec6082b43944a0c44cefaf02cdc24cf2e011dcd57366ea5f9cb32d3323f69 — https://www.soa.org/globalassets/assets/files/edu/2018/2018-10-exam-fm-sample-solutions.pdf"
    - "SOA Exam FM Sample Questions (rev. Aug 2026), Q 243, questions PDF p.101, sha256:d20b5cf2b78cb4cddb3dc556e0df62c40b7d510b7941b546809cc58c4b71a069 — https://www.soa.org/globalassets/assets/files/edu/2018/2018-10-exam-fm-sample-questions.pdf"
    - "Finan, A Basic Course in the Theory of Interest and Derivatives Markets, p.334-335, sha256:41664968f8b6dcf60e4af92ed71bad63eda94dded40bc63e619fd3c2755efa93 — https://web.archive.org/web/20110515191344/http://faculty.atu.edu/mfinan/actuarieshall/mainf.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Refinancing.md
---

**Refinancing** is repaying the [[Outstanding Balance|outstanding balance]] of a [[Loans|loan]] with a new loan, usually at a different [[Interest Rate|interest rate]], term or payment.

The new loan's amount is the old loan's outstanding balance at the refinancing date. On the exam, that balance is calculated at the old loan's rate $i$ unless the question says otherwise. For an old loan of $n$ level payments $K$, refinanced just after payment $t$, the new loan amount is

> $$\text{OB}_t = K\,a_{\overline{n-t}|i}$$

- $n - t$ is the number of old payments still to be made.

The new loan is then repaid at its own rate $j$, and its [[Amortization Schedule|amortization schedule]] starts again from $\text{OB}_t$. Repaid by $n'$ level payments, the new payment is

> $$K' = \frac{\text{OB}_t}{a_{\overline{n'}|j}}$$

- $n'$ is the number of payments of the new loan.

The interest in the first new payment is $j\,\text{OB}_t$. The total the borrower pays is the $t$ old payments made before refinancing plus all the payments of the new loan.

> [!example]- What is the new payment, and how much of the first new payment is interest? {Example}
> A $\$250{,}000$ loan is repaid by 20 level annual payments at $i = 7\%$. Just after the 8th payment, the borrower refinances the balance at $j = 5\%$ over the remaining 12 years.
>
> > [!answer]-
> > - The old payment is $K = 250{,}000 / a_{\overline{20}|0.07} = 250{,}000 / 10.594014 = 23{,}598.23$.
> > - At the old rate, the balance after 8 payments is $23{,}598.23 \times a_{\overline{12}|0.07} = 23{,}598.23 \times 7.942686 = 187{,}433.35$.
> > - The new payment is $K' = 187{,}433.35 / a_{\overline{12}|0.05} = 187{,}433.35 / 8.863252 = 21{,}147.24$.
> > - The first new payment contains $0.05 \times 187{,}433.35 = 9{,}371.67$ of interest.

## Keeping the old payment

A borrower can instead keep paying $K$ on the new loan and repay it sooner. The number of new payments $n'$ is solved from $\text{OB}_t = K\,a_{\overline{n'}|j}$. When $n'$ is not a whole number, the last new payment is a smaller [[Drop Payment|drop payment]]. The total number of payments is the $t$ made before refinancing plus the new ones, including the drop payment.

> [!example]- How many payments are made in all if the borrower above keeps paying $\$23{,}598.23$ a year after refinancing at 5%? {Example}
> - The new loan needs $a_{\overline{n'}|0.05} = 187{,}433.35/23{,}598.23 = 7.942686$.
> - So $v^{n'} = 1 - 0.05 \times 7.942686 = 0.602866$.
> - Then $n' = -\ln 0.602866 / \ln 1.05 = 10.37$, which is 10 full payments and a drop payment.
> - The loan has $8 + 10 + 1 = 19$ payments in all, one fewer than the 20 scheduled.

> [!trap] Calculating the balance at the new rate
> The balance is what is owed under the old loan, so it is calculated at the old rate. In the first example, $23{,}598.23 \times a_{\overline{12}|0.05} = 209{,}157.06$ is the present value of the old payments at the new rate, not the amount owed. The amount owed is $187{,}433.35$.
