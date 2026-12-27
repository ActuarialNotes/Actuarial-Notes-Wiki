---
verification:
  status: verified
  confidence: medium
  last_checked: 2026-12-11
  last_checked_by: agent:validate-v1
  content_hash: sha256:0c4df0ccc0a82f49aa26a900b4731d9315fa676c184e9112f9e8886bf3fcb14c
  sources:
    - "SOA Financial Mathematics Exam syllabus, December 2026, p.5, sha256:b4189b65d60ab3c9250a8bf5ed48a28a8365c92ab7d673aba25d50ee339edb39 — https://www.soa.org/globalassets/assets/files/edu/2026/fall/syllabi/2026-12-exam-fm-syllabus.pdf"
    - "SOA Financial Mathematics Exam syllabus, December 2026, p.6, sha256:b4189b65d60ab3c9250a8bf5ed48a28a8365c92ab7d673aba25d50ee339edb39 — https://www.soa.org/globalassets/assets/files/edu/2026/fall/syllabi/2026-12-exam-fm-syllabus.pdf"
    - "SOA Exam FM Sample Questions (rev. Aug 2026), introduction, questions PDF p.1, sha256:d20b5cf2b78cb4cddb3dc556e0df62c40b7d510b7941b546809cc58c4b71a069 — https://www.soa.org/globalassets/assets/files/edu/2018/2018-10-exam-fm-sample-questions.pdf"
    - "Finan, A Basic Course in the Theory of Interest and Derivatives Markets, pp.279, 285-287, sha256:41664968f8b6dcf60e4af92ed71bad63eda94dded40bc63e619fd3c2755efa93 — https://web.archive.org/web/20110515191344/http://faculty.atu.edu/mfinan/actuarieshall/mainf.pdf"
    - "Finan, A Basic Course in the Theory of Interest and Derivatives Markets, pp.302-303, 311-312, sha256:41664968f8b6dcf60e4af92ed71bad63eda94dded40bc63e619fd3c2755efa93 — https://web.archive.org/web/20110515191344/http://faculty.atu.edu/mfinan/actuarieshall/mainf.pdf"
    - "Finan, A Basic Course in the Theory of Interest and Derivatives Markets, pp.278-279, 285-287, 302-303, 311-312, sha256:41664968f8b6dcf60e4af92ed71bad63eda94dded40bc63e619fd3c2755efa93 — https://web.archive.org/web/20110515191344/http://faculty.atu.edu/mfinan/actuarieshall/mainf.pdf"
    - "SOA, Exam FM syllabus, December 2026, pp.1-6 (full-text search: no 'weighted' or 'dollar'), sha256:b4189b65d60ab3c9250a8bf5ed48a28a8365c92ab7d673aba25d50ee339edb39 — https://www.soa.org/globalassets/assets/files/edu/2026/fall/syllabi/2026-12-exam-fm-syllabus.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Rate of Return.md
---

The **Rate of Return** of an investment is the [[Interest Rate|interest rate]] at which the [[Present Value|present value]] of the amounts the investor receives equals the present value of the amounts the investor pays in. It is also called the [[Yield Rate|yield rate]] or the [[Internal Rate of Return|internal rate of return]].

Writing $C_t$ for the net [[Cash Flow|cash flow]] at time $t$, the rate of return is an effective rate $i$ per period at which

> $$\sum_t C_t\,v^t = 0$$

- $C_t$ is the amount received at time $t$ minus the amount paid in at time $t$.
- $v = \frac{1}{1+i}$.

The left side is the [[Net Present Value|net present value]] at rate $i$, so the rate of return is the rate at which the net present value is zero. The rate is the same from the lender's side and the borrower's, since reversing every sign leaves the equation unchanged. The cash flows of several investors are combined by adding the cash flows at each date into one net cash flow.

> [!example]- An insurer pays $\$10{,}000$ today for a note that returns $\$6{,}000$ in one year and $\$5{,}500$ in two years. What is its rate of return? {Example}
> - The equation is $-10{,}000 + 6{,}000v + 5{,}500v^2 = 0$, a quadratic in $v$.
> - The discriminant is $6{,}000^2 + 4(5{,}500)(10{,}000) = 16{,}000^2$.
> - The positive root is $v = \frac{-6{,}000 + 16{,}000}{11{,}000} = 0.909091$.
> - The rate of return is $i = 1/0.909091 - 1 = 10\%$.

