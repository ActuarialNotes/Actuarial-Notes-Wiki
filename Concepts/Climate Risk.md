---
verification:
  status: in_review
  confidence: null
  last_checked: 2026-12-24
  last_checked_by: agent:validate-v1
  content_hash: sha256:e6529041ca4711a47620fc8351a7a235b764a2e38dcd129bfcd4f813edf92963
  sources:
    - "CIA, Financial Condition Testing (August 27, 2025), Appendix A, Climate-related risks, sha256:a7000684b226d0bc23a50fb6fa1e4193da8ebfa05ea0aea619df186acb3aa3f8 — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=623006&fid=623007"
    - "OSFI, Guideline B-15: Climate Risk Management, definitions of climate-related risks, sha256:a2ba55a784ec343f15c53d0b65ed4f1ba8c82f8638f6d1f0633c317092b0e53b — https://www.osfi-bsif.gc.ca/en/guidance/guidance-library/climate-risk-management"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Climate Risk.md
---

![[Media/Figures/Climate_Risk.svg|340]]

**Climate Risk** is the risk to an insurer from climate change, in two forms: **physical risk**, from more frequent and severe weather events damaging insured property and the insurer's own assets, and **transition risk**, from losses arising in the shift to a low-carbon economy through policy, technology, litigation and changing preferences. [[OSFI]]'s Guideline B-15 makes it a prudential matter, not a corporate social responsibility one.

Each form divides further:

- **Physical risk**
  - *Acute*: individual events such as [[Flood Insurance|flood]], wildfire, hail and windstorm.
  - *Chronic*: gradual shifts in sea level, temperature and precipitation regimes, and permafrost.
- **Transition risk**
  - *Investments*: carbon-intensive assets losing value.
  - *Liability underwriting*: directors' and officers' and professional liability exposure to climate litigation.
  - *Business model*: declining demand for coverage of activities being phased out.

Canadian insured catastrophe losses have risen by an order of magnitude over recent decades, and flood and wildfire dominate them.

## Non-stationarity

Ratemaking and catastrophe models assume the past is a guide to the future. If the hazard itself is changing, historical experience is a biased estimator of future cost, and a "$1$-in-$100$" return period read from the past no longer holds. This is the most important technical point on the topic.

> [!example]- Should this pricing actuary project the $9\%$ trend forward? {Example}
> An insurer's water damage and flood loss costs per exposure have risen an average of $9\%$ a year over ten years. Three of those years contained a major flood event. The pricing actuary proposes projecting the $9\%$ forward for the next three years.
>
> > [!answer]-
> > - The $9\%$ mixes four effects: ordinary inflation in repair costs, change in exposure (more finished basements, more expensive contents, more building in exposed locations), event randomness and genuine change in the hazard.
> > - Inflation and exposure change are persistent and projectable, but exposure change belongs in the exposure base, not the hazard.
> > - Event randomness is not projectable at all. If much of the $9\%$ is three unlucky years, projecting it forward overprices.
> > - Hazard change is persistent. If much of the $9\%$ is hazard change, the history understates what is coming and even $9\%$ underprices.
> > - The two errors point in opposite directions, and one blended trend cannot tell them apart, so the projection should not be used as proposed.
> > - Instead, separate attritional from catastrophe experience and model catastrophe losses with a model calibrated to the current climate, normalise historical losses to current exposure before fitting a trend, and use forward-looking hazard science for the hazard change.
> > - Test the sensitivity, put the range in front of the pricing committee and in the [[ORSA]], and state the uncertainty in the report, as the [[Standards of Practice]] require.

## OSFI Guideline B-15

OSFI's Guideline B-15 expects:

1. Governance and accountability for climate risk at board level.
2. Climate risk integrated into the risk management framework and the [[ORSA]].
3. Scenario analysis using specified transition and physical pathways.
4. Disclosure aligned with international frameworks.

OSFI has also run standardised climate scenario exercises across the industry. The IAA and the CIA have both published on the actuary's role. Climate belongs in pricing, reserving, catastrophe modelling, capital, investment and disclosure, and within the [[Appointed Actuary]]'s remit.

## Climate risk at a life insurer

A life insurer's largest exposure may be on its assets, since it holds long bonds and mortgages against long liabilities. The risks take three forms:

| Form | How it reaches a life insurer |
| --- | --- |
| [[Physical Risk]] | Higher mortality and morbidity, damaged property behind mortgages, damaged offices |
| [[Transition Risk]] | Bonds and shares of carbon-intensive companies lose value, or their issuers default |
| [[Climate Liability Risk]] | The insurer or its directors are sued over how they managed or described climate risk |

### The actuary's role

The CIA's guidance on [[FCT|financial condition testing]] says that climate can be a risk category of its own or the theme of an integrated scenario. The actuary:

1. decides which effects are plausible for this insurer, such as higher mortality, more lapses, lower sales, credit losses and damage to operations
2. judges when physical and transition effects would arrive, and how large they would be
3. chooses a forecast period long enough to include most of the scenario's effect
4. considers actions, such as a change of asset mix, of regions or of products
5. explains the uncertainty to the board.

> [!example]- Is a five-year forecast long enough for these two scenarios? {Example}
> 1. A carbon price is announced, and the bonds of energy producers lose 15% of their value within a year.
> 2. Average summer temperatures rise, and deaths increase slowly over 30 years.
>
> > [!answer]-
> > - 1: yes. Most of the loss arrives in the first year.
> > - 2: no. Five years would show a small part of the effect. The actuary could extend the forecast, or test the change in the liabilities if the mortality assumption were revised at once for the whole trend.

## Insurability

Rising hazard can make coverage unaffordable or unwritable in the most exposed locations, the [[Flood Insurance|flood insurance]] problem generalised. The policy response has the same three options: risk-based pricing, explicit subsidy, or a coverage gap absorbed by [[Disaster Financial Assistance Arrangements|government assistance]].

> [!trap] Reading a return period off past experience
> A "$1$-in-$100$" event estimated from history assumes the hazard is stationary. Under a changing climate, calibrate catastrophe models to the current climate rather than to the insurer's own event history.
