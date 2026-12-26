---
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-24
  last_checked_by: agent:validate-v1
  content_hash: sha256:bb932f2a0f3fb70ff958eba1f2e3a91f9ce8e938b8b1f767d7e6ec6df180e790
  sources:
    - "Ontario, Insurance Act, R.S.O. 1990, c. I.8, Part V (ss. 171-223) and Part VII (ss. 290-329), consolidation from 30 November 2026, sha256:0c74a6d1b0b16e041b47f39b392759c59df0a1be559a9aed9406d5fbd110663d — https://www.ontario.ca/laws/docs/90i08_e.doc"
    - "Québec, Civil Code of Québec, articles 2389 to 2628, consolidated to 15 October 2026, sha256:3d1afcc100686b41fcab8b65de82099cad8e0235e5c6ce1283c89521b5a2a895 — https://www.legisquebec.gouv.qc.ca/en/document/cs/CCQ-1991"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Uniform Life Insurance Act.md
---

The **Uniform Life Insurance Act** is the common text on which Canada's common-law provinces base the life insurance part of their insurance acts, so that a life insurance contract is governed by nearly the same rules in each of them. It is a model and not itself law. Québec's rules are in the [[Civil Code of Québec]].

In Ontario the rules are Part V of the *Insurance Act*, whose sections are used here. Provinces adopt changes at different times, so an answer for one province should be checked against its own act.

| Subject | Rule in Ontario |
| :--- | :--- |
| Late premium | 30 days of grace, during which the insurance stays in force (s. 182) |
| Misrepresentation | Not a reason to void the insurance after two years, unless there is fraud (s. 184) |
| Misstated age | Does not void the contract. The amount or terms are adjusted (s. 187 for group) |
| Suicide | A promise to pay on suicide is enforceable, and the contract may exclude it for a period (s. 188) |
| Beneficiary | Named in the contract or a declaration, and revocable unless made irrevocable (ss. 190, 191) |
| Creditors | Money payable to a named beneficiary is outside the estate (s. 196) |

> [!example]- A policyholder hid a heart condition when applying and died 30 months later in an accident. Can the insurer refuse the claim? {Example}
> - The insurance had been in effect for more than two years during the insured's life, so a misrepresentation no longer makes it voidable, in the absence of fraud.
> - The insurer has to prove fraud, meaning that the applicant knew the answer was false or did not care, to void the insurance.
> - The cause of death doesn't matter. If death had come after 18 months, a material non-disclosure would have been enough.

## Group life insurance

The Act treats a group contract differently in several ways.

- **Definition.** The lives of a number of people are insured severally, under a single contract between an insurer and an employer or other person. Creditor's group insurance and family insurance are defined apart.
- **Policy contents.** The policy states how the members and amounts are determined, the grace period, and any limit on naming a beneficiary (s. 176).
- **Certificate.** The insurer issues a certificate for delivery to each member. It gives the amount of insurance, when it ends and what rights the member then has (s. 177).
- **Misrepresentation.** One member's false answer never voids the whole contract. The insurer may void that member's insurance, only for evidence of insurability that it asked for, and only within two years (s. 184(3)).
- **Disability benefits.** The two-year rule doesn't protect a [[Waiver of Premium|disability provision]] in a life contract, so the insurer may contest that part later.

> [!example]- What can this group insurer do about a member's false health answers? {Example}
> A member of an Ontario group plan had $\$100{,}000$ of basic life insurance with no health questions. Fourteen months ago he applied for a further $\$200{,}000$, and gave a false answer about cancer treatment. He has died.
>
> > [!answer]-
> > - The basic $\$100{,}000$ was issued without evidence of insurability, so it is not affected and is paid.
> > - The further $\$200{,}000$ was based on evidence the insurer asked for, and has been in effect for less than two years. The insurer may void it.
> > - The other members' insurance and the group contract are untouched.

## Main differences between provinces

- Québec does not use the uniform text. Its rules on [[Beneficiary Designation|naming a spouse]] and on divorce lead to different results.
- Time limits for suing the insurer differ. Ontario's policies refer to its *Limitations Act, 2002*, and other provinces set a period in the insurance act.
- An act may be amended in one province years before the others.

> [!trap] Applying the two-year rule to age
> A misstated age is not a misrepresentation that can be cured by time. It can be corrected at any point, even after two years, by adjusting the insurance.
