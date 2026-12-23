---
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-chk-pc-new3
  content_hash: sha256:00c7d2ef8da948050a0d92af7421b6f76fe5dc1ee09fe740a0010d70014c1d3f
  sources:
    - "Herget and Sandberg, Regulatory Risk and North American Insurance Organizations (CAS/CIA/SOA, Aug 2014), pp. 3, 34, 43-44, sha256:66d55125fa655be635c35ff2cdd3202cc25609a3abfd1801c0a1515e0f92774d — https://www.soa.org/globalassets/assets/files/research/research-2014-reg-risk.pdf"
    - "CIA, Financial Condition Testing educational note (Aug 2025), Appendix B, p. 56, sha256:a7000684b226d0bc23a50fb6fa1e4193da8ebfa05ea0aea619df186acb3aa3f8 — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=623006&fid=623007"
    - "OSFI, Minimum Capital Test guideline (2026), supervisory target, sha256:c9e2f9936a1a923ae85542d3be934bef36fa8f2aa45e80d11f70893d45596093 — https://www.osfi-bsif.gc.ca/en/guidance/guidance-library/minimum-capital-test-guideline-2026"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Regulatory Risk.md
---

**Regulatory Risk** is the risk that a law or regulation, a change in one, or a failure to comply with one keeps an insurer from meeting its objectives. In their 2014 report for the CAS, CIA and SOA, Herget and Sandberg count both the intended and the unintended results of regulation, and see regulators as facing the risk too.

It has two sides:

| Side | What goes wrong | Example |
| --- | --- | --- |
| **Compliance** | The insurer breaks a rule that is in force | An insurer charges a rate that its regulator has not approved |
| **Change** | The rules move, or are read differently | A new capital formula raises the capital an insurer must hold |

Herget and Sandberg say it may be treated as an operational or a strategic risk. The first side sits closer to [[Operational Risk|operational risk]] and the second to strategy.

## Sources for a P&C insurer

- **Rates and products.** A filing is refused or delayed, or a rating variable is banned ([[Rate Regulation]]).
- **Coverage.** A law changes the benefits a policy must provide, such as automobile accident benefits.
- **Capital.** The [[MCT]] or its supervisory target changes.
- **Accounting and tax.** A new accounting basis changes when profit appears.
- **Several regulators.** Provinces, or countries, ask for different things.
- **Exit.** A regulator may not let an insurer leave a market.

Most changes come slowly, which gives an insurer time to respond. The CIA's guidance on [[FCT|financial condition testing]] warns that some arrive quickly, without warning or with retroactive effect.

> [!example]- What does a 12% rise in required capital do to this insurer? {Example}
> The insurer has $\$370$ million of capital available and minimum capital required of $\$200$ million. Its internal MCT target is 185%, and OSFI's supervisory target is 150%. A rule change raises the minimum capital required by 12%.
>
> > [!answer]-
> > - Before the change, the ratio is $370/200 = 185\%$, exactly on target.
> > - After it, the requirement is $200(1.12) = \$224$ million and the ratio is $370/224 = 165\%$.
> > - That is above the supervisory target and below the insurer's own.
> > - Returning to 185% takes $1.85(224) - 370 = \$44.4$ million of new capital, or a cut in required capital back to $\$200$ million.

## Managing it

Herget and Sandberg describe a set of functions that insurers use together: a compliance function, internal audit, government relations, and work through trade and professional bodies. In practice an insurer:

1. keeps a list of the rules that apply and who answers for each
2. follows proposals and comments on them early
3. tests a proposed change in its [[Stress Testing|stress tests]] and [[ORSA]]
4. keeps a capital buffer and a spread of business, so that one decision does not decide its future.

> [!example]- Is each of these a compliance failure or a change in the rules? {Example}
> 1. A province shortens the time an insurer has to pay an accident benefit claim.
> 2. An insurer uses a rate before the regulator has approved it.
> 3. OSFI changes the credit risk factor for a class of reinsurance recoverable.
>
> > [!answer]-
> > - 1: a change in the rules. It becomes a compliance failure if the insurer keeps its old timetable.
> > - 2: a compliance failure.
> > - 3: a change in the rules, which acts through capital.

[[Political Risk]] is the wider risk that governments and politics act on the insurer. A new regulation is often how it arrives.
