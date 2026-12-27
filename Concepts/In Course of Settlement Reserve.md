---
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:eaf365e8a3a17d8fed4d73f2c6bb9f00895afd558338107a3a7dac92fd1844f5
  sources:
    - "NAIC Annual Statement Instructions, Life, Accident & Health/Fraternal, 2026, free NAIC download, Exhibit 6 line 10 and Exhibit 8 Part 1 lines 1-3, PDF pp.156 and 159 — https://content.naic.org/sites/default/files/publication-asi-lua-25.pdf (sha256 40386c6d1183a4a34d738738703e70c7f8dbe6d025bc2115538cca1b2695ccbc)"
    - "NAIC 2026 Annual Statement Blank, Life, Accident & Health/Fraternal, NAIC posting, Exhibit 8 Part 1 and its footnote (b), PDF p.33 — https://content.naic.org/sites/default/files/publication-asb-life.pdf (sha256 74fbde77100b982b3f28d554c2cf80cc3d5e5fd252a8c6999279de09dddc7d9a)"
    - "NAIC Health Insurance Reserves Model Regulation (MO-10, 2nd Quarter 2017), NAIC posting, Section 2E and Appendix B, pp.6 and 21-22 — https://content.naic.org/sites/default/files/model-law-10.pdf (sha256 f93d002ae49666897419d0b0f5e94341fd18f8f431d8c35535d8715c734a3133)"
    - "ASOP No. 5, Incurred Health and Disability Claims (ASB), sections 2.5, 2.9, 2.17, 3.4.1 and 3.4.2 — https://www.actuarialstandardsboard.org/wp-content/uploads/2017/04/asop005_186.pdf (sha256 82eb32ba5231dc434cbe4779c34e19e901f69cb85b035ffe06af21cd8c4093c9)"
    - "SOA, CP 321 Curated Past Exam Solutions, November 2025, PDF pp.123, 125-126 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-cp-321-solutions.pdf (sha256 80e32dcce088e8308ac3b467aaa16431bcdebfd63bf121d446856ac30f0e8698)"
    - "SOA, CP 321 Curated Past Exam Questions, September 2026, PDF pp.82-83 — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-cp-321-questions.pdf (sha256 7ee53cdf85208eb00605fa557fb595b54568aa557f8d4e873acbd0be2ca728e6)"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/In Course of Settlement Reserve.md
---

An **In Course of Settlement Reserve** (ICOS) is the amount a health or disability insurer holds for claims that have been reported but not yet paid, because processing is not complete or the claim is disputed. It is part of the insurer's unpaid claim liability in U.S. statutory reporting.

That liability has three parts, and a reported long-duration claim also needs a reserve for the future:

| Part | Claims it covers |
| --- | --- |
| Due and unpaid | Approved, waiting only for the payment to be made |
| In course of settlement | Reported and not yet paid, including resisted claims |
| [[IBNR\|Incurred but not reported]] | Incurred, but unknown to the insurer |
| [[Present Value of Amounts Not Yet Due]] | Benefits for periods after the valuation date on claims already incurred |

A resisted claim is one the insurer disputes. It stays in this category until it is paid or the dispute ends.

## Accrued and unaccrued benefits

On a disability claim the period covered by the next payment often straddles the valuation date. The part earned by that date is accrued, and belongs in the ICOS amount. The rest is unaccrued, and belongs with the amounts not yet due. With $a$ of the $n$ days in the payment period falling on or before the valuation date, the accrued part of a payment $B$ is

> $$\text{Accrued} = B \times \frac{a}{n}$$

> [!example]- How is the next monthly disability payment split at December 31? {Example}
> A reported disability claim pays $\$3{,}000$ a month in arrears. The next payment, due January 14, covers the 31 days from December 15 to January 14.
>
> > [!answer]-
> > - The days from December 15 to December 31 number 17, and 14 fall in January.
> > - The accrued part is $3{,}000 \times 17/31 = \$1{,}645$, held in the ICOS amount.
> > - The unaccrued part is $3{,}000 - 1{,}645 = \$1{,}355$. It goes into the present value of amounts not yet due, with every later payment.

## Estimating the amount

Pending claims can be valued one at a time, or in groups using averages. With an average, the reserve is

> $$\text{ICOS} = N \times \bar{C}$$

- $N$ is the number of claims reported and unpaid at the valuation date.
- $\bar{C}$ is the average amount expected to be paid per pending claim, from past experience. Counting claims that will be denied at zero keeps $N$ and $\bar{C}$ consistent.

> [!example]- What does an insurer hold for 240 pending medical claims if past pending claims cost $\$850$ each on average? {Example}
> - The reserve is $240 \times 850 = \$204{,}000$.
> - The $\$850$ must include past pending claims that closed with no payment. If it is an average over paid claims only, the reserve is too high.

## Pending long-term disability claims

A long-term disability claim that has been reported but not approved may never be paid. One method values it as if it were approved and multiplies by a **pending factor** below 100%:

> $$\text{Pending reserve} = f \times (V + A)$$

- $f$ is the pending factor.
- $V$ is the tabular reserve, the [[Claim Reserve#The disabled life reserve|disabled life reserve]] the claim would carry if it were approved. For a claim still in its elimination period, it is taken at the end of that period.
- $A$ is the accumulated value of past payments held back because the claim is not yet approved. It is zero during the elimination period.

> [!example]- What is the pending reserve on a claim past its elimination period, with a tabular reserve of $\$84{,}000$, held-back payments worth $\$6{,}000$ and a pending factor of 60%? {Example}
> - The pending reserve is $0.60(84{,}000 + 6{,}000) = \$54{,}000$.
> - Applying the factor to the tabular reserve alone gives $\$50{,}400$, which leaves out the payments already owed if the claim is approved.
> - When the claim is approved, the pending factor is dropped. If it is denied, the reserve is released.

> [!trap] Leaving pending claims in the IBNR estimate
> Once a claim is reported it moves from IBNR to in course of settlement. If the IBNR estimate was built from the lag between incurral and payment, it already includes reported unpaid claims, and adding an ICOS amount counts them twice.