## Rate of return of a single investment

When an amount $P$ is invested once and returns one amount $\text{AV}$ after $n$ periods, the rate of return is

> $$i = \left(\frac{\text{AV}}{P}\right)^{1/n} - 1$$

When the investor reinvests what it receives during the term, $\text{AV}$ is the accumulated value of those receipts at the reinvestment rate at time $n$.

> [!example]- An investment of $\$1{,}000$ is worth $\$1{,}500$ after 5 years. What is its annual effective rate of return? {Example}
> - The growth factor is $1{,}500 / 1{,}000 = 1.5$.
> - The rate of return is $1.5^{1/5} - 1 = 8.45\%$.

## When the rate of return is unique

The equation is a polynomial in $v$, so it can have more than one root. When the net cash flows change sign only once, with all outlays before all receipts, there is exactly one rate of return. This follows from Descartes' rule of signs. With more than one change of sign, there can be more than one rate or none.

> [!example]- An investor pays $\$100$ now, receives $\$230$ in one year and pays $\$132$ in two years. What is the rate of return? {Example}
> - The equation is $-100 + 230v - 132v^2 = 0$.
> - The cash flows change sign twice, so there may be two roots.
> - The roots are $v = 0.909091$ and $v = 0.833333$.
> - Both $i = 10\%$ and $i = 20\%$ are rates of return.

## Dollar-weighted and time-weighted rates of return

A fund that receives deposits and pays withdrawals during a year has two measures of its return over the year. The December 2026 Exam FM syllabus does not name them. The ACIA Capstone exam does.

For a fund worth $A$ at the start of the year and $B$ at the end, with net deposits $C_t$ at times $t$ during the year, the **dollar-weighted rate of return** $i_{\text{DW}}$ solves

> $$A(1+i) + \sum_t C_t\,(1+i)^{1-t} = B$$

Replacing $(1+i)^{1-t}$ by $1 + (1-t)i$ gives the approximation

> $$i_{\text{DW}} \approx \frac{I}{A + \sum_t C_t\,(1-t)}$$

- $t$ is measured in years from the start of the year.
- $I = B - A - \sum_t C_t$ is the interest earned during the year.

The **time-weighted rate of return** $i_{\text{TW}}$ splits the year at each deposit or withdrawal and multiplies the growth factors of the pieces. It is given by

> $$1 + i_{\text{TW}} = \prod_{k=1}^{m} \frac{B_k}{B_{k-1} + C_{k-1}}$$

- $B_k$ is the fund's value just before the $k$th deposit or withdrawal, $C_k$, with $B_0 = A$, $C_0 = 0$ and $B_m = B$.

The time-weighted rate does not depend on the size or timing of the deposits and withdrawals, so it measures the fund manager. The dollar-weighted rate reflects the investor's own timing. With no deposits or withdrawals during the year, the two are equal.

> [!example]- What are the fund's dollar-weighted and time-weighted rates of return for the year? {Example}
> A fund is worth $\$100{,}000$ on January 1. On July 1 it is worth $\$120{,}000$, and $\$50{,}000$ is deposited. On December 31 it is worth $\$160{,}000$.
>
> > [!answer]-
> > - The interest earned is $I = 160{,}000 - 100{,}000 - 50{,}000 = 10{,}000$.
> > - The deposit is at $t = 0.5$, so the denominator is $100{,}000 + 50{,}000(0.5) = 125{,}000$.
> > - The approximation gives $i_{\text{DW}} \approx 10{,}000 / 125{,}000 = 8.00\%$.
> > - The exact equation, with $A = 100{,}000$, $C_{0.5} = 50{,}000$ and $B = 160{,}000$, gives $i_{\text{DW}} = 8.03\%$.
> > - The fund grows by $\frac{120{,}000}{100{,}000} = 1.2$ in the first half and by $\frac{160{,}000}{170{,}000} = 0.941176$ in the second.
> > - So $1 + i_{\text{TW}} = 1.2 \times 0.941176 = 1.129412$, and $i_{\text{TW}} = 12.94\%$.
