---
verification:
  status: verified
  confidence: medium
  last_checked: 2026-12-11
  last_checked_by: agent:validate-v1
  content_hash: sha256:7ee1d7a0caef6b2e2431142e07c204b40fdf7c4ee83ee5638a1a90e10da6d3d1
  sources:
    - "SOA Exam FM Sample Solutions (rev. Aug 2026), Q 161, solutions PDF p.42, sha256:ae4ec6082b43944a0c44cefaf02cdc24cf2e011dcd57366ea5f9cb32d3323f69 — https://www.soa.org/globalassets/assets/files/edu/2018/2018-10-exam-fm-sample-solutions.pdf"
    - "Finan, A Basic Course in the Theory of Interest and Derivatives Markets (Arkansas Tech, 2011), §37 Finding the Loan Balance Using Prospective and Retrospective Methods, PDF p.335, sha256:41664968f8b6dcf60e4af92ed71bad63eda94dded40bc63e619fd3c2755efa93 — https://web.archive.org/web/20110515191344/http://faculty.atu.edu/mfinan/actuarieshall/mainf.pdf"
    - "Finan, A Basic Course in the Theory of Interest and Derivatives Markets (Arkansas Tech, 2011), §38 Amortization Schedules, PDF p.342, sha256:41664968f8b6dcf60e4af92ed71bad63eda94dded40bc63e619fd3c2755efa93 — https://web.archive.org/web/20110515191344/http://faculty.atu.edu/mfinan/actuarieshall/mainf.pdf"
    - "Finan, A Basic Course in the Theory of Interest and Derivatives Markets (Arkansas Tech, 2011), §16 Annuity in Advance: Annuity Due, PDF p.157-160, sha256:41664968f8b6dcf60e4af92ed71bad63eda94dded40bc63e619fd3c2755efa93 — https://web.archive.org/web/20110515191344/http://faculty.atu.edu/mfinan/actuarieshall/mainf.pdf"
    - "Finan, A Basic Course in the Theory of Interest and Derivatives Markets (Arkansas Tech, 2011), §15 Present and Accumulated Values of an Annuity-Immediate, PDF p.144-145, sha256:41664968f8b6dcf60e4af92ed71bad63eda94dded40bc63e619fd3c2755efa93 — https://web.archive.org/web/20110515191344/http://faculty.atu.edu/mfinan/actuarieshall/mainf.pdf"
    - "SOA Financial Mathematics Exam syllabus, December 2026, Topic 3 Loans (15-25%), learning outcomes a)-b), PDF p.3, sha256:b4189b65d60ab3c9250a8bf5ed48a28a8365c92ab7d673aba25d50ee339edb39 — https://www.soa.org/globalassets/assets/files/edu/2026/fall/syllabi/2026-12-exam-fm-syllabus.pdf"
    - "SOA Financial Mathematics Exam syllabus, December 2026, Topic 2 Annuities/cash flows with non-contingent payments (20-30%), learning outcomes a)-b), PDF p.3, sha256:b4189b65d60ab3c9250a8bf5ed48a28a8365c92ab7d673aba25d50ee339edb39 — https://www.soa.org/globalassets/assets/files/edu/2026/fall/syllabi/2026-12-exam-fm-syllabus.pdf"
    - "Finan, A Basic Course in the Theory of Interest and Derivatives Markets, Basics of Annuity Theory, §15-16, PDF p.143-145, 157, sha256:41664968f8b6dcf60e4af92ed71bad63eda94dded40bc63e619fd3c2755efa93 — https://web.archive.org/web/20110515191344/http://faculty.atu.edu/mfinan/actuarieshall/mainf.pdf"
    - "Finan, A Basic Course in the Theory of Interest and Derivatives Markets, §38 Amortization Schedules, PDF p.342, sha256:41664968f8b6dcf60e4af92ed71bad63eda94dded40bc63e619fd3c2755efa93 — https://web.archive.org/web/20110515191344/http://faculty.atu.edu/mfinan/actuarieshall/mainf.pdf"
    - "SOA, Notation and terminology used for Exam FM, p.1-2, sha256:f6cfa778c3c08d8118ff41f1cda86eda553cf5542b73ade914082fa55a292a0c — https://www.soa.org/globalassets/assets/Files/Edu/2019/exam-fm-notation-terminology2.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Payment Amount.md
---

The **Payment Amount** is the level amount paid each period under an [[Annuities|annuity]] or an amortized [[Loans|loan]]. A loan amount equals the [[Present Value|present value]] of its level payments at the loan interest rate, so for a loan $L$ repaid by $n$ payments at the end of each period, at an effective rate $i$ per [[Payment Period|payment period]], the payment amount $P$ is

> $$P = \frac{L}{a_{\overline{n}|i}}$$

