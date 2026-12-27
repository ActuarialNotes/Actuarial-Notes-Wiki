---
verification:
  status: verified
  confidence: medium
  last_checked: 2026-12-11
  last_checked_by: agent:validate-v1
  content_hash: sha256:042e5856b20eb98dafa5be18e0222be7c0d86a03bd0f01be4625159d77337adc
  sources:
    - "SOA, Notation and terminology used for Exam FM, p.1, sha256:f6cfa778c3c08d8118ff41f1cda86eda553cf5542b73ade914082fa55a292a0c — https://www.soa.org/globalassets/assets/Files/Edu/2019/exam-fm-notation-terminology2.pdf"
    - "Finan, A Basic Course in the Theory of Interest and Derivatives Markets, p.22, sha256:41664968f8b6dcf60e4af92ed71bad63eda94dded40bc63e619fd3c2755efa93 — https://web.archive.org/web/20110515191344/http://faculty.atu.edu/mfinan/actuarieshall/mainf.pdf"
    - "Finan, A Basic Course in the Theory of Interest and Derivatives Markets, p.50, sha256:41664968f8b6dcf60e4af92ed71bad63eda94dded40bc63e619fd3c2755efa93 — https://web.archive.org/web/20110515191344/http://faculty.atu.edu/mfinan/actuarieshall/mainf.pdf"
    - "SOA Exam FM Sample Questions (rev. Aug 2026), Q 410, questions PDF pp.173-174, sha256:d20b5cf2b78cb4cddb3dc556e0df62c40b7d510b7941b546809cc58c4b71a069 — https://www.soa.org/globalassets/assets/files/edu/2018/2018-10-exam-fm-sample-questions.pdf"
    - "SOA Exam FM Sample Solutions (rev. Aug 2026), Q 410, solutions PDF p.108, sha256:ae4ec6082b43944a0c44cefaf02cdc24cf2e011dcd57366ea5f9cb32d3323f69 — https://www.soa.org/globalassets/assets/files/edu/2018/2018-10-exam-fm-sample-solutions.pdf"
    - "Finan, A Basic Course in the Theory of Interest and Derivatives Markets, p.66, sha256:41664968f8b6dcf60e4af92ed71bad63eda94dded40bc63e619fd3c2755efa93 — https://web.archive.org/web/20110515191344/http://faculty.atu.edu/mfinan/actuarieshall/mainf.pdf"
    - "Finan, A Basic Course in the Theory of Interest and Derivatives Markets, p.454, sha256:41664968f8b6dcf60e4af92ed71bad63eda94dded40bc63e619fd3c2755efa93 — https://web.archive.org/web/20110515191344/http://faculty.atu.edu/mfinan/actuarieshall/mainf.pdf"
    - "CIA, Education Syllabus – ACIA Capstone Exam and Modules (2026), A2.8 Determinants of interest rates, p.12, sha256:e3e6880bcaff3cb33be3ce086fe055ced060d6f0770750d2132b5eb3bec95559 — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=608114&fid=627235"
  open_findings: 1
  open_critical: 0
  log: .verify/Concepts/Interest Rate.md
---

![[Media/Figures/Interest_Rate.svg|340]]

An **Interest Rate** is [[Interest|interest]] expressed as a share of the [[Principal|principal]] it is earned on, over a stated period. The rate of interest for a period is the interest earned during the period divided by the amount invested at its start:

> $$i = \frac{A(1) - A(0)}{A(0)}$$

- $A(t)$ is the amount at time $t$.

On the exam a rate is annual unless the question says otherwise. The annual [[Effective Rate|effective rate]] is the percentage by which a balance grows over a full year, however often interest is credited within the year. Interest paid on a principal $P$ at the end of each year at effective rate $i$ is $Pi$ a year. When interest is credited $m$ times a year at an effective rate $j$ for each $\frac{1}{m}$ of a year, the interest earned in a year is the balance at the start of the year times $(1+j)^m - 1$.

> [!example]- An account credits interest quarterly, and a balance of $\$2{,}000$ grows to $\$2{,}090$ in a year. What is the annual effective rate? {Example}
> - The interest earned in the year is $2{,}090 - 2{,}000 = 90$.
> - The annual effective rate is $90 / 2{,}000 = 4.5\%$, whatever the quarterly credits were.

## Measures of an interest rate

One rate of growth can be quoted in several ways, and each has its own page:

| Measure | Symbol |
| :--- | :--- |
| Effective rate of interest | $i$ |
| Effective rate of discount | $d$ |
| Nominal rate of interest payable $m$ times a year | $i^{(m)}$ |
| Nominal rate of discount payable $m$ times a year | $d^{(m)}$ |
| Force of interest | $\delta$, or $\delta_t$ when it varies |
| Real rate of interest | $i'$ |

The pages are [[Effective Rate]], [[Effective Discount Rate]], [[Nominal Interest Rate Convertible m-thly]], [[Nominal Discount Rate Convertible m-thly]], [[Force of Interest]] and [[Real Rate of Interest]]. Two measures are equivalent when they give the same accumulated value over the same time.

## Solving for an unknown rate

Under [[Compound Interest|compound interest]], an amount $P$ at time 0 accumulates to $P(1+i)^n$ after $n$ years. Given the amount and its accumulated value $Q$, the effective rate is

> $$i = \left(\frac{Q}{P}\right)^{1/n} - 1$$

The same rate gives the [[Present Value|present value]] of $Q$ due in $n$ years as $Q/(1+i)^n$. The annual yield of an investment is the constant annual effective rate that grows the amount invested to its total accumulated value. Two investments with different payments are compared by their total accumulated value at the end of the term per unit invested.

When two ways of investing must give the same result, their accumulated values are set equal and the equation is solved for the rate, taking the $n$th root of the accumulation factor. Given the discount factor for $n$ years, $v^n = (1+i)^{-n}$, the rate is $i = (v^n)^{-1/n} - 1$.

> [!example]- $\$5{,}000$ grows to $\$6{,}802.44$ in 5 years under compound interest. What is the annual effective rate? {Example}
> - The accumulation factor over 5 years is $6{,}802.44 / 5{,}000 = 1.360488$.
> - The annual effective rate is $1.360488^{1/5} - 1 = 6.35\%$.

A zero-coupon bond that pays 1 at time $n$ for a price $P$ gives the $n$-year [[Spot Rate|spot rate]] the same way: $s_n = P^{-1/n} - 1$.

> [!example]- A zero-coupon bond paying $\$1$ in 4 years costs $\$0.80$. What is the 4-year spot rate? {Example}
> - The price satisfies $0.80 = (1 + s_4)^{-4}$.
> - $s_4 = 0.80^{-1/4} - 1 = 5.74\%$.

## Components of an interest rate

The rate a lender charges reflects the risk that the borrower does not repay, and rates tend to move with the rate of inflation. The CIA's syllabus for the ACIA Capstone Exam lists the components of an interest rate as the [[Real Rate of Interest|real risk-free rate]], the inflation rate, the default risk premium, the liquidity premium and the maturity risk premium.
