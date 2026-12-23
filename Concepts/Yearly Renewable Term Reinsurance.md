---
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:26f6c9c403a258a0b44873e15ba01f9a2acb8380e915be08c95ebf4ffda3f313
  sources:
    - "ACLI, Life Insurers Fact Book 2018, Chapter 6, Reinsurance, p. 58 (yearly renewable term), sha256:866df7dd32e3c0227ca9044234ec5cd4face0dab5f2b5be223aecfb0e34eacad — https://www.acli.com/-/media/acli/files/fact-books-public/6fb18chapter6reinsurance.pdf"
    - "NAIC, Life and Health Reinsurance Agreements Model Regulation (Model 791), Section 4A(6), pp. 3-4 (risk categories by product), sha256:8f72f1423a345f7d5a3a5e935ffedd7552d8c7fc1295809c935ee4bb5a5f2e56 — https://content.naic.org/sites/default/files/model-law-791.pdf"
    - "SOA, Exam CP-341 questions and solutions from earlier exams, PDF pp. 7-8 (Fall 2024 question 5), p. 58 (Fall 2020 question 6) and pp. 85-87 (Spring 2022 question 7, net amount at risk), sha256:63142c2f1fd6b6a54b0e0220dc587de5f0cd284dfbf58fadc123b1d8e13bbbde — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-cp-341-questions-solutions.pdf"
    - "SOA, Exam CP-341 November 2025 solutions, question 8, p. 20, sha256:39e81c46185cb9c7b0721cb94a72f2f861b4f553a3c295e879ac134bbf0f7f89 — https://www.soa.org/globalassets/assets/files/edu/2026/spring/solutions/2025-11-cp341-solutions.pdf"
    - "SOA, Exam CP-341 March 2026 solutions, question 1, p. 2, sha256:c6a5ba25308bf6f2aa4c8a97b160998e32278603661a46d9b37d73dee63e6d57 — https://www.soa.org/globalassets/assets/files/edu/2026/spring/solutions/2026-03-cp341-solution.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Yearly Renewable Term Reinsurance.md
---

**Yearly Renewable Term Reinsurance** (YRT) is proportional life [[Reinsurance|reinsurance]] that transfers mortality risk only. The insurer that cedes the policy, the cedant, pays a premium each year for that year's cover. If the insured dies, the reinsurer pays its share of the net amount at risk, which is the death benefit less the policy's [[Reserve|reserve]]. The premium for a year is

> $$\text{YRT premium} = \text{YRT rate} \times \text{Ceded net amount at risk}$$

- The YRT rate depends on the insured's age and rises from year to year.

> [!example]- How do the net amount at risk and the YRT premium change over the life of this policy? {Example}
> An insurer issues a $1{,}000{,}000$ whole life policy, keeps $250{,}000$ and cedes $750{,}000$ on a YRT basis.
>
> | Policy year | Reserve per 1,000 | YRT rate per 1,000 |
> | ---: | ---: | ---: |
> | 1 | 5 | 0.90 |
> | 10 | 60 | 2.10 |
> | 20 | 160 | 5.80 |
>
> > [!answer]-
> > - In year 1 the ceded reserve is $750(5) = 3{,}750$, so the ceded net amount at risk is $746{,}250$.
> > - The year 1 premium is $746.25(0.90) = 671.63$.
> > - In year 10 the ceded net amount at risk is $750{,}000 - 45{,}000 = 705{,}000$, and the premium is $705(2.10) = 1{,}480.50$.
> > - In year 20 the ceded net amount at risk is $750{,}000 - 120{,}000 = 630{,}000$, and the premium is $630(5.80) = 3{,}654.00$.
> > - The amount at risk falls as the reserve grows. The premium still rises, because the rate rises faster.

Despite the name, the reinsurer can't end the cover at a renewal. It stays in force until the policy ends or the cedant takes the business back under the [[Life Reinsurance Treaty|treaty]].

## What the cedant keeps

The cedant holds the reserve for the policy's other benefits and the assets behind it. It therefore keeps the lapse, credit and [[Interest Rate Risk|interest rate]] risks. If the policy is surrendered, the reinsurer pays nothing.

[[Coinsurance Reinsurance|Coinsurance]] shares these risks as well:

| | YRT | Coinsurance |
| --- | --- | --- |
| Risks shared | Mortality | All the risks of the policy |
| Premium | The reinsurer's own rate on the net amount at risk | A share of the policy's premium |
| Assets transferred | None | The reinsurer's share |
| Expense allowance | Small or none | Covers the reinsurer's share of the policy's expenses |
| Relief from reserves and capital | For mortality risk only, so small on whole life and larger on term insurance | For all the risks shared |

## When YRT is used

YRT suits a cedant that wants to limit its losses from early deaths and has the capital to support its reserves. It usually costs less than coinsurance, because less risk is transferred, and it leaves the investments with the cedant. It is a poor choice for a cedant that needs surplus relief or wants to transfer the risks of an annuity, where mortality isn't the main risk.

> [!example]- Which form of reinsurance suits each insurer? {Example}
> - Insurer A has ample capital and has begun to sell policies much larger than its usual ones. YRT on the excess over its retention limits the loss on any one death.
> - Insurer B is growing quickly, and the reserves and expenses of new policies are using up its surplus. Coinsurance suits it better, because the reinsurer sets up its share of the reserves and pays an allowance towards the expenses.

> [!trap] Using the full death benefit
> The reinsurer's share applies to the net amount at risk, not the death benefit. With $60\%$ ceded on a $500{,}000$ policy with a reserve of $80{,}000$, the reinsurer pays $0.6(420{,}000) = 252{,}000$, not $300{,}000$.
