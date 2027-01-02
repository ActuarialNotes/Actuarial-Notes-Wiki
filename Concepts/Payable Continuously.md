---
verification:
  status: verified
  confidence: medium
  last_checked: 2027-01-02
  last_checked_by: agent:validate-v1
  content_hash: sha256:1cc841fa635187dc0f6eef42be83fa2182789748c1fd6d8a7ffedf19aae886fd
  sources:
    - "Finan, A Basic Course in the Theory of Interest and Derivatives Markets (Arkansas Tech, 2011), §25 Continuous Annuities, PDF p.228-230, sha256:41664968f8b6dcf60e4af92ed71bad63eda94dded40bc63e619fd3c2755efa93 — https://web.archive.org/web/20110515191344/http://faculty.atu.edu/mfinan/actuarieshall/mainf.pdf"
    - "SOA Exam FM Sample Solutions (rev. Aug 2026), Q 115, solutions PDF p.33, sha256:ae4ec6082b43944a0c44cefaf02cdc24cf2e011dcd57366ea5f9cb32d3323f69 — https://www.soa.org/globalassets/assets/files/edu/2018/2018-10-exam-fm-sample-solutions.pdf"
    - "SOA Financial Mathematics Exam syllabus, December 2026, Topic 2 Annuities/cash flows with non-contingent payments (20-30%), learning outcomes a)-b), PDF p.3, sha256:b4189b65d60ab3c9250a8bf5ed48a28a8365c92ab7d673aba25d50ee339edb39 — https://www.soa.org/globalassets/assets/files/edu/2026/fall/syllabi/2026-12-exam-fm-syllabus.pdf"
    - "Finan, A Basic Course in the Theory of Interest and Derivatives Markets, p.144-147, 157-161, 168, 176-178, 184, 192, 210-213, 218-220, 228-232, 237-239, 268, sha256:41664968f8b6dcf60e4af92ed71bad63eda94dded40bc63e619fd3c2755efa93 — https://web.archive.org/web/20110515191344/http://faculty.atu.edu/mfinan/actuarieshall/mainf.pdf"
    - "SOA, Notation and terminology used for Exam FM, p.1-2, sha256:f6cfa778c3c08d8118ff41f1cda86eda553cf5542b73ade914082fa55a292a0c — https://www.soa.org/globalassets/assets/Files/Edu/2019/exam-fm-notation-terminology2.pdf"
    - "Alghamdi, ACTU 371 (King Saud University), Chapter 2: Annuities, ā_n = (i/δ)a_n (PDF p.39); ä_n = (i/d)a_n (PDF p.17), read 2027-01-02, sha256:8f8f11da08f1858aae9b2c613448d9def5a89335f820f838a18b6413e5a02fa4 — https://faculty.ksu.edu.sa/sites/default/files/__ACTU371_CH2MN_5.pdf"
    - "Wikipedia, Actuarial notation, i > i^(2) > i^(3) > ⋯ > δ > ⋯ > d^(3) > d^(2) > d, read 2027-01-02, sha256:200b6d2015455b3abfe793578de554cc779beae5ccf775f9dbdd1006b081232d — https://en.wikipedia.org/wiki/Actuarial_notation"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Payable Continuously.md
---

![[Media/Figures/Payable_Continuously.svg|340]]

An annuity is **Payable Continuously** when its payments flow without a break, at a stated rate per year, instead of on separate dates. A rate of 1 per year means a total of 1 is paid over each year. For a [[Continuous Annuity|continuous annuity]] of 1 per year for $n$ years, at an effective annual rate $i$, the present value is

> $$\bar{a}_{\overline{n}|} = \frac{1 - v^n}{\delta}$$

> $$\bar{a}_{\overline{n}|} = \frac{i}{\delta}\,a_{\overline{n}|}$$

- $\delta = \ln(1+i)$ is the [[Force of Interest|force of interest]].
- $a_{\overline{n}|} = \frac{1 - v^n}{i}$ is the [[Annuity Immediate|annuity-immediate]] of 1 per year, with $v = \frac{1}{1+i}$.

The first box is $\int_0^n e^{-\delta t}\,dt$, because the integral of $e^{ct}$ is $\frac{e^{ct}}{c}$ and $v^n = e^{-\delta n}$. It is the limit of an annuity [[Payable m-thly|payable $m$-thly]] as $m \to \infty$, because $i^{(m)}$ and $d^{(m)}$ both tend to $\delta$.

> [!idea] The idea
> For the same total each year, money paid earlier is worth more, so the annuity's value rises as its payments move earlier.

For $i > 0$ and $m > 1$, in order of value,

> $$
> \begin{aligned}
> & a_{\overline{n}|} < a^{(m)}_{\overline{n}|} < \bar{a}_{\overline{n}|} < \ddot{a}^{(m)}_{\overline{n}|} < \ddot{a}_{\overline{n}|} \\
> & \text{for } i > 0 \text{ and } m > 1
> \end{aligned}
> $$

> [!example]- At $i = 5\%$, what is $\$1{,}000$ a year for 10 years worth under each of these ways of paying? {Example}
> The payments are made yearly at the end of each year, monthly at the end of each month, continuously, monthly at the start of each month, or yearly at the start of each year.
>
> > [!answer]-
> > - Each value is $1{,}000\,a_{\overline{10}|}$ times $\frac{i}{\text{rate}}$, where the rate is $i$, $i^{(12)}$, $\delta$, $d^{(12)}$ or $d$.
> > - Here $a_{\overline{10}|} = 7.721735$, $i^{(12)} = 0.048889$, $\delta = 0.048790$, $d^{(12)} = 0.048691$ and $d = 0.047619$.
> >
> > | Paid | Rate | Present value |
> > | :--- | ---: | ---: |
> > | yearly, at the end | $i = 0.050000$ | 7,721.73 |
> > | monthly, at the end | $i^{(12)} = 0.048889$ | 7,897.13 |
> > | continuously | $\delta = 0.048790$ | 7,913.21 |
> > | monthly, at the start | $d^{(12)} = 0.048691$ | 7,929.31 |
> > | yearly, at the start | $d = 0.047619$ | 8,107.82 |
> >
> > - The continuous annuity is worth $7{,}913.21$, between the monthly annuity-immediate and the monthly annuity-due.

## Life annuities payable continuously

On Exam FAM a [[Life Annuity|life annuity]] can be payable continuously too. It pays at its rate until $(x)$ dies, at time $T_x$. Its present value is $\bar{a}_{\overline{T_x}|} = \frac{1 - v^{T_x}}{\delta}$, a linear function of $v^{T_x}$, the present value of a [[Whole Life Insurance|whole life insurance]] of 1 paid at the moment of death. Its actuarial present value is written $\bar{a}_x$.
