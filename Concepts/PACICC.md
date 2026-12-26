---
verification:
  status: verified
  confidence: medium
  last_checked: 2026-12-25
  last_checked_by: agent:validate-chk-cap-c2b
  content_hash: sha256:e395dcc8e7141a2d2ab32e845a344a8cd70565efe4c525c7255fa99a0f43129a
  sources:
    - "PACICC, Why Insurers Fail: Mapping the Road to Ruin (2022), sha256:04f869322b7cdbf796390f54655b7fd571d949ec528655ac4fa10933290e6f9f — https://www.pacicc.ca/wp-content/uploads/Why-Insurers-Fail-Mapping-the-road-to-ruin-2022.pdf"
    - "KPMG for PACICC, Research Paper on the Actuaries' Role in Safeguarding the Solvency of P&C Insurers (2015), sha256:dfeb3261a08d006f20db422d1123bd5983dee29907f1fbb5a4b657bf5005f8fd — https://www.pacicc.ca/wp-content/uploads/2017/11/Actuaries-Role-in-Safeguarding-the-Solvency.pdf"
    - "PACICC, Coverage, sha256:f05fbee3573529f16317ac130219a70eb380af8e8af8b19cb6d2c8760b3eb4ee — https://www.pacicc.ca/what-we-do/coverage/"
    - "PACICC, Guide to Compensation Plan for Property and Casualty Insurers (2010), sha256:5f983f23846df2d2d36fdc6a8b20578b058eed910e3c96d2f9be30162b229441 — https://www.casact.org/sites/default/files/2021-03/6C_PACICC.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/PACICC.md
---

![[Media/Figures/PACICC.svg|340]]

The **Property and Casualty Insurance Compensation Corporation** (PACICC) is Canada's [[Guaranty Funds|guaranty fund]] for property and casualty insurers. Membership is compulsory for insurers licensed in participating jurisdictions, and when a member fails, PACICC pays covered policyholder claims up to defined limits, funded by assessments on the surviving members.

PACICC's mandate has two parts:

1. To respond to the claims of policyholders of an insolvent member insurer.
2. To minimise the cost of insurer failures by contributing to a well-regulated industry.

Under the second part, PACICC publishes research on solvency, capital and insurer failure.

## Coverage and funding

PACICC covers policyholders under most policies its members issue, up to a [limit per policy](https://www.pacicc.ca/what-we-do/coverage/): \$435,000 for automobile, \$545,000 for personal property and \$400,000 for commercial property or liability. It also refunds 70% of unearned premium, to at most \$1,750 a policy. Some lines, such as surety, marine, aircraft, title and mortgage insurance, are not covered.

Assessments are levied after a failure, separately in each jurisdiction where the failed insurer wrote business, and shared by direct written premium for protected policies there. [PACICC's 2010 guide](https://www.casact.org/sites/default/files/2021-03/6C_PACICC.pdf) puts the most a member can be assessed in a year at 1.5% of its direct written premium in the jurisdiction, so a large failure can be spread over several years. PACICC also has a Compensation Fund, built by levies on insurers in 1998 to 2000 and worth about \$43 million in June 2009. The Board can borrow from it and assess insurers later, and the loan is repaid with interest.

## Why insurers fail

PACICC has identified inadequate pricing and deficient reserves as the leading causes of insolvency for Canadian P&C insurers ([KPMG's paper for PACICC](https://www.pacicc.ca/wp-content/uploads/2017/11/Actuaries-Role-in-Safeguarding-the-Solvency.pdf)). Its [2022 report](https://www.pacicc.ca/wp-content/uploads/Why-Insurers-Fail-Mapping-the-road-to-ruin-2022.pdf) lists rapid growth (entry into new markets) and inappropriate diversification (new lines of business) as separate causes, beside poor underwriting, insufficient reserving, weak governance, poor capital management, bad investments and misuse of reinsurance. Across the ten failures in its last table, rapid growth is a primary cause of six, and new lines of business and bad investments of one each. Fraud is primary in one and secondary in one. The report adds natural disasters as a new cause, from the 2018 failure of Merced in California.

> [!example]- What failure pattern does this insurer show, and what should have caught it? {Example}
> An insurer grows written premium $45\%$ in two years by entering commercial trucking, a line it has not written before, at rates $15\%$ below the market. It sets reserves by applying its personal auto development factors. Two years later it reports a $\$60$ million reserve strengthening, and its [[MCT]] ratio falls to $118\%$.
>
> > [!answer]-
> > - Growth of $45\%$ into an unfamiliar line means the book is dominated by business written without relevant experience.
> > - Winning share at $15\%$ below market on a long-tail line is underpricing as the growth mechanism.
> > - Commercial trucking develops more slowly and severely than personal auto, so personal auto factors understate the reserve and hide the underpricing while the claims are immature.
> > - The strengthening arrives after two years of underpriced business are already on the books.
> > - The [[Appointed Actuary]] should have caught it at the first valuation, because a new line's development assumptions cannot be borrowed from an unrelated line.
> > - [[FCT]] scenarios and the [[ORSA]] should have flagged reserve deterioration in a new long-tail line.
> > - If all of these fail, PACICC pays, and its assessment falls on the competitors who declined the business at $15\%$ below market.

## Limits of the framework

Post-failure assessment funding is pro-cyclical: surviving members pay when the market is under strain. Assessment by market share creates [[Moral Hazard|moral hazard]], since a member that writes cautiously pays for the failure of one that did not. If paying claims is likely to cause financial difficulty for the industry or for PACICC, PACICC must discuss changing the compensation arrangements with the regulators, and payments may be deferred ([PACICC's 2010 guide](https://www.casact.org/sites/default/files/2021-03/6C_PACICC.pdf)). PACICC is the last line of defence, not the primary one.

> [!trap] Naming investment losses as the main cause of failure
> PACICC's research puts inadequate pricing and deficient reserves first. Bad investments are a primary cause of one of the ten failures in its 2022 report's last table.
