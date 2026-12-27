---
verification:
  status: verified
  confidence: medium
  last_checked: 2026-12-11
  last_checked_by: agent:validate-v1
  content_hash: sha256:345cbf33cf4ad1a02b260f834fcbffec14c2867c53db34130b4ef775c8168b31
  sources:
    - "Finan, A Basic Course in the Theory of Interest and Derivatives Markets (Arkansas Tech, 2011), §55 Redington Immunization and Convexity, PDF p.479, sha256:41664968f8b6dcf60e4af92ed71bad63eda94dded40bc63e619fd3c2755efa93 — https://web.archive.org/web/20110515191344/http://faculty.atu.edu/mfinan/actuarieshall/mainf.pdf"
    - "Finan, A Basic Course in the Theory of Interest and Derivatives Markets (Arkansas Tech, 2011), §55 Redington Immunization and Convexity, PDF p.480, sha256:41664968f8b6dcf60e4af92ed71bad63eda94dded40bc63e619fd3c2755efa93 — https://web.archive.org/web/20110515191344/http://faculty.atu.edu/mfinan/actuarieshall/mainf.pdf"
    - "Finan, A Basic Course in the Theory of Interest and Derivatives Markets (Arkansas Tech, 2011), §56 Full Immunization and Dedication, PDF p.486, sha256:41664968f8b6dcf60e4af92ed71bad63eda94dded40bc63e619fd3c2755efa93 — https://web.archive.org/web/20110515191344/http://faculty.atu.edu/mfinan/actuarieshall/mainf.pdf"
    - "SOA Exam FM Sample Questions (rev. Aug 2026), Q 268, questions PDF p.113, sha256:d20b5cf2b78cb4cddb3dc556e0df62c40b7d510b7941b546809cc58c4b71a069 — https://www.soa.org/globalassets/assets/files/edu/2018/2018-10-exam-fm-sample-questions.pdf"
    - "SOA Exam FM Sample Solutions (rev. Aug 2026), Q 268, solutions PDF p.69, sha256:ae4ec6082b43944a0c44cefaf02cdc24cf2e011dcd57366ea5f9cb32d3323f69 — https://www.soa.org/globalassets/assets/files/edu/2018/2018-10-exam-fm-sample-solutions.pdf"
    - "SOA Exam FM Sample Solutions (rev. Aug 2026), Q 56, solutions PDF p.16, sha256:ae4ec6082b43944a0c44cefaf02cdc24cf2e011dcd57366ea5f9cb32d3323f69 — https://www.soa.org/globalassets/assets/files/edu/2018/2018-10-exam-fm-sample-solutions.pdf"
    - "SOA Exam FM Sample Solutions (rev. Aug 2026), Q 105, solutions PDF p.30, sha256:ae4ec6082b43944a0c44cefaf02cdc24cf2e011dcd57366ea5f9cb32d3323f69 — https://www.soa.org/globalassets/assets/files/edu/2018/2018-10-exam-fm-sample-solutions.pdf"
    - "SOA Exam FM Sample Solutions (rev. Aug 2026), Q 333, solutions PDF p.88, sha256:ae4ec6082b43944a0c44cefaf02cdc24cf2e011dcd57366ea5f9cb32d3323f69 — https://www.soa.org/globalassets/assets/files/edu/2018/2018-10-exam-fm-sample-solutions.pdf"
    - "SOA Exam FM Sample Solutions (rev. Aug 2026), Q 106, solutions PDF p.30, sha256:ae4ec6082b43944a0c44cefaf02cdc24cf2e011dcd57366ea5f9cb32d3323f69 — https://www.soa.org/globalassets/assets/files/edu/2018/2018-10-exam-fm-sample-solutions.pdf"
    - "SOA Exam FM Sample Solutions (rev. Aug 2026), Q 354, solutions PDF p.94, sha256:ae4ec6082b43944a0c44cefaf02cdc24cf2e011dcd57366ea5f9cb32d3323f69 — https://www.soa.org/globalassets/assets/files/edu/2018/2018-10-exam-fm-sample-solutions.pdf"
    - "Alps, Using Duration and Convexity to Approximate Change in Present Value (SOA study note FM-24-17, 2017), §3, (3.5), PDF p.6, sha256:530436d4707ecadba3a7bef6e1a9661b8d9e9bb173486edfb6924bc4a4992040 — https://www.soa.org/globalassets/assets/Files/Edu/2017/fm-duration-convexity-present-value.pdf"
    - "SOA Financial Mathematics Exam syllabus, December 2026, Topic 5 General Cash Flows, Portfolios, and Asset Liability Management (20-30%), learning outcomes a)-c), PDF p.5, sha256:b4189b65d60ab3c9250a8bf5ed48a28a8365c92ab7d673aba25d50ee339edb39 — https://www.soa.org/globalassets/assets/files/edu/2026/fall/syllabi/2026-12-exam-fm-syllabus.pdf"
    - "Finan, A Basic Course in the Theory of Interest and Derivatives Markets, pp.474-475, 479-480, 486, sha256:41664968f8b6dcf60e4af92ed71bad63eda94dded40bc63e619fd3c2755efa93 — https://web.archive.org/web/20110515191344/http://faculty.atu.edu/mfinan/actuarieshall/mainf.pdf"
    - "SOA study note FM-24-17, Alps, Using Duration and Convexity to Approximate Change in Present Value (2017), PDF p.3, sha256:530436d4707ecadba3a7bef6e1a9661b8d9e9bb173486edfb6924bc4a4992040 — https://www.soa.org/globalassets/assets/Files/Edu/2017/fm-duration-convexity-present-value.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Duration Matching.md
