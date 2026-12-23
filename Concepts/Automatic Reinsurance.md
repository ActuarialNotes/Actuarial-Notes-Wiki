---
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:cc73181360ed341713ba05ce7243ed647fdc521e90c18fe04a3c73082cd48f81
  sources:
    - "SOA, Life Reinsurance Treaty Construction (2013), sections 5.13 and 5.14 and Appendix 2, PDF pp.11-12, 49-53, 84-85 — https://www.soa.org/globalassets/assets/files/research/projects/research-2013-life-reins-treaty-cons-report.pdf (sha256 8d816d5b96875a0f77c50b980c2b755473a60ead77743f1078278dff8637753e)"
    - "Swiss Re, The Essential Guide to Reinsurance (CP 341 reading), printed pp.23-27 — https://www.swissre.com/dam/jcr:d06472ab-2625-48cf-8b4e-7c7ac8aa63f0/The-essential-guide-to-reinsurance.pdf (sha256 e142d20405d58ba328254364815c89aadf120ab649f4f2b08643da1662a25fc9)"
    - "ACLI Life Insurers Fact Book 2025, chapter 6, printed pp.80-82 — https://www.acli.com/-/media/public/pdf/news-and-analysis/publications-and-research/2025fb/6_reinsurance_acli_fact_book_2025.pdf (sha256 de68f5b9131d7b3c9420c6d257dd442c64f628d1b1deef63121b1fad93e557b9)"
    - "SOA, CP 341 July 2026 solutions, PDF pp.31-32 — https://www.soa.org/globalassets/assets/files/edu/2026/july/solutions/2026-07-cp341-solutions.pdf (sha256 acdbe9910d0faae14bee1205faf280d06fa957dfd757676088e42d096bf14cbe)"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Automatic Reinsurance.md
---

**Automatic Reinsurance** is reinsurance under which a ceding insurer must cede, and the reinsurer must accept, every policy that meets the terms of a treaty, without the reinsurer reviewing each one. It is also called obligatory or [[Treaty Reinsurance|treaty reinsurance]], the usual name in property and casualty insurance.

Three amounts help decide which policies qualify under a life treaty:

1. The **retention** is the most the insurer keeps on one life.
2. The **automatic binding limit** is the largest amount that can be bound without the reinsurer's review.
3. The **jumbo limit** is the largest total of insurance in force and applied for on one life, with all insurers, at which the treaty still applies.

A case above either limit is submitted for [[Facultative Reinsurance|facultative reinsurance]] or kept by the insurer.

> [!example]- Which of these three applications are reinsured automatically, and how much is ceded? {Example}
> A treaty has a retention of $\$1$ million, an automatic binding limit of $\$10$ million of face amount including the retention, and a jumbo limit of $\$25$ million. The insurer cedes everything above its retention.
>
> | Applicant | Applied for | Already in force, all insurers |
> | --- | --- | --- |
> | A | $\$4$ million | $\$2$ million |
> | B | $\$12$ million | none |
> | C | $\$6$ million | $\$22$ million |
>
> > [!answer]-
> > - A is within both limits, with $\$4$ million against 10 and $\$6$ million in total against 25. The insurer keeps $\$1$ million and cedes $\$3$ million automatically.
> > - B exceeds the binding limit, so the case goes to reinsurers facultatively.
> > - C is within the binding limit, but the total on the life is $6 + 22 = \$28$ million, above the jumbo limit. No automatic coverage applies.

## Sharing the risk

The ceded part of each policy is set in one of two ways:

- Under **excess of retention**, the insurer keeps a dollar amount and cedes the rest. Small policies are not reinsured at all.
- Under **first-dollar quota share**, the insurer cedes a percentage of every policy. The treaty can also cap the dollar amount it keeps.

Several reinsurers can share the business in a **pool**, each taking a fixed share of whatever is ceded. This spreads the [[Reinsurance Credit Risk|credit risk]] on reinsurers.

> [!example]- How is A's policy shared under a first-dollar quota share, with two reinsurers taking 60% and 40%? {Example}
> The insurer keeps 20% of each policy, up to its $\$1$ million retention.
>
> - The insurer keeps $0.20 \times 4 = \$0.8$ million, below its maximum.
> - It cedes $\$3.2$ million, against $\$3$ million under excess of retention.
> - The reinsurers take $0.60 \times 3.2 = \$1.92$ million and $0.40 \times 3.2 = \$1.28$ million.

## Automatic and facultative reinsurance

| | Automatic | Facultative |
| --- | --- | --- |
| Reinsurer's choice | Must accept a qualifying policy | May decline, or offer its own terms |
| Underwriting | Done by the insurer | Done by the reinsurer as well |
| Cost | Cheaper to run, with no review of each case | Higher, for underwriting and administering each case |
| Suited to | Large numbers of similar policies | Unusual risks and very large amounts |

The reinsurer relies on the insurer's [[Underwriting|underwriting]], so it wants notice before the insurer changes its underwriting guidelines or its retention.

The premium can be on a [[Yearly Renewable Term Reinsurance|yearly renewable term]] or [[Coinsurance Reinsurance|coinsurance]] basis. Whether a treaty is automatic says how policies enter it, and nothing about which risks are transferred.

## Breaches of the limits

Some disputes start with unclear wording. A binding limit can be read as one reinsurer's share or the whole pool's, and as including or excluding the retention.

The jumbo limit is harder to monitor, because no central register shows all the insurance on a life. If an applicant leaves out other coverage, the breach may be found only at the claim, when the reinsurer may refuse to pay.

> [!trap] Checking the jumbo limit against the new policy alone
> The jumbo limit counts all insurance in force and applied for on the life, with every insurer. A small application can breach it.
