---
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-24
  last_checked_by: agent:validate-v1
  content_hash: sha256:6045e7021441347ca0a2d40f26b380922d1487689327d9fe52102296c652218e
  sources:
    - "CLHIA, Guideline G3, Group Life and Group Health Insurance (2026), sections 2 to 9, sha256:b46dd5b40d8563d3714f1d67fc08ea058cae69056d8670a2e8d6eda440f1cd43 — https://edge.sitecorecloud.io/canadianlif6db0-clhiae7ca-prodc652-d83e/media/Project/CLHIA/CLHIA/Documents/Public/Guidelines/en/2026-G3-Guideline-EN-Public.pdf"
    - "CLHIA, Guideline G4, Coordination of Benefits, sha256:965f5c51321ea5a79b1be2baab85f9844f1e5e68a74399f85145c28fb1ae6491 — https://edge.sitecorecloud.io/canadianlif6db0-clhiae7ca-prodc652-d83e/media/Project/CLHIA/CLHIA/Documents/Public/Guidelines/en/G4.pdf"
    - "CLHIA, Guideline G7, Creditor's Group Insurance, sections 3 to 9, sha256:6a604058d42f8aaad34a28fb01f9a2385d9511004b9a21049e86681ad90c374c — https://edge.sitecorecloud.io/canadianlif6db0-clhiae7ca-prodc652-d83e/media/Project/CLHIA/CLHIA/Documents/Public/Guidelines/en/G7.pdf"
    - "CLHIA, Guideline G16, sha256:54d5223c54bd09202316f6263509a18cb6003f340918c3947469beb136954982 — https://edge.sitecorecloud.io/canadianlif6db0-clhiae7ca-prodc652-d83e/media/Project/CLHIA/CLHIA/Documents/Public/Guidelines/en/G16.pdf"
    - "CLHIA, Guideline G17, sha256:04c5ba407a42055e72e59950735271c41763548658257c9ceb069c252e66eef1 — https://edge.sitecorecloud.io/canadianlif6db0-clhiae7ca-prodc652-d83e/media/Project/CLHIA/CLHIA/Documents/Public/Guidelines/en/G17.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/CLHIA Guidelines.md
---

The **CLHIA Guidelines** are standards of conduct that the Canadian Life and Health Insurance Association, the trade association of life and health insurers, adopts for its member companies. They are not law. Members are expected to follow them, and where a statute differs, the statute wins.

Several bear on [[Group Insurance|group insurance]]:

| Guideline | Subject |
| :--- | :--- |
| G3 | Group life and group health insurance: disclosure, conversion, ending a contract, change of insurer |
| G4 | [[Coordination of Benefits\|Coordination of benefits]] between group plans, insured or not |
| G7 | [[Group Creditor Insurance\|Creditor's group insurance]] |
| G16 | Eligibility for group drug cover in Québec |
| G17 | Coordination of out-of-country and out-of-province medical expenses |

> [!example]- Does Guideline G4 bind an employer that self-insures its dental plan? {Example}
> - The guideline is addressed to the insurers and administrators that belong to the association, and it applies to uninsured plans they administer.
> - It has no legal force over the employer.
> - In practice the plan follows it, because the administrator does, and a plan that did not would pay in the wrong order with every other plan.

## Group life and health insurance

Guideline G3, in its 2026 version, protects the plan member, who is not a party to the contract.

- **Definition of a group.** Group insurance covers a number of plan members under a contract between an insurer and a group policyholder, which is a legal entity.
- **Disclosure.** Members receive a description of their cover, with its exclusions, limits and the circumstances that end it.
- **Conversion.** Outside Québec, a member whose group life cover ends may convert it to an individual policy up to age 65, without evidence of health, by applying within 31 days. The amount is the least of the cover lost, the cover not replaced by another group plan, and $\$200{,}000$.
- **Ending a contract.** Members already disabled keep their disability benefit and their [[Waiver of Premium|waiver of premium]], if the disability is reported within 180 days.
- **Recurrence.** The old insurer also pays when the same disability returns within 14 days for short-term disability and 180 days for long-term.

> [!example]- How much life insurance may this Ontario member convert? {Example}
> A member aged 52 loses $\$350{,}000$ of group life insurance when changing jobs. The new employer's group plan gives $\$180{,}000$.
>
> > [!answer]-
> > - The full amount lost is $\$350{,}000$.
> > - The amount not replaced is $350{,}000 - 180{,}000 = \$170{,}000$.
> > - The cap is $\$200{,}000$.
> > - The least of the three is $\$170{,}000$, and the application must be made within 31 days.

## Change of insurer

G3 calls the new contract a **replacing contract** when it takes effect within 31 days of the end of the old one. No member should lose cover solely because the insurer changed, or because of not being at work that day.

- Everyone insured under the old contract on its last day, and eligible under the new one, is insured under the new one.
- The amount is the lesser of what the new contract provides and what the old one did.
- A member who is off sick on the day of the change claims disability benefits and waiver of premium from the old insurer.
- No one receives the same benefit from both contracts.
- The employer may agree to a different design, so a benefit can still be cut for everyone.

> [!example]- Which insurer pays each claim after this change? {Example}
> An employer moves from Insurer A to Insurer B on 1 January. Ana has been disabled since November. Ben had a back injury last spring, received long-term disability benefits until 1 October, and has the same disability again on 1 March. Chloé is on holiday on 1 January and becomes ill on 10 January.
>
> > [!answer]-
> > - Ana's disability began under A, so A pays her benefit, provided it is reported within 180 days.
> > - Ben's recurrence is five months after he recovered, within 180 days, so A pays.
> > - Chloé is insured by B from 1 January, although she was not at work that day. Her illness began under B, so B pays.

Provincial law sets similar rules. Ontario's *Insurance Act* makes the old insurer liable for a recurrence within six months ([[Uniform Health Insurance Act#Ending and replacing a group contract|section 297]]). Québec's regulation has its own ([[Civil Code of Québec#Conversion and replacement|conversion and replacement in Québec]]).

> [!trap] Quoting the guideline where a statute applies
> The $\$200{,}000$ conversion limit is the guideline's, for Canada outside Québec. In Québec the regulation sets a different limit, and the regulation is law.
