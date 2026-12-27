---
verification:
  status: verified
  confidence: medium
  last_checked: 2026-12-11
  last_checked_by: agent:validate-v1
  content_hash: sha256:3b2e676c5f155fd8db2c802a2e1e9703f6e10df8ed13a04e47fd494fb06e5bfa
  sources:
    - "SOA Financial Mathematics Exam syllabus, December 2026, p.5, sha256:b4189b65d60ab3c9250a8bf5ed48a28a8365c92ab7d673aba25d50ee339edb39 — https://www.soa.org/globalassets/assets/files/edu/2026/fall/syllabi/2026-12-exam-fm-syllabus.pdf"
    - "SOA Exam FM Sample Questions (rev. Aug 2026), Q 268, questions PDF p.113, sha256:d20b5cf2b78cb4cddb3dc556e0df62c40b7d510b7941b546809cc58c4b71a069 — https://www.soa.org/globalassets/assets/files/edu/2018/2018-10-exam-fm-sample-questions.pdf"
    - "SOA Exam FM Sample Solutions (rev. Aug 2026), Q 268, solutions PDF pp.69-70, sha256:ae4ec6082b43944a0c44cefaf02cdc24cf2e011dcd57366ea5f9cb32d3323f69 — https://www.soa.org/globalassets/assets/files/edu/2018/2018-10-exam-fm-sample-solutions.pdf"
    - "SOA Exam FM Sample Solutions (rev. Aug 2026), Q 333, solutions PDF p.88, sha256:ae4ec6082b43944a0c44cefaf02cdc24cf2e011dcd57366ea5f9cb32d3323f69 — https://www.soa.org/globalassets/assets/files/edu/2018/2018-10-exam-fm-sample-solutions.pdf"
    - "SOA Exam FM Sample Solutions (rev. Aug 2026), Q 382, solutions PDF p.101, sha256:ae4ec6082b43944a0c44cefaf02cdc24cf2e011dcd57366ea5f9cb32d3323f69 — https://www.soa.org/globalassets/assets/files/edu/2018/2018-10-exam-fm-sample-solutions.pdf"
    - "Finan, A Basic Course in the Theory of Interest and Derivatives Markets, pp.479-480, sha256:41664968f8b6dcf60e4af92ed71bad63eda94dded40bc63e619fd3c2755efa93 — https://web.archive.org/web/20110515191344/http://faculty.atu.edu/mfinan/actuarieshall/mainf.pdf"
    - "Finan, A Basic Course in the Theory of Interest and Derivatives Markets, pp.486-489, sha256:41664968f8b6dcf60e4af92ed71bad63eda94dded40bc63e619fd3c2755efa93 — https://web.archive.org/web/20110515191344/http://faculty.atu.edu/mfinan/actuarieshall/mainf.pdf"
    - "Finan, A Basic Course in the Theory of Interest and Derivatives Markets, pp.479, 486-489, sha256:41664968f8b6dcf60e4af92ed71bad63eda94dded40bc63e619fd3c2755efa93 — https://web.archive.org/web/20110515191344/http://faculty.atu.edu/mfinan/actuarieshall/mainf.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Asset-Liability Portfolio.md
---

![[Media/Figures/Asset-Liability_Portfolio.svg|340]]

An **Asset-Liability Portfolio** is the assets an institution holds together with the liabilities they are held to fund, valued together. Banks, insurers and pension funds manage the two together because their net worth, the surplus, changes with interest rates.

For asset cash flows $A_t$ and liability cash flows $L_t$, the surplus at an effective rate of interest $i$ is

> $$S(i) = \text{PV}_A(i) - \text{PV}_L(i) = \sum_t (A_t - L_t)\,(1+i)^{-t}$$

- $\text{PV}_A(i)$ and $\text{PV}_L(i)$ are the present values of the asset and liability cash flows at rate $i$.

The effect of an immediate change in the rate is found by holding the cash flows fixed and revaluing both sides at the new rate.

> [!example]- What is the surplus at 5%, and at 6% after an immediate rise? {Example}
> The assets pay $\$3{,}000$ at time 2 and $\$4{,}500$ at time 8. The liability is $\$7{,}000$ due at time 5.
>
> > [!answer]-
> > - At 5% the asset cash flows are worth $3{,}000\,(1.05)^{-2} = 2{,}721.09$ and $4{,}500\,(1.05)^{-8} = 3{,}045.78$, so $\text{PV}_A = 5{,}766.87$.
> > - At 5%, $\text{PV}_L = 7{,}000\,(1.05)^{-5} = 5{,}484.68$, so the surplus is $282.18$.
> > - At 6%, $\text{PV}_A = 5{,}493.34$ and $\text{PV}_L = 5{,}230.81$, so the surplus is $262.54$.

Three strategies protect the surplus from a change in rates, together called [[Immunization|immunization]]:

- **[[Cash Flow Matching]]**: the asset cash flow on each date equals the liability cash flow due that date. The surplus is protected against any change in rates, and the cost is the sum of the prices of the assets bought.
- **[[Redington Immunization]]**: equal present values, equal durations, and asset convexity greater than liability convexity. The surplus is protected against small changes in the rate.
- **[[Full Immunization]]**: equal present values, equal durations, and an asset cash flow before and after each liability. The surplus is positive after any immediate change in the rate.

The assets are often zero-coupon bonds. A zero-coupon bond with face amount $F$ maturing in $n$ years pays only $F$ at maturity, so its price at a yield rate $i$ is $F\,(1+i)^{-n}$.

## Profit or loss at the liability date

When the assets pay before a liability is due, their proceeds are reinvested at whatever rate is then available. The profit or loss at the liability date is the accumulated value of the asset proceeds less the liability. A shortfall is a loss.

> [!example]- What is the profit or loss when the liability is paid? {Example}
> A liability of $\$10{,}000$ is due in 4 years. Its present value at 5%, $8{,}227.02$, is invested in a 2-year zero-coupon bond yielding 5%. At time 2 the proceeds can only be reinvested at 3% for 2 years.
>
> > [!answer]-
> > - The bond pays $8{,}227.02\,(1.05)^2 = 9{,}070.29$ at time 2.
> > - Reinvested at 3%, this accumulates to $9{,}070.29\,(1.03)^2 = 9{,}622.68$ at time 4.
> > - The loss is $10{,}000 - 9{,}622.68 = 377.32$.