- $a_{\overline{n}|i} = \frac{1 - v^n}{i}$ is the present value of an [[Annuity Immediate|annuity-immediate]] of 1 for $n$ periods, with $v = \frac{1}{1+i}$.

The same [[Equation of Value|equation of value]], $L = P\,a_{\overline{n}|i}$, gives the rate when the payment is known. It is solved numerically, with a calculator. The level payment a fund can buy is found the same way, with the fund's balance in place of $L$.

> [!example]- A $\$30{,}000$ loan is repaid by monthly payments over 5 years at 6% convertible monthly. What is the payment? {Example}
> - The rate per month is $0.06/12 = 0.005$, and there are $n = 60$ payments.
> - $a_{\overline{60}|0.005} = 51.725561$.
> - The payment is $30{,}000/51.725561 = 579.98$.

## Payments at the start of each period

When the payments are made at the start of each period, the payment amount for a present value $\text{PV}$ is

> $$P = \frac{\text{PV}}{\ddot{a}_{\overline{n}|i}}$$

- $\ddot{a}_{\overline{n}|i} = (1+i)\,a_{\overline{n}|i}$ is the present value of an [[Annuity Due|annuity-due]] of 1 for $n$ periods.

> [!example]- At 4%, what level amount at the start of each year for 20 years does $\$500{,}000$ buy? {Example}
> - $\ddot{a}_{\overline{20}|0.04} = 1.04 \times 13.590326 = 14.133939$.
> - The payment is $500{,}000/14.133939 = 35{,}375.84$.

## Payments that accumulate to a target

When level payments at the end of each period must accumulate to an amount $\text{AV}$ at the last payment, the payment amount is

> $$P = \frac{\text{AV}}{s_{\overline{n}|i}}$$

- $s_{\overline{n}|i}$ is the accumulated value of an annuity-immediate of 1 for $n$ periods.

> [!example]- At 5%, what deposit at the end of each year for 10 years accumulates to $\$50{,}000$? {Example}
> - $s_{\overline{10}|0.05} = 12.577893$.
> - The deposit is $50{,}000/12.577893 = 3{,}975.23$.

## Interest and principal in each payment

Each payment of a level-payment loan is interest on the [[Outstanding Balance|outstanding balance]] plus repayment of [[Principal|principal]]. Just before the $k$th payment, $n - k + 1$ payments are left and $\text{OB}_{k-1} = P\,a_{\overline{n-k+1}|}$. The interest in the $k$th payment is

> $$I_k = i\,\text{OB}_{k-1} = P\left(1 - v^{\,n-k+1}\right)$$

and the principal repaid in it is

> $$\text{PR}_k = P\,v^{\,n-k+1}$$

The first payment's interest is $P(1 - v^n)$. The last payment repays $\text{PR}_n = Pv$, the whole remaining balance, and its interest is $P(1 - v)$. The [[Amortization Schedule|amortization schedule]] lays these out payment by payment.

> [!example]- For the $\$30{,}000$ loan above, how much of the 25th payment is interest and how much is principal? {Example}
> - With $k = 25$ and $n = 60$, there are $n - k + 1 = 36$ payments left including this one.
> - $\text{PR}_{25} = 579.98 \times 1.005^{-36} = 484.66$.
> - $I_{25} = 579.98 - 484.66 = 95.32$, which is also $0.005 \times \text{OB}_{24} = 0.005 \times 19{,}064.66$.

## Growth of the principal portions

The principal portions of successive level payments grow by the factor $(1+i)$ each period, so the principal repaid in payment $k+1$ is

> $$\text{PR}_{k+1} = (1+i)\,\text{PR}_k$$

- $i$ is the effective rate per payment period.

The difference between consecutive principal portions is $i\,\text{PR}_k$, the rate times the earlier one.

> [!example]- In a level-payment loan at 5% a year, the 3rd payment repays $\$500$ of principal. How much principal does the 8th payment repay? {Example}
> - The 8th payment is 5 payments after the 3rd.
> - $\text{PR}_8 = 500 \times 1.05^5 = 638.14$.

## A new payment amount after a change

When the term or rate of a loan changes after $k$ payments, the new payment is $\text{OB}_k / a_{\overline{n'}|}$, the outstanding balance divided by the annuity factor for the $n'$ new payments at the loan rate.

> [!example]- After 24 payments on the $\$30{,}000$ loan, the remaining balance is spread over 48 more months at the same rate. What is the new payment? {Example}
> - $\text{OB}_{24} = 19{,}064.66$ and $a_{\overline{48}|0.005} = 42.580318$.
> - The new payment is $19{,}064.66/42.580318 = 447.73$.

> [!trap] Counting the payments left
> The exponent in $\text{PR}_k = P\,v^{\,n-k+1}$ counts the $k$th payment itself among those left. For the 25th of 60 payments it is 36, not 35. Using 35 gives $579.98 \times 1.005^{-35} = 487.08$ instead of $484.66$.
