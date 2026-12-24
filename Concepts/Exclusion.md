---
aliases:
  - Exclusions
  - Policy Exclusion
  - Market Exclusion
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-24
  last_checked_by: agent:validate-v1
  content_hash: sha256:32e759352b56c4778f2cfe05a568bbf76c3b6d8abed4d55c73b96080fc29a20c
  sources:
    - "ISO Homeowners 3 Special Form HO 00 03 05 11, Section I Exclusions, A.3 Water, sha256:327bfafeb851d314170233bed729ffddc9a4dec97a8cfe089bf73f2611bf2685 — https://www.munichre.com/content/dam/munichre/mram/content-pieces/pdfs/binding-autorities-clauses/high-value-homes/HO-00-03-05-11-Homeowners-3_Special-form.pdf"
    - "Insurance Bureau of Canada, The State of the Flood Insurance Market in Canada (July 2026), section 3 and Appendix, sha256:062134a9c208eadf2e851f3de58e66c142c75f42991228ef9a0583eb3030c184 — https://a.storyblok.com/f/339220/x/f5b2130423/the-state-of-the-flood-insurance-market-in-canada-july-2026.pdf"
    - "Bourdeau-Brien et al., Designing Flood Insurance to Maximize Public Benefits in High-Risk Areas, Risk Analysis (2026), section 4 — https://onlinelibrary.wiley.com/doi/10.1111/risa.70305"
    - "Halifax Regional Municipality, group benefits booklet, long-term disability exclusions and pre-existing conditions, sha256:a1f2fd23858cb669119872e16a0b0de880ac170d1eb615d84cdebcf401c9d452 — https://cdn.halifax.ca/media/77146"
    - "Treasury Board of Canada Secretariat, Public Service Management Insurance Plan executive plan booklet — https://www.canada.ca/en/treasury-board-secretariat/services/benefit-plans/management-insurance-plan/public-service-management-insurance-plan-executive-plan-booklet.html"
    - "Québec, Civil Code of Québec, articles 2389 to 2628, consolidated to 15 October 2026, sha256:3d1afcc100686b41fcab8b65de82099cad8e0235e5c6ce1283c89521b5a2a895 — https://www.legisquebec.gouv.qc.ca/en/document/cs/CCQ-1991"
    - "Ontario Human Rights Commission, Human rights issues in insurance, case summaries: Brooks v. Canada Safeway Ltd., sha256:bc3c78307fab44f58335e5594ac5d3471b352f2967dc5de0c6414571d03c499e — https://www.ohrc.on.ca/en/discussion-paper-human-rights-issues-insurance/case-summaries"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Exclusion.md
---

An **Exclusion** is a provision of an insurance policy that removes a cause of loss, a kind of property or a kind of loss from the coverage the policy would otherwise give. Coverage taken out by an exclusion can be given back by an [[Endorsement|endorsement]].

The water exclusion of the [[HO-3 Section I Perils Insured Against and Exclusions|HO-3]] removes:

1. Flood, surface water, waves, tides, storm surge and overflow of a body of water.
2. Water that backs up through sewers or drains or overflows from a sump.
3. Water below the ground surface.
4. Waterborne material, including release from a dam or levee.

Direct loss by fire, explosion or theft that results from water is covered. Water escaping from the house's own plumbing is covered.

> [!example]- Heavy rain makes the city sewer back up into an HO-3 insured's basement. Is the damage covered? {Example}
> - Water that backs up through sewers or drains is part of the water exclusion.
> - The damage is excluded under the HO-3 as written.
> - A water back-up endorsement, [[Sewer Backup Coverage|sewer backup coverage]], adds the coverage back.

## Exclusions in Canadian flood coverage

In Canada, overland flood and sewer backup are optional add-ons to home insurance, according to [[The State of the Flood Insurance Market in Canada (IBC - 2026)|IBC's 2026 report on the flood insurance market]]. Overland flood insurance covers damage from excessive rainfall or snowmelt, and from lakes, rivers and other freshwater sources overflowing and entering the home. Some insurers may exclude coastal flooding from this definition. IBC's flood survey counts seepage and groundwater as flood only where they apply, and leaves out damage caused by sewer back-ups.

## Exclusion as a program design element

A public flood insurance program can also exclude households from the market. [[Designing Flood Insurance to Maximize Public Benefits in High-Risk Areas (Bourdeau-Brien et al. - 2026)|Bourdeau-Brien and co-authors]] treat exclusions as a design element beside deductibles, coverage limits, subsidies and premium caps. Deductibles, limits and exclusions improve [[Insurance Affordability|affordability]] but reduce the adequacy of compensation and participation.

Their recommended scenario excludes households whose premium is more than 3.5% of after-tax household income. That is 13,600 households in their data, and they recommend a market exclusion for this highest-risk group.

> [!example]- A household has after-tax income of $60,000 and a flood premium of $2,400. Is it excluded under the 3.5% rule? {Example}
> - The premium-to-income ratio is $2{,}400 / 60{,}000 = 4.0\%$.
> - $4.0\%$ is above the $3.5\%$ threshold.
> - The household is excluded from the market under this scenario.

## Exclusions in group benefits

A Canadian [[Group Insurance|group insurance]] plan excludes losses that another program pays for, that the insured controls, or that the plan was not priced to cover.

| Exclusion | Reason |
| :--- | :--- |
| Services covered by the [[Provincial Health Plan\|provincial plan]], and injuries covered by [[Workers Compensation Insurance\|workers' compensation]] | A public program already pays |
| Self-inflicted injury, and loss while committing a crime | The insured controls the event |
| War and similar events | Many members could be hurt at once |
| Cosmetic services | They are not medically necessary |
| Disability from a condition treated shortly before cover began | It limits [[Adverse Selection\|adverse selection]] |

The law limits what can be excluded. An exclusion has to be set out clearly under a heading in Québec, and a [[Human Rights Legislation|human rights statute]] overrides one that discriminates, such as an exclusion for pregnancy.

> [!trap] Reading "flood" as one coverage
> A home policy can cover sewer backup and still exclude overland flood, and an overland flood product can still exclude coastal flooding. Read each exclusion and each add-on's definition before saying a water loss is covered.
