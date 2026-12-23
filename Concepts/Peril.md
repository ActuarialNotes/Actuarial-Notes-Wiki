---
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:c1ca31b6b10f552cbaf3b8f44bd3a552583805ae3a2026e03c37b84adb7d3fcc
  sources:
    - "IAA Risk Book, Non-Life Perils and Coverages (May 2023), sections 2-4, 7, sha256:222ab3dd99fbba4018ea3a10316a487f748b45772ce1a893e9cae77578350734 — https://actuaries.org/app/uploads/2025/08/IAARiskBook_NonLifePerilsAndCoverages_2023-05.pdf"
    - "General Insurance: U.S. Policies and Coverages (SOA study note GI-302, May 2025), sections 3 and 6.2, Table 19, sha256:e710307fdd99bb5b8d1f534597eae47a161787c3052c94806455c5b81a1db61d — https://www.soa.org/globalassets/assets/files/edu/2025/fall/study-note/2025-11-gi-302-study-note-us-policies.pdf"
    - "Texas Department of Insurance, Commercial property insurance guide (cb021), sha256:c485b948ac74f8b10b2315cb31d450b4ff069780e204472c38a52a005a7b72d4 — https://www.tdi.texas.gov/pubs/consumer/cb021.html"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Peril.md
---

A **Peril** is a cause of loss, such as fire, windstorm or theft. An insurance policy pays for a loss only when a peril it covers caused the loss, so the list of covered perils, and the [[Exclusion|exclusions]] from it, set much of what a policy is worth. A policy names its covered perils in one of two ways:

1. **Named perils.** The policy covers only the perils it lists. A loss from any other cause is not paid.
2. **Open perils**, also called all-risks or special form. The policy covers every cause of loss except those it excludes.

> [!example]- Which policy pays for each loss, the named-perils policy or the open-perils policy? {Example}
> Two shops own identical buildings. Shop N's policy lists fire, lightning, windstorm, hail, smoke and vandalism. Shop S's policy covers all causes of loss except flood, earth movement, war, nuclear hazard and wear and tear. Each shop suffers four losses:
>
> 1. Hail breaks the skylights.
> 2. The weight of snow collapses part of the roof.
> 3. A river overflows into the basement.
> 4. A delivery robot falls down the stairs and cracks a marble counter.
>
> > [!answer]-
> > - Loss 1: both pay. Hail is on N's list and is not excluded by S.
> > - Loss 2: only S pays. The weight of snow is not on N's list.
> > - Loss 3: neither pays. Flood is not on N's list and is excluded by S.
> > - Loss 4: only S pays. Nobody would think to list this cause, and nothing in S's policy excludes it.
> > - N pays **1** of the 4 losses and S pays **3**.

## Peril, hazard and exposure

| Term | Meaning | For a wooden house |
| --- | --- | --- |
| Peril | The cause of a loss | Fire |
| Hazard | A condition that makes a loss more likely | A fireplace, or wood in place of concrete |
| [[Loss Exposure]] | Being subject to a possible loss from one or more perils | An owner whose house could burn |

An insurer cannot remove a peril, but it can price for the hazards, or ask the owner to reduce them. [[Risk Control|Loss control]] works on both parts of the expected loss. **Prevention**, such as inspecting wiring, lowers the frequency of fires. **Reduction**, such as sprinklers, lowers their severity.

## Perils in commercial property forms

A commercial property policy in the United States is usually written on one of three cause-of-loss forms:

| Form | Covers | Relative premium |
| --- | --- | --- |
| Basic | Named perils: fire, lightning, explosion, windstorm, hail, smoke, aircraft and vehicle collision, riot, vandalism, sprinkler leakage, sinkhole collapse and volcanic action | Lowest |
| Broad | The basic perils plus falling objects, the weight of snow, ice or sleet, structural collapse, and water damage from leaking appliances | Middle |
| Special | All causes except those excluded | Highest |

Even the special form excludes floods, earth movement, war, nuclear hazard, wear and tear, and insects and vermin. The homeowners equivalent is in [[HO-3 Section I Perils Insured Against and Exclusions]].

## Why some perils are excluded

A peril is left out when losses from it fail the tests of an [[Insurable Risk|insurable risk]]:

- **Catastrophe.** Flood and earthquake strike many insureds at once, so their losses do not average out. They are often covered by a separate policy, an endorsement or a government program.
- **Fundamental risk.** War affects a whole society and is generally uninsurable.
- **Certainty.** Wear and tear is not accidental. It is a cost of ownership.
- **Another policy.** A peril may be left to the policy designed for it, as a homeowners policy leaves car accidents to auto insurance.

An exclusion may have an exception that gives back part of the cover. The commercial special form excludes earth movement, for example, but still pays for fire damage that an earthquake causes. The exception has to be read with the exclusion.

> [!trap] Calling a hazard a peril
> Oily rags stored by a furnace are a hazard, because they make a fire more likely. The peril is the fire. A policy lists or excludes perils, and the underwriter prices or corrects hazards.
