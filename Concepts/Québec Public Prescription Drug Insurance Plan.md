---
verification:
  status: verified
  confidence: medium
  last_checked: 2026-12-24
  last_checked_by: agent:validate-v1
  content_hash: sha256:b5d312c5d32dfc997c7b121882b41530af6a68e6f2d893069f9a94ffd073bd1b
  sources:
    - "SOA GH 201-C curated solutions, private drug plans and the RAMQ plan, sha256:6f3c1c5b64fde016c4faa1ae33a9e9c0d955683ee7c5b168226b47ed7c14cd70 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gh-201c-solutions.pdf"
    - "Québec, Act respecting prescription drug insurance (CQLR, c. A-29.01), ss. 15 to 18, 34 to 43, consolidated to 15 October 2026, sha256:bd03498dee9e801d263d1bc5b64838ae7c2b37384d71414562fd5d0e87987ce0 — https://www.legisquebec.gouv.qc.ca/en/document/cs/A-29.01"
    - "Gouvernement du Québec, news release on the 2026-27 rates of the public prescription drug insurance plan — https://www.quebec.ca/nouvelles/actualites/details/ajustement-des-tarifs-pour-les-personnes-couvertes-par-le-regime-public-dassurance-medicaments-71515"
    - "Canadian drug insurance pooling in Québec, Terms and conditions for 2027, sha256:74ef33940db521623ab2cde206fcdc0ea70657acdb3e5399836f7eb8db6e0f70 — https://mutualisation.ca/wp-content/uploads/2026/10/TermsConditions_TC2027_EN_final-1.pdf"
    - "Protecteur du citoyen, Prescription drug insurance: what to do as you approach age 65, sha256:879d92c0346ba5e7f50c1d050ed05a69aa1fba231f9b17d8c206adaf94684981 — https://protecteurducitoyen.qc.ca/en/node/1979"
  open_findings: 0
  open_critical: 0
  log: ".verify/Concepts/Québec Public Prescription Drug Insurance Plan.md"
---

The **Québec Public Prescription Drug Insurance Plan** is the public part of Québec's general drug insurance, which requires every resident to be insured for prescription drugs. Residents who can join a private group plan must do so. The public plan, run by the Régie de l'assurance maladie du Québec (RAMQ), covers the rest, including most people aged 65 and over.

Québec is the only province where drug insurance is compulsory for everyone. The public plan covered 3.9 million people in 2026.

An adult pays a yearly premium that depends on income, through the income tax return, and a share of each purchase. From 1 July 2026 to 30 June 2027:

| Amount | Value |
| :--- | :--- |
| Yearly premium | $\$0$ to $\$789$ |
| Monthly deductible | $\$21.25$ |
| Coinsurance paid by the person | 30% |
| Most a person pays in a month | $\$105.25$ |

Purchases in a month that cost $X$, above the deductible $D$, cost the person

> $$\min\big(D + 0.30\,(X - D),\ 105.25\big)$$

> [!example]- What does this person pay for a month's drugs in 2026–27? {Example}
> A person on the public plan buys a $\$150$ drug on 3 October, and one costing $\$400$ on 20 October.
>
> > [!answer]-
> > - The first purchase costs $21.25 + 0.30(150 - 21.25) = \$59.88$.
> > - The deductible is met, so the second would cost $0.30 \times 400 = \$120$.
> > - The month's total would be $\$179.88$, above the maximum of $\$105.25$.
> > - The person pays $105.25 - 59.88 = \$45.37$ for the second drug, and nothing more in October.

## What private plans must do

The law makes drug insurance a [[Employee Benefit Plan|benefit]] that a Québec group plan has to provide.

- An employer that offers accident, sickness or disability insurance to a group must offer drug insurance too, at least as good as the public plan's basic cover.
- An eligible employee must join, unless covered by another group plan, and must insure a spouse and children who have no other group plan.
- An insurer can't refuse an eligible person because of age, sex or health.
- The rules apply to self-insured plans as well as to insured ones.

At 65, a person is moved to the public plan automatically. Someone who can still belong to a group plan may keep the private cover instead, or use the group plan to add to the public one, if the group plan allows it.

> [!example]- May this Québec employer drop its drug benefit to save money? {Example}
> An employer offers disability, dental and drug insurance to 80 employees, and wants to keep only disability and dental.
>
> > [!answer]-
> > - Disability insurance for a group brings with it the duty to provide at least the basic drug cover, so the drug benefit can't be dropped while disability insurance is kept.
> > - The employer can reduce the drug plan toward the public plan's basic level.
> > - If it ended all accident, sickness and disability benefits, the employees would join the public plan and pay its premium.

## Pooling of large claims

Because no one can be refused, one very costly drug could make a small group's insurance unaffordable. All insurers and administrators of private plans in Québec must therefore share large claims, through a pool run by the Québec Drug Insurance Pooling Corporation. For each certificate, claims above a threshold go to the pool, in return for a yearly charge. The terms for 2027 include:

| Certificates in the group | Threshold | Yearly charge without dependants | With dependants |
| :--- | ---: | ---: | ---: |
| Fewer than 20 | $\$10{,}000$ | $\$300$ | $\$957$ |
| 40 to 74 | $\$20{,}000$ | $\$192$ | $\$614$ |
| 250 to 749 | $\$90{,}000$ | $\$71$ | $\$255$ |

Groups of 6,000 or more are outside the compulsory scale.

> [!example]- What does pooling do for this group in 2027? {Example}
> A group has 50 certificates, 30 of them with dependants. One certificate has drug claims of $\$75{,}000$.
>
> > [!answer]-
> > - The threshold for 40 to 74 certificates is $\$20{,}000$, so the pool takes $75{,}000 - 20{,}000 = \$55{,}000$.
> > - The group's charge is $30 \times 614 + 20 \times 192 = \$22{,}260$.
> > - Without the pool, that one claim would add $\$55{,}000$ to the experience used for the group's renewal, and it would return every year the drug was taken.

## RAMQ data as an experience source

RAMQ pays claims for the whole public plan, so its published drug statistics rest on a very large and stable population. That makes them useful for seeing which drugs are growing, how fast a new drug is taken up, and what a change in the list of covered drugs does to use.

They fit a private group plan poorly as a source of claim costs:

- **People.** Members of the public plan are those with no group plan, people receiving social assistance, and most residents aged 65 and over. A group plan covers workers and their families.
- **Drugs covered.** The public list and its rules on authorization differ from a private formulary.
- **Cost sharing.** The public deductible and monthly maximum differ from a private plan's.
- **Region.** The data describe Québec only.
- **Purpose.** They are collected to run and report on a public program, with no split by employer, occupation or plan design.

> [!example]- Should an insurer use RAMQ's cost per person as its drug rate for a Québec employer? {Example}
> - No. Most people aged 65 and over are in the public plan, so its cost per person is that of an older population.
> - The rate should come from the employer's own claims and the insurer's Québec book.
> - RAMQ's data can support the trend for one class of drugs, after comparing ages and what each plan covers.

> [!trap] Letting an employee choose the public plan
> A person with access to a group plan can't join the public plan because its premium is lower. The public plan is for those with no group plan.
