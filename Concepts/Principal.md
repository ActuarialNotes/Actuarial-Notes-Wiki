---
verification:
  status: verified
  confidence: medium
  last_checked: 2026-12-11
  last_checked_by: agent:validate-v1
  content_hash: sha256:79db358b7657529a5a511e46f8f2bb9d2138ebb12956a22f9074f34c3865828f
  sources:
    - "SOA Financial Mathematics Exam syllabus, December 2026, p.3, sha256:b4189b65d60ab3c9250a8bf5ed48a28a8365c92ab7d673aba25d50ee339edb39 — https://www.soa.org/globalassets/assets/files/edu/2026/fall/syllabi/2026-12-exam-fm-syllabus.pdf"
    - "Finan, A Basic Course in the Theory of Interest and Derivatives Markets, p.10, sha256:41664968f8b6dcf60e4af92ed71bad63eda94dded40bc63e619fd3c2755efa93 — https://web.archive.org/web/20110515191344/http://faculty.atu.edu/mfinan/actuarieshall/mainf.pdf"
    - "Finan, A Basic Course in the Theory of Interest and Derivatives Markets, p.342, sha256:41664968f8b6dcf60e4af92ed71bad63eda94dded40bc63e619fd3c2755efa93 — https://web.archive.org/web/20110515191344/http://faculty.atu.edu/mfinan/actuarieshall/mainf.pdf"
    - "Finan, A Basic Course in the Theory of Interest and Derivatives Markets, p.333, sha256:41664968f8b6dcf60e4af92ed71bad63eda94dded40bc63e619fd3c2755efa93 — https://web.archive.org/web/20110515191344/http://faculty.atu.edu/mfinan/actuarieshall/mainf.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Principal.md
---

![[Media/Figures/Principal.svg|340]]

The **Principal** of a [[Loans|loan]] is the amount borrowed, the loan amount $L$. The part of the principal not yet repaid is the [[Outstanding Balance|outstanding balance]].

Interest is charged each period on the outstanding balance at the start of the period. At the start of the first period the balance is the whole principal, so at rate $i$ per period the [[Interest|interest]] in the first payment is

> $$I_1 = i\,L$$

The rest of a payment repays principal. For a first payment $K_1$, the principal repaid is

> $$\text{PR}_1 = K_1 - i\,L$$

In later periods the interest is $i$ times a smaller balance, so with level payments more of each payment repays principal. The principal repaid in all the payments adds up to $L$.

> [!example]- A $\$15{,}000$ loan is repaid by 5 level annual payments at $i = 6\%$. How much of the first payment is interest and how much is principal? {Example}
> - The payment is $K = 15{,}000 / a_{\overline{5}|0.06} = 15{,}000 / 4.212364 = 3{,}560.95$.
> - The interest is $I_1 = 0.06 \times 15{,}000 = 900.00$.
> - The principal repaid is $\text{PR}_1 = 3{,}560.95 - 900.00 = 2{,}660.95$.

## Interest-only loan

A loan whose payments before the last are exactly the interest due repays no principal until the end. Each of those payments is $i\,L$, and the balance stays at $L$. The last payment, the principal plus the last period's interest, is

> $$L + i\,L = L(1+i)$$

> [!example]- A $\$20{,}000$ interest-only loan at $i = 5\%$ runs for 10 years with annual payments. What are the payments? {Example}
> - Each of the first 9 payments is $0.05 \times 20{,}000 = 1{,}000$.
> - The 10th payment is $20{,}000 + 1{,}000 = 21{,}000$.
