---
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-25
  last_checked_by: agent:validate-chk-6u-us2
  content_hash: sha256:bb07199d809a17e25e35c62981c5de582c2f2461ec93727b2c94073b5feaa0b4
  sources:
    - "IBC, The State of the Flood Insurance Market in Canada, July 2026, pp.3, 6-9 and 12-14, sha256:062134a9c208eadf2e851f3de58e66c142c75f42991228ef9a0583eb3030c184 — https://a.storyblok.com/f/339220/x/f5b2130423/the-state-of-the-flood-insurance-market-in-canada-july-2026.pdf"
    - "Task Force on Flood Insurance and Relocation, Adapting to Rising Flood Risk, 2022, pp.15, 26, 35, 56 and 62-67, sha256:d09fe1c8c934c8d821b412cdf382b87fb003f0dde2e8687eb5ffb3ee869ebb42 — https://www.casact.org/sites/default/files/2023-05/6C_Insurance_Bureau_of_Canada_Adapting_to_Rising_Flood_Risks.pdf"
    - "American Academy of Actuaries, Uses of Catastrophe Model Output, 2018, printed pp.1-3, 11-12, 26 and 30-32, sha256:66a8390a3fa24c93d203b0dec3227811a8dcd15c3cf9c8a49459bf9265260bd6 — https://www.actuary.org/sites/default/files/files/publications/Catastrophe_Modeling_Monograph_07.25.2018.pdf"
    - "42 U.S.C. § 4001, (a), sha256:6d208e52ed4d37aef864f00ba5d3c9ca58b26bb3e831eb217893c8ad763508ce — https://www.law.cornell.edu/uscode/text/42/4001"
    - "42 U.S.C. § 4012a, (b)(1), sha256:da8fca173dc2d1a029dd64f2c6ecf752eaf5f7128c00d7d8257a6961bca6a404 — https://www.law.cornell.edu/uscode/text/42/4012a"
    - "42 U.S.C. § 4013, (b)(2)-(3), sha256:d6152f2ae411c137243b2e73de82a66db648689f3ba922f86f8496bddab99cfd — https://www.law.cornell.edu/uscode/text/42/4013"
    - "42 U.S.C. § 4015, (e), sha256:5f34227a4d25c64429936fe22500be214f81f94fc27c35423878ee2987fb9e31 — https://www.law.cornell.edu/uscode/text/42/4015"
    - "42 U.S.C. § 4022, (a)(1), sha256:af826afdca8f1d42e5cbc1aa7e04852131a029f859d82c1f278e81f19e4343be — https://www.law.cornell.edu/uscode/text/42/4022"
    - "FEMA, Flood Insurance, whole page, sha256:8e0e72db8827a1ca76831b998572099ee0c199e77bc81c4023eb20ec6c54dacd — https://www.fema.gov/flood-insurance"
    - "FEMA, Work with the National Flood Insurance Program, Write-Your-Own Program, sha256:811ce721cf9684de4999ddd4a07907d189caaa501ea5ccc94ab508c004d6e5a7 — https://www.fema.gov/flood-insurance/work-with-nfip"
    - "FEMA, NFIP's Pricing Approach, Phases I to III and statutory limits, sha256:57ba6f0ee663d35b75ec44b4449c85d5cd304e1b9ee7b5076d52193160e9fd64 — https://www.fema.gov/flood-insurance/risk-rating"
    - "Germani et al., Government Insurers Study Note, CAS, April 2017, p.5, sha256:f3c3d4873705244ccbf7e7e59704f303073f91392d534a4b9e5fb7b9c0904d4f — https://www.casact.org/sites/default/files/2021-03/6C_Government_Insurers_Study_Note.pdf"
    - "Task Force on Flood Insurance and Relocation, Adapting to Rising Flood Risk, 2022, chapter 6, Tables 3-6, sha256:69d3b4e1aee9e627d536ab3740c213db155bd497eeec12c810f7e5732ba8c5b1 — https://www.publicsafety.gc.ca/cnt/rsrcs/pblctns/dptng-rsng-fld-rsk-2022/index-en.aspx"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Flood Insurance.md
---

