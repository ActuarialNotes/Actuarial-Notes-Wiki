---
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-24
  last_checked_by: agent:validate-v1
  content_hash: sha256:22f8895c6106e204a29a4ec4dad834126445c246016c14b481d2ae95abcc3c0d
  sources:
    - "Herget and Sandberg, Regulatory Risk and North American Insurance Organizations (CAS/CIA/SOA, Aug 2014), pp. 3, 34, 43-44, sha256:66d55125fa655be635c35ff2cdd3202cc25609a3abfd1801c0a1515e0f92774d — https://www.soa.org/globalassets/assets/files/research/research-2014-reg-risk.pdf"
    - "CIA, Financial Condition Testing educational note (Aug 2025), Appendix B, p. 56, sha256:a7000684b226d0bc23a50fb6fa1e4193da8ebfa05ea0aea619df186acb3aa3f8 — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=623006&fid=623007"
    - "OSFI, Minimum Capital Test guideline (2026), supervisory target, sha256:c9e2f9936a1a923ae85542d3be934bef36fa8f2aa45e80d11f70893d45596093 — https://www.osfi-bsif.gc.ca/en/guidance/guidance-library/minimum-capital-test-guideline-2026"
    - "CIA, Financial Condition Testing (August 27, 2025), Appendix A, section 9, Government and political issues risk, sha256:a7000684b226d0bc23a50fb6fa1e4193da8ebfa05ea0aea619df186acb3aa3f8 — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=623006&fid=623007"
    - "OSFI, Life Insurance Capital Adequacy Test (2025), section 1.2, sha256:901e740a15c357e16cbcd20b6b113bf9b8d74c5f14c5ab4b9174f6f4f454c75f — https://www.osfi-bsif.gc.ca/en/guidance/guidance-library/life-insurance-capital-adequacy-test-2025-chapter-1-overview-general-requirements"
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

## Sources for a life insurer

- **Capital.** The [[LICAT]], or an insurer's target under it, changes.
- **Tax.** Premium tax, or the tax treatment of a policyholder's savings, changes. New limits on registered retirement savings plans would reduce sales directly.
- **Competition.** A change to the Bank Act lets others into the market.
- **Investments.** The use of derivatives is restricted, which weakens the insurer's hedges.
- **Underwriting.** The information that may be used to select applicants is restricted.
- **Public plans.** A public drug plan replaces cover that group plans sell.
- **Distribution.** A law restricts a sales channel.

These come from the list in the CIA's guidance on financial condition testing. A change can apply to policies already sold. When their premiums are guaranteed, the insurer can't pass the cost on.

> [!example]- What does an 8% rise in the LICAT requirement do to this insurer? {Example}
> A life insurer has $\$1{,}300$ million of capital resources in the Total Ratio and a [[Base Solvency Buffer]] of $\$1{,}000$ million. Its internal target is 125%, and OSFI's supervisory target is 100%.
>
> > [!answer]-
> > - Before the change, the ratio is $1{,}300/1{,}000 = 130\%$.
> > - After it, the ratio is $1{,}300/1{,}080 = 120.4\%$, below the insurer's own target and above OSFI's.
> > - Returning to 125% takes $1.25(1{,}080) - 1{,}300 = \$50$ million of capital, or a smaller buffer through [[Reinsurance|reinsurance]] or a change of assets.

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
