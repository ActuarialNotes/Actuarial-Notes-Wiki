---
verification:
  status: verified
  confidence: medium
  last_checked: 2027-01-02
  last_checked_by: agent:validate-v1
  content_hash: sha256:d2b6b0a3421282880b1927bce8ff2a856c40cce6706bad8401074af1f5ac7b83
  sources:
    - "Finan, A Basic Course in the Theory of Interest and Derivatives Markets, p.176-177, sha256:41664968f8b6dcf60e4af92ed71bad63eda94dded40bc63e619fd3c2755efa93 — https://web.archive.org/web/20110515191344/http://faculty.atu.edu/mfinan/actuarieshall/mainf.pdf"
    - "SOA Exam FM Sample Solutions (rev. Aug 2026), Q 4, solutions PDF p.4, sha256:ae4ec6082b43944a0c44cefaf02cdc24cf2e011dcd57366ea5f9cb32d3323f69 — https://www.soa.org/globalassets/assets/files/edu/2018/2018-10-exam-fm-sample-solutions.pdf"
    - "SOA Financial Mathematics Exam syllabus, December 2026, p.3, sha256:b4189b65d60ab3c9250a8bf5ed48a28a8365c92ab7d673aba25d50ee339edb39 — https://www.soa.org/globalassets/assets/files/edu/2026/fall/syllabi/2026-12-exam-fm-syllabus.pdf"
    - "Finan, A Basic Course in the Theory of Interest and Derivatives Markets, p.144-147, 157-161, 168, 176-178, 184, 192, 210-213, 218-220, 228-232, 237-239, 268, sha256:41664968f8b6dcf60e4af92ed71bad63eda94dded40bc63e619fd3c2755efa93 — https://web.archive.org/web/20110515191344/http://faculty.atu.edu/mfinan/actuarieshall/mainf.pdf"
    - "SOA, Notation and terminology used for Exam FM, p.1-2, sha256:f6cfa778c3c08d8118ff41f1cda86eda553cf5542b73ade914082fa55a292a0c — https://www.soa.org/globalassets/assets/Files/Edu/2019/exam-fm-notation-terminology2.pdf"
    - "Alghamdi, ACTU 371 (King Saud University), Chapter 2: Annuities, Perpetuity, annuity-immediate: 1/(i − g) for i > g; infinite if g ≥ i (PDF p.99), read 2027-01-02, sha256:8f8f11da08f1858aae9b2c613448d9def5a89335f820f838a18b6413e5a02fa4 — https://faculty.ksu.edu.sa/sites/default/files/__ACTU371_CH2MN_5.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Perpetuity.md
---

![[Media/Figures/Perpetuity.svg|340]]

A **Perpetuity** is an annuity whose payments continue forever. A perpetuity-immediate makes its first payment one period after the valuation date, and a perpetuity-due makes it on the valuation date. The present value of a perpetuity-immediate of 1 per period, at an [[Effective Rate|effective rate]] $i$ per period, is

> $$a_{\overline{\infty}|} = v + v^2 + v^3 + \cdots$$

> $$a_{\overline{\infty}|} = \frac{1}{i}$$

- $v = \frac{1}{1+i}$ is the [[Discount Factor|discount factor]], and the sum is $\frac{v}{1-v} = \frac{1}{i}$.

It is the limit of the [[Annuity Immediate|annuity-immediate]] $a_{\overline{n}|} = \frac{1 - v^n}{i}$ as $n \to \infty$, because $v^n \to 0$. A perpetuity has no accumulated value, since its payments never end.

A perpetuity whose first payment is later is valued one period before that payment, then discounted. One whose payments all come a fraction $f$ of a period earlier is worth $(1+i)^f$ times as much. Just after a payment, the payments still to come form a new perpetuity-immediate. A price or a fund buys a perpetuity-immediate whose payment is $i$ times the price, as for a [[Level Perpetuity#Finding the payment from a price|level perpetuity]].

> [!example]- At $i = 4\%$, what is $\$100$ at the end of each year forever worth today? {Example}
> - The payments form a perpetuity-immediate, valued one period before the first payment.
> - The present value is $\frac{100}{0.04} = 2{,}500$.

## Perpetuity-due

Each payment of a perpetuity-due is made one period earlier than under the perpetuity-immediate. Its present value at the first payment is

> $$\ddot{a}_{\overline{\infty}|} = \frac{1}{d}$$

> $$\ddot{a}_{\overline{\infty}|} = 1 + \frac{1}{i}$$

- $d = \frac{i}{1+i}$ is the [[Effective Discount Rate|effective rate of discount]], so $\frac{1}{d} = \frac{1+i}{i} = (1+i)\,a_{\overline{\infty}|}$.

The second box is the first payment, made at once, plus a perpetuity-immediate. A perpetuity-due paying 1 every $k$ periods is valued the same way, as 1 plus a [[Level Perpetuity#Payments less often than each period|perpetuity-immediate paying every $k$ periods]], $\frac{1}{(1+i)^k - 1}$.

> [!example]- At $i = 6\%$, what is $\$500$ a year forever worth, with the first payment today? {Example}
> - The payments form a perpetuity-due, valued at the first payment.
> - The rate of discount is $d = \frac{0.06}{1.06}$.
> - The present value is $\frac{500}{d} = \frac{500 \times 1.06}{0.06} = 8{,}833.33$.

## An annuity as the difference of two perpetuities

An annuity-immediate of $n$ payments is a perpetuity-immediate less the same perpetuity deferred $n$ periods. So the present value of an annuity-immediate of $n$ payments of 1 is

> $$a_{\overline{n}|} = \frac{1}{i} - \frac{v^n}{i}$$

- $\frac{v^n}{i}$ is the present value of the payments from time $n + 1$ on.

The first $n$ payments of a perpetuity make up the share $1 - v^n$ of its present value.

> [!example]- At $i = 5\%$, what share of a level perpetuity-immediate's present value comes from its first 10 payments? {Example}
> - The share is $\frac{a_{\overline{10}|}}{1/i} = 1 - v^{10}$.
> - $v^{10} = (1.05)^{-10} = 0.613913$.
> - The share is $1 - 0.613913 = 0.386087$, or $38.6\%$.

## Non-level perpetuities

A perpetuity whose payments change is the limit of its annuity, valued the same way. A perpetuity-immediate paying $1, 2, 3, \ldots$ is an [[Arithmetic Increasing Annuity|increasing]] perpetuity, with present value

> $$(Ia)_{\overline{\infty}|} = \frac{1}{i\,d}$$

- It equals $\frac{1}{i} + \frac{1}{i^2}$.

A perpetuity-immediate whose first payment is 1 and whose payments grow at the rate $g$ each period is a [[Geometric Increasing Perpetuity|geometric]] perpetuity, with present value

> $$\text{PV} = \frac{1}{i - g} \quad \text{for } g < i$$

- When $g \ge i$ the present value is infinite.

> [!example]- At $i = 8\%$, a stock pays a dividend of $\$5$ in one year, growing by $3\%$ a year forever. What is it worth? {Example}
> - The dividends form a geometric perpetuity-immediate with first payment 5 and $g = 0.03$.
> - The present value is $\frac{5}{0.08 - 0.03} = 100$.

> [!trap] A first payment today makes it a perpetuity-due
> A perpetuity whose first payment is on the valuation date is a perpetuity-due, worth $\frac{1}{d}$ per unit. At $i = 4\%$, $\$100$ a year starting today is worth $\frac{100}{d} = 2{,}600$. Valuing it at $\frac{100}{i} = 2{,}500$ leaves out the payment made today.