![[Media/Figures/Flood_Insurance.svg|340]]

**Flood Insurance** covers damage from overland water (river, coastal and surface flooding), as distinct from sewer backup or water escaping from plumbing. Until about 2015, overland flood insurance was largely unavailable to Canadian homeowners, who relied on their own savings and on government [[Disaster Financial Assistance Arrangements|disaster assistance]].

## Water damage and its three covers

[[The State of the Flood Insurance Market in Canada (IBC - 2026)|IBC (2026)]] describes how a Canadian home policy splits water damage:

| Cover | Pays for |
| :--- | :--- |
| The base home policy | Sudden and accidental water damage inside the home, such as a burst pipe |
| Sewer backup, an optional add-on | Water or sewage backing up through sewers, drains or plumbing |
| Overland flood, an optional add-on | Excessive rainfall or snowmelt, and lakes, rivers and other fresh water overflowing and entering the home |

The two add-ons are [[Sewer Backup Coverage|sewer backup coverage]] and [[Overland Flood Coverage|overland flood coverage]]. Some insurers exclude coastal flooding from overland flood, and the term may refer to one product or several. For its 2024 Flood Survey, IBC counted as flood the damage from riverine and surface flooding and, where the policy covers it, seepage and groundwater, and left out sewer backup even where it is bundled with overland flood. Whether seepage and groundwater are covered is therefore read from each policy's wording.

> [!example]- A river overflows into a home's basement while its washing machine hose also bursts. Which cover pays for each? {Example}
> - River water overflowing and entering the home is overland flood, so it is paid only if the owner bought the overland flood add-on.
> - The burst hose is sudden and accidental water damage inside the home, so the base home policy pays for it.

By IBC's survey, about 94% of residential properties were eligible for it in 2024, and [[Insurance Take-Up|take-up]] rose from about 26% in 2017 to more than 70% in 2023.

## Why flood was hard to insure

The reason IBC gives is data. Flood maps were limited and there was too little loss data, so it was difficult to assess and price a property's risk. Two features of flood add to the difficulty:

1. **Correlation.** One event can damage many nearby homes in a [[Floodplain|floodplain]] at once.
2. **[[Adverse Selection|Adverse selection]].** At one average price, the homes most at risk are the likeliest to buy.

The 2013 floods in Alberta and Toronto sped up insurers' investment in flood mapping and catastrophe modelling. As property-level information improved, many homes once considered uninsurable became eligible, usually through an endorsement to the home policy.

## Pricing flood risk

Flood loss distributions are extremely heavy-tailed and correlated, so pricing depends on catastrophe models rather than experience. The [[Probable Maximum Loss|PML]] drives reinsurance and capital, and [[Concentration Risk|concentration]] in one area raises it.

Past claims are a poor guide for flood. They can overstate the risk where a flood happened and understate it in a nearby area just as likely to flood. The hazard is also changing: [[Climate Risk|climate change]] is projected to make all types of flooding in Canada more frequent, severe and variable.

> [!example]- What happens if this community's flood coverage is offered at one average premium? {Example}
> A community of $10{,}000$ homes has three zones:
>
> | Zone | Homes | Annual flood probability | Average loss |
> | :--- | ---: | ---: | ---: |
> | 1 | 500 | 10% | $\$80{,}000$ |
> | 2 | 1,500 | 1% | $\$60{,}000$ |
> | 3 | 8,000 | 0.05% | $\$40{,}000$ |
>
> > [!answer]-
> > - The risk-based pure premiums are $0.10 \times 80{,}000 = \$8{,}000$, $0.01 \times 60{,}000 = \$600$ and $0.0005 \times 40{,}000 = \$20$.
> > - Weighted by homes, the total is $4{,}000{,}000 + 900{,}000 + 160{,}000 = \$5{,}060{,}000$, an average of $\$506$.
> > - At $\$506$, zone 3 homeowners would pay 25 times their expected loss and have little reason to buy. Zone 2 homeowners would pay a little less than theirs.
> > - Zone 1 homeowners would pay about one sixteenth of theirs, so they gain most from buying. If only they bought, the pool would need $\$8{,}000$ a policy and collect $\$506$. This is [[Adverse Selection|adverse selection]].
> > - Priced by zone, zones 2 and 3 are cheap to insure. In zone 1 few owners could pay $\$8{,}000$, and an insurer charging less would expect to lose money.

