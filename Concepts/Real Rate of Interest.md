---
verification:
  status: verified
  confidence: medium
  last_checked: 2027-01-02
  last_checked_by: agent:validate-v1
  content_hash: sha256:0db559c040aca88fb96449f16c4437ccb15793344ed13979e8eb3b2ce094d98c
  sources:
    - "SOA Exam FM Sample Questions (rev. Aug 2026), Q 402, questions PDF p.170, sha256:d20b5cf2b78cb4cddb3dc556e0df62c40b7d510b7941b546809cc58c4b71a069 — https://www.soa.org/globalassets/assets/files/edu/2018/2018-10-exam-fm-sample-questions.pdf"
    - "SOA Exam FM Sample Solutions (rev. Aug 2026), Q 402, solutions PDF p.106, sha256:ae4ec6082b43944a0c44cefaf02cdc24cf2e011dcd57366ea5f9cb32d3323f69 — https://www.soa.org/globalassets/assets/files/edu/2018/2018-10-exam-fm-sample-solutions.pdf"
    - "SOA Exam FM Sample Questions (rev. Aug 2026), Q 406, questions PDF p.172, sha256:d20b5cf2b78cb4cddb3dc556e0df62c40b7d510b7941b546809cc58c4b71a069 — https://www.soa.org/globalassets/assets/files/edu/2018/2018-10-exam-fm-sample-questions.pdf"
    - "SOA Exam FM Sample Solutions (rev. Aug 2026), Q 406, solutions PDF p.107, sha256:ae4ec6082b43944a0c44cefaf02cdc24cf2e011dcd57366ea5f9cb32d3323f69 — https://www.soa.org/globalassets/assets/files/edu/2018/2018-10-exam-fm-sample-solutions.pdf"
    - "SOA Financial Mathematics Exam syllabus, December 2026, Topic 1 Time Value of Money, learning outcomes a)-c), PDF p.2, sha256:b4189b65d60ab3c9250a8bf5ed48a28a8365c92ab7d673aba25d50ee339edb39 — https://www.soa.org/globalassets/assets/files/edu/2026/fall/syllabi/2026-12-exam-fm-syllabus.pdf"
    - "Finan, A Basic Course in the Theory of Interest and Derivatives Markets (Arkansas Tech, 2011), §52, PDF p.454-455, sha256:41664968f8b6dcf60e4af92ed71bad63eda94dded40bc63e619fd3c2755efa93 — https://web.archive.org/web/20110515191344/http://faculty.atu.edu/mfinan/actuarieshall/mainf.pdf"
    - "Finan, A Basic Course in the Theory of Interest and Derivatives Markets, p.454, sha256:41664968f8b6dcf60e4af92ed71bad63eda94dded40bc63e619fd3c2755efa93 — https://web.archive.org/web/20110515191344/http://faculty.atu.edu/mfinan/actuarieshall/mainf.pdf"
    - "Finan, A Basic Course in the Theory of Interest and Derivatives Markets, p.455, sha256:41664968f8b6dcf60e4af92ed71bad63eda94dded40bc63e619fd3c2755efa93 — https://web.archive.org/web/20110515191344/http://faculty.atu.edu/mfinan/actuarieshall/mainf.pdf"
    - "Hendel, The FM Lecture Notes (Towson University, 2017), §§6.2-6.4 modified interest rate for payments that grow with inflation, first payment at t = 1 (PDF pp.39-40), read 2027-01-02, sha256:3d6cde5dc45a1a4d0d378b1c0703ff38c5ed518dbc7c3e287afc7a069e1d9051 — https://tigerweb.towson.edu/rhendel/TheFMLectureNotesofDrHendel.pdf"
    - "Wikipedia, Real interest rate: 1 + i = (1 + r)(1 + π), read 2027-01-02, sha256:36b36c1927d3550280e3d78a99ce58b97755713a7fd0bfa57d0ed5128cea52fe — https://en.wikipedia.org/wiki/Real_interest_rate"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Real Rate of Interest.md
---

![[Media/Figures/Real_Rate_of_Interest.svg|340]]

The **Real Rate of Interest** $i'$ is the rate of interest after the effect of inflation is removed. It measures growth in purchasing power, where the rate charged in the market, $i$, measures growth in dollars. Inflation is a sustained rise in the general level of prices, and its annual rate is written $r$. The real rate satisfies

> $$1 + i' = \frac{1+i}{1+r}$$

- $i$ is the annual effective rate before inflation is removed.
- $r$ is the annual rate of inflation.

Equivalently, $1 + i = (1 + i')(1 + r)$, so $i = i' + r + i'r$ and $i' = \frac{i - r}{1 + r}$. When inflation is positive the real rate is below $i$, and when inflation exceeds $i$ the real rate is negative.

> [!example]- A deposit earns 8% a year, and inflation is 3% a year. What is the real rate of interest? {Example}
> - $1 + i' = 1.08 / 1.03 = 1.048544$.
> - The real rate is $i' = 4.854\%$.

## Fisher approximation

For small rates the real rate is close to the rate charged less the rate of inflation:

> $$i' \approx i - r$$

At $i = 8\%$ and $r = 3\%$ the approximation gives $5\%$, against the exact $4.854\%$.

## Discounting payments that rise with inflation

Payments that rise with inflation are discounted at the real rate when the payments are stated in today's dollars. Payments $R(1+r)^t$ at the end of each year $t$ for $n$ years, discounted at $i$, have [[Present Value|present value]]

> $$
> \begin{aligned}
> & \text{PV} = R\,a_{\overline{n}|i'} \\
> & \text{for a first payment of } R(1+r)
> \end{aligned}
> $$

- $a_{\overline{n}|i'}$ is the present value of an [[Annuity Immediate|annuity-immediate]] of 1 for $n$ years at the real rate $i'$.

If the first payment is $R$ itself, one year from now, the present value is this divided by $1 + r$.

Payments not affected by inflation, and payments whose amounts already include the inflation, are discounted at $i$.

> [!example]- What is the present value of these payments? {Example}
> A payment of $\$100$ in today's dollars rises with 3% inflation and is paid at the end of each of 3 years. The rate of interest is 8%.
>
> > [!answer]-
> > - The real rate is $i' = 1.08/1.03 - 1 = 4.8544\%$.
> > - The present value is $100\,a_{\overline{3}|i'} = 100 \times 2.730696 = 273.07$.
> > - Discounting the payments $103$, $106.09$ and $109.27$ at 8% gives the same $273.07$.
