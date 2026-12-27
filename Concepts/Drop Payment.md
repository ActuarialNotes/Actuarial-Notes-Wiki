---
verification:
  status: verified
  confidence: medium
  last_checked: 2026-12-11
  last_checked_by: agent:validate-v1
  content_hash: sha256:aa4288dfa5d45fcf852a77901375065c9c833571caef60f98a2b80fd76674015
  sources:
    - "SOA Financial Mathematics Exam syllabus, December 2026, p.3, sha256:b4189b65d60ab3c9250a8bf5ed48a28a8365c92ab7d673aba25d50ee339edb39 — https://www.soa.org/globalassets/assets/files/edu/2026/fall/syllabi/2026-12-exam-fm-syllabus.pdf"
    - "Finan, A Basic Course in the Theory of Interest and Derivatives Markets, p.184-185, sha256:41664968f8b6dcf60e4af92ed71bad63eda94dded40bc63e619fd3c2755efa93 — https://web.archive.org/web/20110515191344/http://faculty.atu.edu/mfinan/actuarieshall/mainf.pdf"
    - "SOA Exam FM Sample Questions (rev. Aug 2026), Q 87, questions PDF p.39, sha256:d20b5cf2b78cb4cddb3dc556e0df62c40b7d510b7941b546809cc58c4b71a069 — https://www.soa.org/globalassets/assets/files/edu/2018/2018-10-exam-fm-sample-questions.pdf"
    - "SOA Exam FM Sample Solutions (rev. Aug 2026), Q 87, solutions PDF p.25, sha256:ae4ec6082b43944a0c44cefaf02cdc24cf2e011dcd57366ea5f9cb32d3323f69 — https://www.soa.org/globalassets/assets/files/edu/2018/2018-10-exam-fm-sample-solutions.pdf"
    - "SOA Exam FM Sample Solutions (rev. Aug 2026), Q 380, solutions PDF p.100, sha256:ae4ec6082b43944a0c44cefaf02cdc24cf2e011dcd57366ea5f9cb32d3323f69 — https://www.soa.org/globalassets/assets/files/edu/2018/2018-10-exam-fm-sample-solutions.pdf"
    - "Finan, A Basic Course in the Theory of Interest and Derivatives Markets, p.184-186, sha256:41664968f8b6dcf60e4af92ed71bad63eda94dded40bc63e619fd3c2755efa93 — https://web.archive.org/web/20110515191344/http://faculty.atu.edu/mfinan/actuarieshall/mainf.pdf"
    - "Finan, A Basic Course in the Theory of Interest and Derivatives Markets, p.334-335, sha256:41664968f8b6dcf60e4af92ed71bad63eda94dded40bc63e619fd3c2755efa93 — https://web.archive.org/web/20110515191344/http://faculty.atu.edu/mfinan/actuarieshall/mainf.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Drop Payment.md
---

![[Media/Figures/Drop_Payment.svg|340]]

A **Drop Payment** is a [[Final Payment|final payment]] on a [[Loans|loan]] that is smaller than the regular payment, made one period after the last full regular payment. A [[Balloon Payment|balloon payment]], by contrast, is larger than the regular payment and is made at the time of the last regular payment.

A drop payment arises when a loan of $L$ is repaid by payments of $K$ for as long as necessary and the number of payments $n$ solved from $L = K\,a_{\overline{n}|i}$ is not a whole number. The loan then has $m$ full payments, $m$ the whole-number part of $n$, and a drop payment at time $m+1$. At rate $i$ per period, the drop payment is

> $$X = \text{OB}_m\,(1+i)$$

- $\text{OB}_m$ is the [[Outstanding Balance|outstanding balance]] just after the $m$th full payment.

If $\text{OB}_m$ were $K v$ or more, another full payment could be made, so $X < K$.

The drop payment can also be found from the equation of value at time 0, which is

> $$L = K\,a_{\overline{m}|i} + X\,v^{m+1}$$

> [!example]- A $\$5{,}000$ loan at $i = 8\%$ is repaid by payments of $\$900$ a year for as long as necessary, then a drop payment. What is the drop payment? {Example}
> - From $5{,}000 = 900\,a_{\overline{n}|0.08}$, $v^n = 1 - 0.08 \times 5{,}000/900 = 0.555556$.
> - So $n = -\ln 0.555556 / \ln 1.08 = 7.64$, and 7 full payments are made.
> - The balance just after the 7th is $5{,}000(1.08)^7 - 900\,s_{\overline{7}|0.08}$, which is $8{,}569.12 - 8{,}030.52 = 538.60$.
> - The drop payment at time 8 is $538.60 \times 1.08 = 581.69$.

With monthly payments the periods are months, so the $k$th payment is made $k$ months after the loan starts, and the drop payment $m+1$ months after it. The full payments before the drop payment are divided into interest and principal as in any level-payment loan, because a later payment does not change an earlier balance.

## Payments at the start of each period

When the regular payments are made at the start of each period, at times $0, 1, \ldots, m-1$, they form an [[Annuity Due|annuity-due]]. The drop payment is made one period after the last of them, at time $m$, and the equation of value is

> $$L = K\,\ddot{a}_{\overline{m}|i} + X\,v^{m}$$

> [!example]- A $\$10{,}000$ loan at $i = 5\%$ is repaid by $\$1{,}500$ at the start of each year for as long as necessary, then a drop payment. What is the drop payment? {Example}
> - From $10{,}000 = 1{,}500\,\ddot{a}_{\overline{n}|0.05}$ with $d = 0.05/1.05$, $v^n = 1 - 10{,}000\,d/1{,}500 = 0.682540$.
> - So $n = -\ln 0.682540 / \ln 1.05 = 7.83$, and 7 full payments are made, at times 0 to 6.
> - The full payments have present value $1{,}500\,\ddot{a}_{\overline{7}|0.05} = 1{,}500 \times 6.075692 = 9{,}113.54$.
> - The drop payment at time 7 is $(10{,}000 - 9{,}113.54)(1.05)^7 = 886.46 \times 1.407100 = 1{,}247.34$.
