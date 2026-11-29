---
verification:
  status: unverified
  confidence: null
  last_checked: null
  last_checked_by: null
  content_hash: sha256:86312ccfc876bf0866338b0a5e27a0c16a72c6a2d553a6192d569e71f20a39f9
  sources: []
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Catastrophe Modelling Framework.md
---

A **Catastrophe Modelling Framework** is the set of modules a [[Catastrophe Modelling|catastrophe model]] is built from, run in sequence so that each passes its results to the next. The four modules, under the names the CAS's examiners accept for each, are:

1. **Hazard** (or event). Where events occur, how often, and how intense each is at every location.
2. **Inventory** (or exposure). The properties at risk and their characteristics.
3. **Vulnerability** (or damage). How a property at a location responds to the hazard, as a damage ratio.
4. **Loss** (or financial). The insured loss after the policy terms are applied.

The hazard and vulnerability modules could each be considered a model in its own right. The hazard at a location is the same whatever property stands there, and the vulnerability module turns it into damage to the property that is actually there.

> [!example]- A new construction technique should reduce hurricane wind damage to buildings. Which modules must change to reflect it? {Example}
> - The vulnerability module must change, because the technique changes how susceptible a building is to damage at a given wind speed.
> - The inventory module must change too, so that the buildings in the portfolio built with the technique are identified as such.
> - The hazard module is unchanged, since the technique does not change the hurricanes themselves.

## The event set

The model first generates a stochastic event set, a database of simulated events. Each event has a probability of occurrence, called its event rate, and the geographic area it affects. The vendors of catastrophe models create and fix this set, and it is run the same way each time the model is operated. Results can therefore be compared between risks and between companies using the same model. The set is only a subset of the possible outcomes, so the events in the extreme tail carry more uncertainty.

## Hazard module

Each event is tagged with the parameters of its hazard. For a hurricane these might be the landfall location, the direction of travel, the peak wind speeds and the central pressure. For an earthquake they are normally the epicentre and the magnitude. The module combines these with the features of each location, such as surface roughness for windstorm or soil type for earthquake, to give the hazard at every location in the event's footprint. The footprint is the spatial pattern of the event's intensity, such as the peak wind speed at each location for a hurricane.

## Inventory module

The inventory is the risks the model is run against, with their insurance policy terms. The two essential facts about each risk are its geo-location and its insured value. A property can also carry primary characteristics, such as construction type and year built, and secondary characteristics, such as roof type. Some models geocode locations from addresses, and estimate the characteristics that are unknown.

## Vulnerability module

The vulnerability module holds a set of vulnerability curves, derived from engineering studies or past experience. The curve for a risk is chosen by its primary characteristics, and its secondary characteristics make minor modifications to it. For an earthquake, peak ground acceleration is often the most important factor, and the expected damage rises as it rises. The result is a mean damage ratio, the expected loss as a percentage of the property's value at that hazard level. The uncertainty around it is [[Catastrophe Model Output#Secondary uncertainty and model uncertainty|secondary uncertainty]], often expressed as a standard deviation or a coefficient of variation.

## Loss module

The loss module starts from the ground-up loss at each location, the damage ratio times the value. It then accumulates through the location's terms, then the policy's, then the programme's, applying the [[Deductible|deductibles]], [[Policy Limit|limits]] and other conditions at each stage. Its output is an [[Catastrophe Model Output#Event and year loss tables|event loss table]], the loss from each event, from which the [[Catastrophe Model Output#Exceedance probability curves|exceedance probability curves]] are built.

> [!example]- What is the ground-up loss and the insured loss to this house from the event? {Example}
> A house insured for $\$400{,}000$ has a deductible of $\$10{,}000$. For a hurricane in the event set, the vulnerability module gives it a mean damage ratio of $15\%$.
>
> > [!answer]-
> > - The ground-up loss is $0.15 \times 400{,}000 = \$60{,}000$.
> > - The deductible is applied, so the insured loss is $60{,}000 - 10{,}000 = \$50{,}000$.
> > - This is below the $\$400{,}000$ limit, so the limit does not apply.
> > - The $\$50{,}000$ is this house's loss for the event in the event loss table.

## Uncertainty in each module

Every module carries both kinds of [[Catastrophe Modelling#Uncertainty in catastrophe models|uncertainty]]. Epistemic uncertainty comes from a lack of data or knowledge and can be reduced, for example missing building characteristics in the inventory module. Aleatory uncertainty is inherent randomness and cannot be reduced, for example the randomness in where a hurricane will hit in the hazard module.

> [!trap] Describing a module under the wrong name
> Testing how buildings respond to a hazard is the vulnerability module, not the loss module. The loss module only applies policy terms to the damage. Name each module and say what it does, because the examiners give no credit for names alone.
