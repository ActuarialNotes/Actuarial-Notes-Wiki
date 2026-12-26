---
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-24
  last_checked_by: agent:validate-v1
  content_hash: sha256:11e679a7e0261966f261deb117cf80baaa2f9941eaa7abbe6657710f03016983
  sources:
    - "Ontario Dental Association, Dental costs explained — https://www.oda.ca/visiting-the-dentist/dental-costs-explained/"
    - "Government of Alberta, Dental fees — https://www.alberta.ca/dental-fees"
    - "CLHIA, Guideline G4, Coordination of Benefits, sha256:965f5c51321ea5a79b1be2baab85f9844f1e5e68a74399f85145c28fb1ae6491 — https://edge.sitecorecloud.io/canadianlif6db0-clhiae7ca-prodc652-d83e/media/Project/CLHIA/CLHIA/Documents/Public/Guidelines/en/G4.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Dental Fee Guide.md
---

A **Dental Fee Guide** is a list of dental procedures, each with a code and a suggested fee, that a provincial dental association publishes for its dentists, usually every year. Dentists may charge more or less than the guide.

Group dental plans use the guide to define the expense they will cover. For a procedure with coinsurance $c$ paid by the plan, the plan pays

> $$c \times \min(\text{fee charged},\ \text{fee in the guide})$$

The member pays the rest, including all of a charge above the guide.

> [!example]- What does the plan pay for this treatment? {Example}
> A dentist charges $\$260$ for a filling. The guide in the plan's contract shows $\$230$, and the plan pays 80% of basic services.
>
> > [!answer]-
> > - The covered expense is the lesser of $\$260$ and $\$230$, which is $\$230$.
> > - The plan pays $0.80 \times 230 = \$184$.
> > - The member pays $260 - 184 = \$76$, of which $\$46$ is coinsurance and $\$30$ is the charge above the guide.

## Which year's guide

The contract says which guide applies. A plan on the **current** guide keeps pace with fees, so its cost rises when the guide does. A plan on a guide **lagged** by a year or more, or frozen at a stated year, pays less, and the gap falls on members.

> [!example]- How much does a one-year lag save this plan? {Example}
> A plan pays 80% of the current guide and has yearly claims of $\$400{,}000$. The guide rose 5% this year. Every dentist charges the current guide.
>
> > [!answer]-
> > - Under last year's guide, covered fees are $1/1.05$ of the current ones.
> > - Claims would be $400{,}000/1.05 = \$380{,}952$, a saving of $\$19{,}048$, or 4.8%.
> > - Members' effective coinsurance rises from 20% to $1 - 0.80/1.05 = 23.8\%$.
> > - The saving is made once. After that, claims still grow with the guide, one year behind.

## Guides by province

Each province's guide is set separately, so a national employer usually pays by the guide of the province where the service is given. Ontario's lists more than 1,400 codes and is voluntary. Alberta went about 20 years without a guide. One was published for 2018, with fees 8.5% below 2016 prices for the most common procedures, and dentists there are still free to set their own.

When two plans coordinate, the CLHIA's Guideline G4 takes the full fee in the province's current guide as the eligible expense, even if one plan pays by an older guide.

> [!trap] Treating the guide as a maximum price
> The guide limits what the plan pays and not what the dentist may charge. A member with "100% coverage" still pays the difference when the dentist charges above it.
