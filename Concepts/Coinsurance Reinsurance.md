---
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:a85632c2c14b8a6cd68fcba1548ffc98a91d7e5dc91c84b79af909718e3b14b8
  sources:
    - "ACLI, Life Insurers Fact Book 2018, Chapter 6, Reinsurance, p. 57 (duty to policyholders) and p. 59 (coinsurance and modified coinsurance), sha256:866df7dd32e3c0227ca9044234ec5cd4face0dab5f2b5be223aecfb0e34eacad — https://www.acli.com/-/media/acli/files/fact-books-public/6fb18chapter6reinsurance.pdf"
    - "NAIC, Life and Health Reinsurance Agreements Model Regulation (Model 791), Section 3, p. 1, and Section 4A(1), (6) and (7), pp. 2-4, sha256:8f72f1423a345f7d5a3a5e935ffedd7552d8c7fc1295809c935ee4bb5a5f2e56 — https://content.naic.org/sites/default/files/model-law-791.pdf"
    - "SOA, Exam CP-341 questions and solutions from earlier exams, PDF pp. 7-8 (Fall 2024 question 5), pp. 36-37 (Fall 2023 question 4: who holds the reserve and the assets) and pp. 52-53 (Spring 2023 question 6: exposure to the reinsurer), sha256:63142c2f1fd6b6a54b0e0220dc587de5f0cd284dfbf58fadc123b1d8e13bbbde — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-cp-341-questions-solutions.pdf"
    - "SOA, Exam CP-341 March 2026 solutions, question 4, p. 12 (modified coinsurance reduces exposure to the reinsurer), sha256:c6a5ba25308bf6f2aa4c8a97b160998e32278603661a46d9b37d73dee63e6d57 — https://www.soa.org/globalassets/assets/files/edu/2026/spring/solutions/2026-03-cp341-solution.pdf"
    - "SOA, Exam CP-341 July 2026 solutions, question 2, pp. 5-6, sha256:acdbe9910d0faae14bee1205faf280d06fa957dfd757676088e42d096bf14cbe — https://www.soa.org/globalassets/assets/files/edu/2026/july/solutions/2026-07-cp341-solutions.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Coinsurance Reinsurance.md
---

**Coinsurance Reinsurance** is proportional [[Reinsurance|reinsurance]] of life or annuity business in which the reinsurer takes the same share of every premium, benefit and [[Reserve|reserve]] of the policies it covers. It holds its share of the assets, and it pays the insurer that cedes the business, the cedant, an allowance towards the policies' expenses. With a share $s$ ceded, the reinsurer's gain in a year, before its own expenses, is

> $$\text{Gain} = s\,(P + I - B - \Delta V) - A$$

- $P$ is the premiums on the whole block.
- $I$ is the investment income on the assets behind the reserve.
- $B$ is the benefits paid, including surrenders.
- $\Delta V$ is the increase in the reserve.
- $A$ is the allowance.

> [!example]- What are the reinsurer's and the cedant's gains for the year, before the reinsurer's own expenses? {Example}
> A block is coinsured at $60\%$, with an allowance of $12\%$ of the ceded premium. The cedant pays all of the block's expenses. The year's results for the whole block, in thousands, are:
>
> | Item | Amount |
> | --- | ---: |
> | Premiums | 100 |
> | Investment income on reserves | 10 |
> | Benefits | 55 |
> | Increase in reserve | 15 |
> | Expenses | 11 |
>
> > [!answer]-
> > - Before expenses the block gains $100 + 10 - 55 - 15 = 40$.
> > - The allowance is $0.12(60) = 7.2$.
> > - The reinsurer's gain is $0.6(40) - 7.2 = 16.8$.
> > - The cedant's gain is $0.4(40) + 7.2 - 11 = 12.2$.
> > - Together they gain $29$, which is the block's $40$ less its expenses of $11$.

## Risks transferred

The reinsurer takes its share of all the policy's risks: mortality or longevity, lapse, credit and [[Interest Rate Risk|interest rate]] risk. [[Yearly Renewable Term Reinsurance|Yearly renewable term reinsurance]] transfers mortality risk alone.

A U.S. cedant can reduce its reserve for the reinsurance only if the treaty transfers all the significant risks of the business, among other conditions. Because coinsurance shares everything in the same proportion, it meets that condition more clearly than modified coinsurance does ([[Credit for Reinsurance]]).

In return the cedant gives up the reinsurer's share of future profits and takes on the risk that the reinsurer fails. The cedant still owes the policyholders every benefit in full.

## Who holds the reserve and the assets

Two variations of coinsurance leave the assets with the cedant:

| Form | Reserve held by | Assets held by |
| --- | --- | --- |
| Coinsurance | Reinsurer | Reinsurer |
| Coinsurance with funds withheld | Reinsurer | Cedant |
| Modified coinsurance | Cedant | Cedant |

They are designed to share the same risks as coinsurance, though the treaty's terms can leave some investment risk with the cedant. The cedant keeps control of the investments and has less exposure to the reinsurer's failure. [[Reinsurance Transaction]] works through the payments under modified coinsurance.

> [!example]- How does each form change the cedant's balance sheet? {Example}
> A cedant has reserves of $100$ million and assets of the same amount, and reinsures $50\%$. Ignore any allowance.
>
> - Under coinsurance both the reserves and the assets fall to $50$ million.
> - With funds withheld the reserves fall to $50$ million. The assets stay at $100$ million, and the cedant owes the reinsurer the $50$ million it withheld.
> - Under modified coinsurance the reserves and the assets both stay at $100$ million.

> [!trap] Confusing it with coinsurance in property or health insurance
> The [[Coinsurance]] clause of a property policy reduces a claim when the owner has bought too little insurance. In health insurance, coinsurance is the share of a bill the patient pays. Neither is a form of reinsurance.
