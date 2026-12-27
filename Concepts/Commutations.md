---
verification:
  status: verified
  confidence: medium
  last_checked: 2026-12-25
  last_checked_by: agent:validate-chk-6u-us
  content_hash: sha256:8bc48e8fa09dde76f28a5e7dbbcb384feade925510f7296abbce21f9822717a7
  sources:
    - "American Academy of Actuaries, P&C Practice Note 2025, Appendix IV, SSAP No. 62R paragraphs 94 to 97, PDF page 289, sha256:299cb328818f8669014180a0e1c8543121996b2f9c94f83ea0d8f131d3afe4c3 — https://actuary.org/wp-content/uploads/2025/12/casualty-practice-note-pcloss2025.pdf"
    - "Odomirok et al., Financial Reporting Through the Lens of a Property/Casualty Actuary, PDF pages 62 and 166, sha256:eee4cf26c25cc24d4802029ecc44bbc9b419f2bfa9d1859e6e808884a0ec04e6 — https://www.casact.org/sites/default/files/database/studynotes_odomirok-etal_financial-reportingv4.pdf"
    - "Klann on commutations, PDF pages 1 and 2, sha256:241b38316fff3c862305dd389852ac192e851252c966f5a73072e7c1f8122492 — https://www.casact.org/sites/default/files/2021-03/6U_Klann.pdf"
    - "Commission Regulation (EU) 2023/1803, IFRS 17 paragraphs 66(c), 74 to 78, 103(b)(iii), 104(c) and B97(b), sha256:277e50295f33dee5ca91bf71bb735764145f3d8c613f270ad02ac80d4c10d57c — https://eur-lex.europa.eu/legal-content/EN/TXT/HTML/?uri=CELEX:32023R1803"
    - "OSFI, Minimum Capital Test 2024, sections 4.2.1 and 6.1, sha256:671be765493de4f40950623d4412e37b6cab390726a3eec701510ce3d89a747d — https://www.osfi-bsif.gc.ca/en/guidance/guidance-library/minimum-capital-test-guideline-2024"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Commutations.md
---

![[Media/Figures/Commutations.svg|340]]

A **Commutation** is the termination of an existing [[Reinsurance|reinsurance]] contract by agreement, in which the reinsurer pays the cedant a lump sum and is released from all future obligations under the contract. The recoverable asset leaves the cedant's balance sheet, and the cedant again bears the underlying liability in full.

Each party values the contract by estimating the remaining recoveries and discounting them for risk and the time value of money, so the commutation price is approximately

> $$\text{Commutation price} \approx \text{PV(expected future recoveries)}$$

- $\text{PV(expected future recoveries)}$ is the present value of what the reinsurer is expected to pay the cedant under the contract.

The two parties' estimates of the losses, the payment dates and the discount rate are unlikely to match, so the price is negotiated. They can agree only if the cedant's lowest acceptable price is no higher than the reinsurer's highest.

> [!example]- Should this cedant accept the reinsurer's commutation offer? {Example}
> A cedant holds a $\$60$ million recoverable from a reinsurer, expected to be paid over $12$ years. At the cedant's $4\%$ discount rate its present value is $\$41$ million. The reinsurer offers $\$36$ million in cash now. The reinsurer has been downgraded twice in two years, and the cedant assesses a $15\%$ probability that it fails before the recoveries are paid, with $50\%$ recovered in that event.
>
> > [!answer]-
> > - If the reinsurer survives, with probability $0.85$, the cedant receives the full $\$41$ million, worth $0.85 \times \$41\text{M} = \$34.85\text{M}$.
> > - If it fails, with probability $0.15$, the cedant receives half, worth $0.15 \times 0.50 \times \$41\text{M} = \$3.08\text{M}$.
> > - Allowing for default, the expected present value is $\$34.85\text{M} + \$3.08\text{M} = \$37.9\text{M}$.
> > - The offer of $\$36$ million is $\$1.9$ million below that, so on expected value alone the cedant would decline.
> > - The alternative to $\$36$ million certain is a $15\%$ chance of recovering only about $\$20$ million. A cedant that cannot absorb that outcome should pay for the certainty.
> > - The default probability is an estimate. At $25\%$ the expected present value falls to $\$35.9$ million, and the offer is fair.
> > - For a Canadian cedant, commuting raises [[Capital Required]] and so lowers the [[MCT]] ratio. The [[Credit Risk Margin|credit risk]] charge on the recoverable falls away, which offsets part of the increase.
> > - After commuting, all adverse development on a long-tail book is the cedant's.
> > - A defensible conclusion is to negotiate toward $\$38$ to $\$40$ million, commute if the reinsurer's credit keeps deteriorating or the cedant cannot bear the default scenario, and decline if the reinsurer stabilises.

## Reasons to commute

The study note [[Reinsurance Commutation (Klann - 2013)|Reinsurance Commutation]] gives four:

1. **Leaving a line of business.** The reinsurer leaves at once. For the cedant, commuting may be the first step before a [[Loss Portfolio Transfer|loss portfolio transfer]] to a third party.
2. **Doubts about the other party's solvency.** If the reinsurer is weak, the cedant removes its credit risk. If the cedant is weak, it gets cash now, and the reinsurer avoids dealing with a liquidator later.
3. **Disputes.** One negotiation over the price may be better than a long argument over claims or contract terms.
4. **Different views of the losses.** When the two reserve estimates are far apart, a price between them can look good to both.

## Accounting and capital effects

A Canadian insurer reports under [[IFRS 17]], which removes a contract from the balance sheet when its obligations are discharged or cancelled ([paragraphs 74 to 76](https://eur-lex.europa.eu/legal-content/EN/TXT/HTML/?uri=CELEX:32023R1803)). The cedant removes the [[Reinsurance Contracts Held|reinsurance asset]] and records the cash. For claims already incurred, the difference is a gain or loss for the period. The liability to policyholders stays, because the policies themselves haven't ended.

[[Capital Required]] then rises. The [[MCT]]'s margin for incurred claims is a risk factor times 1.10 times the best estimate of the liability net of the reinsurance asset ([OSFI's 2024 guideline](https://www.osfi-bsif.gc.ca/en/guidance/guidance-library/minimum-capital-test-guideline-2024), section 4.2.1), so without the asset it applies to the full liability. The credit risk charge on the reinsurance asset ends, which is 2.5% for a registered reinsurer (section 6.1).

## Commutations in the United States

Under [[SSAP 62R Property and Casualty Reinsurance (NAIC - 2025)|SSAP No. 62R]], the cedant eliminates the recoverable it had recorded against its loss reserve and records the cash as a negative paid loss. The reinsurer removes a reserve carried at ultimate cost and pays an amount calculated at present value. Each reports its gain or loss in underwriting income. A price below the cedant's undiscounted recoverable therefore reduces the cedant's surplus, and a price below the reinsurer's reserve raises the reinsurer's.

The cedant discloses the year's commutations in the reinsurance note of its [[Notes to Financial Statements#Statutory notes in the United States|statutory notes]], because a commutation can distort its income statement and balance sheet ([[CAS Financial Reporting]], Chapter 10). It can also distort loss development in [[Schedule P]]. Taxable income is measured against discounted reserves instead, and [[Tax Treatment of Reinsurance|the tax treatment of reinsurance]] works both results for one commutation.

> [!trap] Judging a commutation on expected value alone
> After commutation the cedant carries the full tail, including the adverse development it had ceded. A price at or above the expected present value can still be a bad trade if the book's tail is what the cedant most needs protection from.