## The residual gap

About 6% of homes, or 850,000, are still not eligible for overland flood insurance. The risk is concentrated: IBC cites analysis that about 2% of residential properties account for roughly 57% of potential flood losses. In high-risk areas, cover is too expensive for most homeowners where it is available at all, and a risk-based premium could reach $\$10{,}000$ to $\$15{,}000$ or more in some areas.

[[Moral Hazard|Moral hazard]] makes the gap harder to close. If governments are expected to pay after every flood, owners have less reason to buy insurance or reduce their risk, and communities have less reason to keep new homes out of high-risk areas. The federal task force below therefore advised that help with premiums be temporary and that a program not encourage new building in those areas.

## Options for a national program

Canada's Task Force on Flood Insurance and Relocation costed four models in its 2022 report, [[GOC Flood Risks|Adapting to Rising Flood Risk]]. Each would last about 25 years, to give the market time to move to full risk-based pricing and owners time to reduce their risk. For the costing, a home is high risk when its flood premium would be more than 0.1% of its coverage:

> $$\frac{\text{Flood Premium}}{\text{Coverage Amount}} > 0.1\%$$

The threshold is $\$300$ for a $\$300{,}000$ policy, and about 10% of households are above it. In the two pool models, the private market is assumed to cover the other 90%.

| Model | Who it covers | Premium cap | Purchase | Levy on every home policy |
| :--- | :--- | :--- | :--- | ---: |
| Flat Cap High-Risk Pool | High-risk homes | $500 | Optional | $20 |
| Tiered High-Risk Pool | High-risk homes | $250 to $4,000, by quintile of reconstruction cost | Required with a mortgage | $40 |
| Public Insurer | All homes, through a Crown corporation | $3,000, with an income-based subsidy | Required, bundled with home insurance | $45 |
| Public Reinsurer (Layered) | All homes | None on the first $25,000 of cover; $3,000 above it | Optional on the first layer, required above | $20 |

Every model's cover reaches $\$300{,}000$ per event, with a $\$5{,}000$ deductible, and its public part has an automatic government backstop. Governments fund the premium caps and the subsidies, and the levy on every home policy lowers what governments must fund. The two pools need the least funding but leave significant residual risk with the uninsured. The Public Insurer costs governments the most but covers the most homes. The report notes that the $\$2.9$ billion of annual flood risk "does not go away with different arrangements, costs are simply shared differently".

> [!example]- What would a $\$2{,}400$ premium on $\$300{,}000$ of cover cost the homeowner under each model? {Example}
> - The premium is $2{,}400 / 300{,}000 = 0.8\%$ of the coverage, above 0.1%, so the home is high risk.
> - Flat Cap pool: the cap of $\$500$ applies, and governments and the levy fund the other $\$1{,}900$.
> - Tiered pool: the homeowner pays the lesser of $\$2{,}400$ and the cap for the home's quintile of reconstruction cost, which is $\$250$ to $\$4{,}000$.
> - Public Insurer: the $\$2{,}400$ is under the $\$3{,}000$ cap, so it is charged in full, less any income-based subsidy.
> - Public Reinsurer: the first $\$25{,}000$ of cover is at its full risk-based price, and the cover above it is capped at $\$3{,}000$ with the same subsidy.

In its July 2026 report, [[The State of the Flood Insurance Market in Canada (IBC - 2026)|IBC]] says the industry's position is that most households now have flood insurance through the private market, so a public program should be narrowly focused on the highest-risk properties. It should complement private coverage rather than replace it, and keep the incentives to reduce risk.

> [!trap] Pricing from the flood record
> Past flood claims miss areas that are just as likely to flood, and climate change is projected to make floods more frequent and severe. Price from catastrophe models of the hazard, not from past claims alone.

## Flood insurance in the United States

