---
aliases:
  - Captive
  - Captives
  - Captive Insurer
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:89e2480d94ca3f9b10ceb90e7f6f65714714bacee9a39c547472ebb055dcbf78
  sources:
    - "SOA, Captive Insurance (Study Note, May 2025), PDF pp.6-13, sha256:bd24dc208d0d0005d9875453ed88aa7359cec785ee7a157b6e9006fe0c3e551c — https://www.soa.org/globalassets/assets/files/edu/2025/fall/study-note/2025-11-gi-201-study-note-captive-ins.pdf"
    - "International Actuarial Association, IAA Risk Book, Non-Life Perils and Coverages (May 2023), PDF p.11 footnote 3 (definition), sha256:222ab3dd99fbba4018ea3a10316a487f748b45772ce1a893e9cae77578350734 — https://actuaries.org/app/uploads/2025/08/IAARiskBook_NonLifePerilsAndCoverages_2023-05.pdf"
    - "British Columbia, Insurance (Captive Company) Act, RSBC 1996 c.227, ss.1, 5, 6, sha256:0a9c619a918cc2ab2620af6c7d2248fa87f74e2f8c22c8f2de3575c05cc49a58 — https://www.bclaws.gov.bc.ca/civix/document/id/complete/statreg/96227_01"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Captive Insurance Company.md
---

A **Captive Insurance Company** is a licensed insurance company owned and controlled by the parties it insures. An ordinary insurer sells policies to the public, while a captive mainly insures the risks of its owners. The common forms differ by who owns the captive and whose risks it accepts.

| Form | Who owns it and what it insures |
|---|---|
| Pure, or single-owner | One parent, and only the risks of the parent and its affiliates |
| Group | Several similar companies with different owners, and only the risks of those companies and their affiliates |
| Association | A group captive owned by the members of a trade, industry or service association |
| Rental | An outside party, which insures unrelated organizations through the captive for a fee |

A captive usually keeps the small, predictable losses and passes the large ones to commercial insurers through [[Reinsurance|reinsurance]] or excess insurance. A pure captive gives its owner the most control, with higher start-up and capital costs than a group captive. A rental captive costs less to start, and its running costs are relatively high.

> [!example]- How much of the loss does the captive keep? {Example}
> A manufacturer insures its liability with its own pure captive for up to $\$1{,}000{,}000$ per occurrence. The captive cedes the part of each loss above $\$250{,}000$ to a reinsurer. A claim settles for $\$700{,}000$.
>
> > [!answer]-
> > - The captive pays the manufacturer the full $\$700{,}000$.
> > - The reinsurer pays the captive the part above $\$250{,}000$, which is $700{,}000 - 250{,}000 = \$450{,}000$.
> > - The captive keeps $\$250{,}000$.

## Reasons to form a captive

- Commercial cover may be unavailable for the risk, or unaffordable.
- The owner gains more control over its insurance costs and has a reason to improve its [[Risk Control|loss control]].
- The captive can buy directly in the reinsurance market.
- Premiums paid to a captive are an expense when they are paid. A business that self-insures cannot expense the reserves it sets up for claims, only the claims it pays.

Against these are the start-up cost, the capital at risk and the chance that the captive's reserves prove inadequate. A captive needs a business reason other than a tax saving, because tax law can change with little notice.

## Regulation of captives

A captive is licensed by its **domicile**, the jurisdiction where it is formed. In the United States that is a state, and requirements vary by state. The policyholder is also the owner, so regulators put less weight on consumer protection and more on [[Solvency|solvency]]. Capital requirements are usually lower than for commercial insurers. Pure captives carry the lowest regulatory risk because the failure of one falls on its own parent. An applicant usually files a feasibility study or business plan, and regulators watch for captives used for tax evasion, fraud or money laundering.

In Canada, British Columbia has its own statute, the *Insurance (Captive Company) Act*. It recognizes pure, association and sophisticated insured captives, and limits each to the risks of its owners, their affiliates and the people who act for them. The company must register with the superintendent and show that it can meet its present and future obligations.

## Captives and risk retention groups

Most U.S. [[Risk Retention Groups|risk retention groups]] are chartered as captives, but most captives are not risk retention groups.

| | Risk retention group | Other group captive |
|---|---|---|
| Where it may operate | Any state, regulated by the one that chartered it | Only states where it is licensed, usually its domicile |
| Lines | Commercial liability, excluding workers compensation | May include property |
| Members | Must have similar risks | Need not have similar risks |
