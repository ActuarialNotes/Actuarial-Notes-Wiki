---
verification:
  status: verified
  confidence: medium
  last_checked: 2026-12-11
  last_checked_by: agent:validate-v1
  content_hash: sha256:83cf533a26870d88a11ed1a4a8bd0a1550feed66d459de7461e81292491dac0f
  sources:
    - "SOA Financial Mathematics Exam syllabus, December 2026, p.3, sha256:b4189b65d60ab3c9250a8bf5ed48a28a8365c92ab7d673aba25d50ee339edb39 — https://www.soa.org/globalassets/assets/files/edu/2026/fall/syllabi/2026-12-exam-fm-syllabus.pdf"
    - "Finan, A Basic Course in the Theory of Interest and Derivatives Markets, p.334-335, sha256:41664968f8b6dcf60e4af92ed71bad63eda94dded40bc63e619fd3c2755efa93 — https://web.archive.org/web/20110515191344/http://faculty.atu.edu/mfinan/actuarieshall/mainf.pdf"
    - "SOA Exam FM Sample Solutions (rev. Aug 2026), Q 60, solutions PDF p.18, sha256:ae4ec6082b43944a0c44cefaf02cdc24cf2e011dcd57366ea5f9cb32d3323f69 — https://www.soa.org/globalassets/assets/files/edu/2018/2018-10-exam-fm-sample-solutions.pdf"
    - "SOA Exam FM Sample Solutions (rev. Aug 2026), Q 232, solutions PDF pp.59-60, sha256:ae4ec6082b43944a0c44cefaf02cdc24cf2e011dcd57366ea5f9cb32d3323f69 — https://www.soa.org/globalassets/assets/files/edu/2018/2018-10-exam-fm-sample-solutions.pdf"
    - "Finan, A Basic Course in the Theory of Interest and Derivatives Markets, p.371-372, sha256:41664968f8b6dcf60e4af92ed71bad63eda94dded40bc63e619fd3c2755efa93 — https://web.archive.org/web/20110515191344/http://faculty.atu.edu/mfinan/actuarieshall/mainf.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Outstanding Balance.md
---

![[Media/Figures/Outstanding_Balance.svg|340]]

The **Outstanding Balance** of a [[Loans|loan]] at time $t$, $\text{OB}_t$, is the amount still owed on the loan just after the payment at time $t$. It is also the balance at the start of the next period, so the balance at the start of year $t+1$ is $\text{OB}_t$.

By the **prospective method**, the outstanding balance is the [[Present Value|present value]] at time $t$ of the payments still to be made, at the loan's rate $i$. For a loan of $n$ level payments $K$ at the end of each period, $n - t$ payments remain after payment $t$, and the outstanding balance is

> $$\text{OB}_t = K\,a_{\overline{n-t}|i}$$

- $a_{\overline{n-t}|i} = \frac{1 - v^{\,n-t}}{i}$, with $v = \frac{1}{1+i}$.

The first remaining payment, payment $t+1$, is one period after time $t$. Counting time from $t$, the remaining payments are an [[Annuity Immediate|annuity-immediate]] of $n - t$ payments. With monthly payments, $n$ and $t$ count months, so a 30-year loan has $n = 360$.

> [!example]- A $\$20{,}000$ loan is repaid by 6 level annual payments at $i = 8\%$. What is the outstanding balance just after the 3rd payment? {Example}
> - The payment is $K = 20{,}000 / a_{\overline{6}|0.08} = 20{,}000 / 4.622880 = 4{,}326.3077$, kept unrounded.
> - After the 3rd payment, $6 - 3 = 3$ payments remain.
> - The outstanding balance is $\text{OB}_3 = 4{,}326.3077\,a_{\overline{3}|0.08}$, which is $4{,}326.3077 \times 2.577097 = 11{,}149.31$.

## The retrospective method

By the **retrospective method**, the outstanding balance is the loan amount $L$ accumulated to time $t$, less the [[Accumulated Value|accumulated value]] at time $t$ of the payments already made. For level payments $K$, it is

> $$\text{OB}_t = L(1+i)^t - K\,s_{\overline{t}|i}$$

- $s_{\overline{t}|i} = \frac{(1+i)^t - 1}{i}$ is the accumulated value of $t$ payments of 1.

The two methods give the same balance, because the loan amount equals the present value of all the payments. The retrospective method does not need the payments after time $t$, or how many there are. It is the method to use when the later payments are not known, such as a final payment of unknown size. A later payment, such as a [[Balloon Payment|balloon payment]] at the end of the loan, does not change the balance before it is paid.

> [!example]- A $\$20{,}000$ loan is repaid by 6 level annual payments of $\$4{,}326.3077$ at $i = 8\%$. What is the outstanding balance just after the 3rd payment, by the retrospective method? {Example}
> - The loan accumulates to $20{,}000(1.08)^3 = 25{,}194.24$.
> - The 3 payments accumulate to $4{,}326.3077 \times s_{\overline{3}|0.08} = 4{,}326.3077 \times 3.2464 = 14{,}044.93$.
> - The outstanding balance is $25{,}194.24 - 14{,}044.93 = 11{,}149.31$, as by the prospective method.

The same formula gives the balance of any account with money in and out at one rate. A fund's balance is its first deposit accumulated, less the accumulated withdrawals. A credit balance is the amount first owed and later charges accumulated, less the accumulated payments.

## Loans with non-level payments

When the payments $K_s$ are not level, the outstanding balance is, prospectively and retrospectively,

> $$\text{OB}_t = \sum_{s > t} K_s\,v^{\,s-t}$$

> $$\text{OB}_t = L(1+i)^t - \sum_{s \le t} K_s\,(1+i)^{t-s}$$

- The first sum runs over the payments after time $t$, and the second over the payments up to and including time $t$.

> [!example]- How much is owed just after the 3rd payment? {Example}
> A loan is repaid by 10 annual payments at $i = 6\%$: $\$1{,}000$ at the end of each of the first 5 years and $\$2{,}000$ at the end of each of the last 5 years.
>
> > [!answer]-
> > - After the 3rd payment, 2 payments of $1{,}000$ and then 5 of $2{,}000$ remain.
> > - Prospectively, $\text{OB}_3 = 1{,}000\,a_{\overline{2}|} + 2{,}000\,v^2 a_{\overline{5}|}$.
> > - That is $1{,}833.39 + 7{,}497.98 = 9{,}331.37$.
> > - The loan amount is $1{,}000\,a_{\overline{5}|} + 2{,}000\,v^5 a_{\overline{5}|} = 10{,}507.81$.
> > - Retrospectively, $\text{OB}_3 = 10{,}507.81(1.06)^3 - 1{,}000\,s_{\overline{3}|}$.
> > - That is $12{,}514.97 - 3{,}183.60 = 9{,}331.37$, as before.

> [!trap] Valuing the balance at time 0
> The balance is not $L - K\,a_{\overline{t}|i}$, which takes the present value of the payments made from the loan at time 0. For the $\$20{,}000$ loan above, $20{,}000 - 4{,}326.3077 \times a_{\overline{3}|0.08} = 8{,}850.69$ is the time-0 value of what is still owed. Accumulated to time 3 it is $8{,}850.69 \times (1.08)^3 = 11{,}149.31$.
