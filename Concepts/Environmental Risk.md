---
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:6226b26e0e8754f246f66296d1a76762242d67f325a21d1a16aa0f5319830c11
  sources:
    - "UNEP FI, Managing environmental, social and governance risks in life & health insurance business (2022), pp.8 and 13-29, heat map pp.17-18, sha256:ca956a5a8b22ccbf78fcf86b3df6ea02568bb6bc34617ce2041b8556a53055c2 — https://www.unepfi.org/wordpress/wp-content/uploads/2022/06/PSI-Life-Health-ESG-Guide.pdf"
    - "IAA, Importance of Climate-Related Risks for Actuaries (2020), pp.2-14, sha256:932f917fcc6438701aceeb66f567bcd8f1099b3e13ad1d857df639ea8b38e900 — https://actuaries.org/app/uploads/2025/04/CRTF_ImportanceClimateRelatedRisksActuaries_FINAL.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Environmental Risk.md
---

An **Environmental Risk** is a risk of loss that comes from the natural environment or from damage to it, such as pollution, extreme weather, the loss of species or the spread of drug-resistant infections. It is the "E" in environmental, social and governance (ESG) risk. [[Climate Risk]] is one part of it.

An environmental risk rarely appears as a loss of its own. It works through risks the insurer already has:

| Existing risk | How the environment can change it |
| --- | --- |
| Underwriting | Heat, polluted air or infection raises deaths, illness and hospital claims |
| Property catastrophe | Storms, floods and wildfires become more frequent or severe |
| Market and credit | Assets lose value when a business is damaged, or when policy moves against it |
| Operational | An office, a data centre or a supplier is shut by an event |
| Legal and reputational | The insurer is criticised or sued over what it insures or invests in |

> [!example]- How would each of these affect a life insurer and an annuity writer? {Example}
> 1. A drug-resistant infection spreads and raises deaths at all ages.
> 2. Air quality improves over twenty years.
>
> > [!answer]-
> > - 1 raises the life insurer's claims, a mortality loss. The annuity writer pays for fewer years, so its longevity risk eases.
> > - 2 does the reverse. Fewer deaths help the life insurer, and longer lives cost the annuity writer more.
> > - An insurer that sells both has a partial offset. It is only partial, because the insured people differ in age and in place.

## Rating environmental risks

A **heat map** rates how much each theme could affect each line of underwriting risk. This extract is from a 2022 guide for life and health insurers by the United Nations Environment Programme's insurance initiative:

| Theme | Mortality | Longevity | Morbidity | Hospitalization |
| --- | --- | --- | --- | --- |
| Resistance to antibiotics | High | High, favourable | High | High |
| Infectious diseases | High | High, favourable | High | High |
| Climate change: extreme events | High | Low, favourable | High | High |
| Climate change: slow changes | Low | Low, favourable | Low | Low |
| Air pollution | Low | Low, favourable | High | High |
| Loss of biodiversity | Low | Low, favourable | Low | Low |

"Favourable" means that the theme could reduce the risk. Each rating is a starting point. An insurer should change it for its own products, regions and policyholders.

## Assessing the impact

1. List the themes that could matter for the insurer's products, assets and locations.
2. Trace each to an existing risk, with the time over which it could act. Some act this year, and others after a decade.
3. Rate them, and pick the few that are material.
4. Test those with [[Scenario Analysis|scenarios]], because past data may not show the change.
5. Assign an owner, and put the result in the [[Risk Profile|risk profile]].

Themes should also be tested together. One can make another worse, as when a flood spreads infection while hospitals are closed.

> [!example]- Which environmental risks matter most for this group? {Example}
> A group owns a property insurer on a hurricane coast, a health insurer in a large inland city, and a pension annuity writer.
>
> - The property insurer: storm damage, this year and every year. Model it with catastrophe models set to the current climate.
> - The health insurer: air pollution and heat, through more illness and hospital stays. The effect is gradual, and prices can be changed yearly.
> - The annuity writer: longer lives if pollution falls, and falling values in a long-dated bond portfolio exposed to carbon-heavy businesses.
> - The group: one severe storm could cause claims, damage assets and close an office at once, so the three can't be assessed only separately.

## Responding

- Set an appetite for environmental risk, and say which activities the insurer won't cover.
- Build the themes into underwriting guidelines and investment rules.
- Give each role a clear task, and a route to escalate a hard case.
- Decide on terms: accept, add conditions or decline.
- Help policyholders reduce the risk, for example by sharing prevention advice.
- Report on progress.

> [!trap] Counting the same loss twice
> A storm loss recorded under both environmental risk and catastrophe risk overstates the total. Treat environmental risk as a cause that changes other risks, and measure the loss once, in the category where it falls.