Most U.S. homeowners policies don't cover flood. Flood is insured by a separate policy, mainly through the federal **National Flood Insurance Program** (NFIP), created by the National Flood Insurance Act of 1968 and managed by the Federal Emergency Management Agency (FEMA). Congress set it up to share the risk of flood losses and to reduce the burden of disaster relief.

- **Who can buy it.** The program sells cover only where the community has adopted and enforces land-use rules that meet federal criteria.
- **Who must buy it.** A regulated lender may not make a loan secured by a building in a special flood hazard area where the cover is sold unless the building is insured against flood. The cover must be at least the loan balance or the program's limit, whichever is less. Private flood insurance that meets the requirements also counts.
- **Limits.** The limits are $\$250{,}000$ for a residential building of one to four families and $\$100{,}000$ for a residence's contents.
- **Who sells it.** Under the Write Your Own program, private insurers sell and service the policy in their own names for an expense allowance. FEMA also sells it through NFIP Direct. FEMA sets the rates and cover, and the federal government keeps the underwriting losses.
- **Rates.** FEMA's pricing approach, Risk Rating 2.0, has applied to all policies since April 2023 and is meant to reflect each property's flood risk. By statute, most properties' premiums may not rise by more than 18% a year, so a premium far below the risk-based rate takes years to reach it.

The CAS study note on government insurers, written in 2017, names two weaknesses. The rates didn't seem actuarially sound, and people usually bought the cover only when a law or a lender required it, while the uninsured seemed to receive federal disaster aid.

> [!example]- How much flood cover must this borrower buy, and what does it pay? {Example}
> A house in a special flood hazard area secures a regulated lender's mortgage with a balance of $\$320{,}000$. The owner buys the least building cover allowed and $\$100{,}000$ on contents. A flood does $\$290{,}000$ of damage to the building and $\$60{,}000$ to the contents. Leave out the deductibles.
>
> > [!answer]-
> > - The required building cover is $\min(320{,}000,\ 250{,}000) = \$250{,}000$.
> > - The policy pays $\$250{,}000$ for the building, its limit, and $\$60{,}000$ for the contents, $\$310{,}000$ in total.
> > - The owner bears the other $\$40{,}000$ of building damage, unless a private policy covers it.

## Sources

The Canadian sections are from:

- Insurance Bureau of Canada, [*The State of the Flood Insurance Market in Canada*](https://a.storyblok.com/f/339220/x/f5b2130423/the-state-of-the-flood-insurance-market-in-canada-july-2026.pdf) (2026), pp. 3 to 9 and 12 to 14.
- Task Force on Flood Insurance and Relocation, [*Adapting to Rising Flood Risk*](https://www.casact.org/sites/default/files/2023-05/6C_Insurance_Bureau_of_Canada_Adapting_to_Rising_Flood_Risks.pdf) (Public Safety Canada, 2022), pp. 15, 26, 35 and 56, and its costing of the four models.
- American Academy of Actuaries, [*Uses of Catastrophe Model Output*](https://www.actuary.org/sites/default/files/files/publications/Catastrophe_Modeling_Monograph_07.25.2018.pdf) (2018), printed pp. 1 to 3, 23, 26 and 31 (catastrophe models, past claims and reinsurance).

The section on the United States is from:

- [42 U.S.C. § 4001](https://www.govinfo.gov/link/uscode/42/4001) (purpose), [§ 4012a](https://www.govinfo.gov/link/uscode/42/4012a) (required purchase), [§ 4013](https://www.govinfo.gov/link/uscode/42/4013) (limits), [§ 4015](https://www.govinfo.gov/link/uscode/42/4015) (rates) and [§ 4022](https://www.govinfo.gov/link/uscode/42/4022) (land use).
- FEMA, [*Flood Insurance*](https://www.fema.gov/flood-insurance), [*Work with the National Flood Insurance Program*](https://www.fema.gov/flood-insurance/work-with-nfip) and [*NFIP's Pricing Approach*](https://www.fema.gov/flood-insurance/risk-rating).
- Germani and others, [*Government Insurers Study Note*](https://www.casact.org/sites/default/files/2021-03/6C_Government_Insurers_Study_Note.pdf) (Casualty Actuarial Society, 2017), p. 5.
