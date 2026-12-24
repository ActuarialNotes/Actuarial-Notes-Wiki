---
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-24
  last_checked_by: agent:validate-v1
  content_hash: sha256:69e40a875cbb170c62d24330cc61c59353d6bb8e795150aa33c9f9f865c049ae
  sources:
    - "Québec, Civil Code of Québec, articles 2389 to 2628, consolidated to 15 October 2026, sha256:3d1afcc100686b41fcab8b65de82099cad8e0235e5c6ce1283c89521b5a2a895 — https://www.legisquebec.gouv.qc.ca/en/document/cs/CCQ-1991"
    - "Québec, Regulation under the Insurers Act (CQLR, c. A-32.1, r. 1), sections 59 to 85, consolidated to 1 September 2026, sha256:260414b8993d7094cae878b78d68d8124f1db7d4a55ea4f2a671416a1be385d1 — https://www.legisquebec.gouv.qc.ca/en/document/cr/A-32.1,%20r.%201"
  open_findings: 1
  open_critical: 0
  log: ".verify/Concepts/Civil Code of Québec.md"
---

The **Civil Code of Québec** is the statute that sets out Québec's general private law, including the law of insurance contracts, in articles that apply directly to every contract of the kind they describe. Québec is the only province whose private law is a civil code. The others use common law with insurance statutes ([[Uniform Life Insurance Act]], [[Uniform Health Insurance Act]]).

Articles 2389 to 2628 cover insurance. The rules on insurance of persons, which includes life, accident and sickness insurance, are largely mandatory: under article 2414, a clause that gives the policyholder, the insured, a participant or a beneficiary fewer rights than the chapter does is null.

> [!example]- A disability policy never defines disability. What does a Québec participant have to show? {Example}
> - Article 2416 requires the insurer to state the nature and extent of the disability covered, clearly and under a heading.
> - If it does not, the disability insured against is the inability to carry on one's usual occupation.
> - The participant has to show only that, even if the insurer meant to cover inability to do any work.

## Group insurance

- **What it is.** Group insurance of persons covers, under a master policy, the participants in a specified group and, in some cases, their families or dependants (article 2392).
- **Policy and certificate.** The insurer issues the policy to the client and gives the client certificates to distribute. A participant may see the policy, and may rely on the policy or the certificate when they differ (2401).
- **Exclusions.** An insurer may rely only on exclusions and reductions clearly indicated under an appropriate heading (2404).
- **Pre-existing conditions.** A condition the participant did not disclose can be excluded by a general clause only if it appears in the first two years. A disclosed one has to be excluded by name (2417).
- **Misrepresentation.** A participant's misstatement affects only the insurance of the people concerned (2423). Without fraud, it can't void insurance that has been in force for two years, except for a disability that begins within those two years (2424).
- **Suicide.** An exclusion for suicide has no effect after two years of uninterrupted insurance (2441).

| Time limit | Rule |
| :--- | :--- |
| Late life premium | 30 days of grace (2427) |
| Cancelling accident and sickness insurance for non-payment | 15 days' written notice (2430) |
| Notice of an accident or sickness claim | 30 days, with information within 90 days, and at most a year if it was impossible to act sooner (2435) |
| Payment by the insurer | 30 days after the proof is received, or 60 days for accident and sickness insurance unless it covers loss of income (2436) |

## Beneficiaries

A policyholder or participant names a beneficiary in the policy or another writing, which may be a will. The rule most different from the rest of Canada is article 2449. A married or civil-union spouse named in a writing other than a will is an **irrevocable** beneficiary, unless the designation says otherwise. Anyone else is revocable unless the designation says otherwise.

Divorce, or the dissolution of a civil union, ends the designation of the spouse (2459). A separation does not, although the court may end the designation or make it revocable when it grants one. The full comparison is in [[Beneficiary Designation]].

> [!example]- Can this participant change her beneficiary? {Example}
> A participant in Québec named her husband as beneficiary on a group life form, with no other words. They are separated but not divorced. She wants to name her daughter.
>
> > [!answer]-
> > - The form is a writing other than a will, and the beneficiary is a married spouse, so the designation is irrevocable (article 2449).
> > - Separation is not divorce, so the designation has not lapsed unless a court said so.
> > - She needs her husband's consent. After a divorce the designation would fall by itself, and she could name her daughter.

## Conversion and replacement

A regulation under Québec's insurance legislation, amended in 2009, adds rules for group contracts that insurers must follow.

- A participant who leaves the group before 65 may convert life cover within 31 days, without evidence of health. The individual policy may be for at least $\$10{,}000$ and at most the lesser of the cover lost and $\$400{,}000$.
- When a contract replaces another within 31 days, the new insurer can't refuse anyone for a pre-existing condition that the old contract did not exclude, or for not being at work.
- The end of a contract doesn't end the insurer's duty to pay for events and disabilities that happened before it.

> [!trap] Applying common-law beneficiary rules in Québec
> Elsewhere in Canada a designation of a spouse can be changed freely unless it was made irrevocable. In Québec the silence works the other way for a married or civil-union spouse.
