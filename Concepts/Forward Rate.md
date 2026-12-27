---
verification:
  status: verified
  confidence: medium
  last_checked: 2026-12-11
  last_checked_by: agent:validate-v1
  content_hash: sha256:14d0cca00a091eaaf738835de669bf480e575a183a91093bf92fd64a2094fe09
  sources:
    - "SOA, Notation and terminology used for Exam FM (rev. Dec 2025), PDF p.2, sha256:f6cfa778c3c08d8118ff41f1cda86eda553cf5542b73ade914082fa55a292a0c — https://www.soa.org/globalassets/assets/Files/Edu/2019/exam-fm-notation-terminology2.pdf"
    - "Finan, A Basic Course in the Theory of Interest and Derivatives Markets (Arkansas Tech, 2011), §53 The Term Structure of Interest Rates and Yield Curves, PDF p.460, sha256:41664968f8b6dcf60e4af92ed71bad63eda94dded40bc63e619fd3c2755efa93 — https://web.archive.org/web/20110515191344/http://faculty.atu.edu/mfinan/actuarieshall/mainf.pdf"
    - "Finan, A Basic Course in the Theory of Interest and Derivatives Markets (Arkansas Tech, 2011), §53 The Term Structure of Interest Rates and Yield Curves, PDF p.461, sha256:41664968f8b6dcf60e4af92ed71bad63eda94dded40bc63e619fd3c2755efa93 — https://web.archive.org/web/20110515191344/http://faculty.atu.edu/mfinan/actuarieshall/mainf.pdf"
    - "SOA Exam FM Sample Questions (rev. Aug 2026), Q 73, questions PDF p.32, sha256:d20b5cf2b78cb4cddb3dc556e0df62c40b7d510b7941b546809cc58c4b71a069 — https://www.soa.org/globalassets/assets/files/edu/2018/2018-10-exam-fm-sample-questions.pdf"
    - "SOA Exam FM Sample Solutions (rev. Aug 2026), Q 73, solutions PDF p.21, sha256:ae4ec6082b43944a0c44cefaf02cdc24cf2e011dcd57366ea5f9cb32d3323f69 — https://www.soa.org/globalassets/assets/files/edu/2018/2018-10-exam-fm-sample-solutions.pdf"
    - "SOA Exam FM Sample Questions (rev. Aug 2026), Q 99, questions PDF p.43, sha256:d20b5cf2b78cb4cddb3dc556e0df62c40b7d510b7941b546809cc58c4b71a069 — https://www.soa.org/globalassets/assets/files/edu/2018/2018-10-exam-fm-sample-questions.pdf"
    - "SOA Exam FM Sample Solutions (rev. Aug 2026), Q 99, solutions PDF p.28, sha256:ae4ec6082b43944a0c44cefaf02cdc24cf2e011dcd57366ea5f9cb32d3323f69 — https://www.soa.org/globalassets/assets/files/edu/2018/2018-10-exam-fm-sample-solutions.pdf"
    - "SOA Financial Mathematics Exam syllabus, December 2026, Topic 5 General Cash Flows, Portfolios, and Asset Liability Management (20-30%), learning outcomes a)-c), PDF p.5, sha256:b4189b65d60ab3c9250a8bf5ed48a28a8365c92ab7d673aba25d50ee339edb39 — https://www.soa.org/globalassets/assets/files/edu/2026/fall/syllabi/2026-12-exam-fm-syllabus.pdf"
    - "SOA, Notation and terminology used for Exam FM, p.2, sha256:f6cfa778c3c08d8118ff41f1cda86eda553cf5542b73ade914082fa55a292a0c — https://www.soa.org/globalassets/assets/Files/Edu/2019/exam-fm-notation-terminology2.pdf"
    - "Finan, A Basic Course in the Theory of Interest and Derivatives Markets, pp.460-461, sha256:41664968f8b6dcf60e4af92ed71bad63eda94dded40bc63e619fd3c2755efa93 — https://web.archive.org/web/20110515191344/http://faculty.atu.edu/mfinan/actuarieshall/mainf.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Forward Rate.md
---

![[Media/Figures/Forward_Rate.svg|340]]

A **Forward Rate** is an annual effective rate of interest, implied by today's [[Spot Rate|spot rates]], for an investment that starts at a future time and lasts for a set term. An $m$-year spot rate that comes into effect $t$ years in the future is called the "$m$-year forward rate, deferred $t$ years" or the "$m$-year forward rate, starting in $t$ years", written $f_{t,m}$. It is the rate that can be locked in today for that future period.

Investing for $t + m$ years at the $(t+m)$-year spot rate must accumulate to the same amount as investing for $t$ years at the $t$-year spot rate and then for $m$ years at the forward rate. So the accumulation factor is

> $$(1+s_{t+m})^{t+m} = (1+s_t)^t\,(1+f_{t,m})^m$$

Solving for the forward rate, it is

> $$f_{t,m} = \left[\frac{(1+s_{t+m})^{t+m}}{(1+s_t)^t}\right]^{1/m} - 1$$

> [!example]- With spot rates $s_2 = 4\%$ and $s_4 = 6\%$, what is the 2-year forward rate deferred 2 years? {Example}
> - The investment runs from time 2 to time 4, so $t = 2$ and $m = 2$.
> - The accumulation factor is
>
> > $$
> > \begin{aligned}
> > (1 + f_{2,2})^2 &= \frac{1.06^4}{1.04^2} \\
> > &= \frac{1.262477}{1.0816} \\
> > &= 1.167231
> > \end{aligned}
> > $$
>
> - $f_{2,2} = 1.167231^{1/2} - 1 = 8.04\%$.

## One-year forward rates

The one-year forward rate deferred $t$ years, from time $t$ to time $t+1$, is written $f_t$. It is

> $$f_t = \frac{(1+s_{t+1})^{t+1}}{(1+s_t)^t} - 1$$

- $f_0 = s_1$.

With $P(t)$ the price of a zero-coupon bond paying 1 at time $t$, this is $f_t = P(t)/P(t+1) - 1$. The rate for the $n$th year runs from time $n-1$ to time $n$, so it is $f_{n-1}$.

> [!example]- With spot rates $s_2 = 4\%$ and $s_3 = 5.5\%$, what is the one-year forward rate for the third year? {Example}
> - The third year runs from time 2 to time 3, so the rate is $f_2$.
> - The accumulation factor is
>
> > $$
> > \begin{aligned}
> > 1 + f_2 &= \frac{1.055^3}{1.04^2} \\
> > &= \frac{1.174241}{1.0816} \\
> > &= 1.085652
> > \end{aligned}
> > $$
>
> - $f_2 = 8.57\%$.

> [!trap] The $n$th year starts at time $n - 1$
> The forward rate for the fifth year is $f_4$, from time 4 to time 5. Using $f_5$ prices the sixth year.