---

![[Media/Figures/Duration_Matching.svg|340]]

**Duration Matching** is choosing assets so that their [[Present Value|present value]] and [[Macaulay Duration|duration]] equal those of the liabilities they fund, all valued at one interest rate $i$. It gives the first two conditions of [[Redington Immunization|Redington immunization]] and of [[Full Immunization|full immunization]].

For asset cash flows $A_t$ and liability cash flows $L_t$, with present values $\text{PV}_A$ and $\text{PV}_L$ and Macaulay durations $D_A$ and $D_L$, the conditions are

> $$\text{PV}_A = \text{PV}_L$$

> $$D_A = D_L$$

When the present values are equal, the second condition is the same as

> $$\sum_t t\,A_t\,v^t = \sum_t t\,L_t\,v^t$$

- $v = \frac{1}{1+i}$.

This says the derivatives of the two present values with respect to $i$ are equal. Both durations are measured at the same rate, so equal Macaulay durations and equal [[Modified Duration|modified durations]] are the same condition.

The duration of the assets is the [[Portfolio#Duration of a portfolio|average of each asset's duration]], weighted by the amount invested in it. To reach a target duration with amounts that are not negative, at least one asset must have a longer duration than the target and one a shorter one.

> [!example]- How much should be invested in each bond, and what is each bond's face amount? {Example}
> A liability of $\$10{,}000$ is due in 5 years. The rate is 6%, and zero-coupon bonds maturing in 3 years and in 10 years are available.
>
> > [!answer]-
> > - The liability's present value is $10{,}000\,(1.06)^{-5} = 7{,}472.58$, and its duration is 5.
> > - With $X$ invested in the 3-year bond and $Y$ in the 10-year bond, $X + Y = 7{,}472.58$.
> > - The durations match when $3X + 10Y = 5 \times 7{,}472.58$.
> > - Solving, $X = \frac{5}{7} \times 7{,}472.58 = 5{,}337.56$ and $Y = \frac{2}{7} \times 7{,}472.58 = 2{,}135.02$.
> > - Each face amount is the amount invested accumulated to maturity.
> > - The 3-year bond's face is $5{,}337.56\,(1.06)^{3} = 6{,}357.12$.
> > - The 10-year bond's face is $2{,}135.02\,(1.06)^{10} = 3{,}823.50$.

Duration matching assumes a flat [[Yield Curve|yield curve]], with one rate discounting every cash flow, that moves in parallel when rates change. Matched durations protect the surplus only against a small change in $i$, and only at the moment they are matched. Durations change at different rates as time passes and rates move, so the assets are rebalanced to keep them equal.
