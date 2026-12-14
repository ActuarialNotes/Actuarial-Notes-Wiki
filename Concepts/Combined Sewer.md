---
aliases:
  - Combined Sewer System
  - Combined Sewer Overflow
  - CSO
  - Separated Sewer
verification:
  status: unverified
  confidence: null
  last_checked: null
  last_checked_by: null
  content_hash: sha256:e8569fdd854803fda51df85130456f67d4129ded50f57307da93285e9607585e
  sources: []
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Combined Sewer.md
---

A **Combined Sewer** is a municipal sewer that carries wastewater and stormwater in the same pipe. A separated sewer system carries them in two pipes, a sanitary sewer for wastewater and a storm sewer for stormwater. In a heavy storm the stormwater can fill a combined sewer past its capacity, and the combined sewage then backs up into basements or overflows into a river, lake or harbour.

A combined sewer is designed with overflow structures that let it overflow during storm events, to prevent backups into homes. That release is a **combined sewer overflow** (CSO). The City of Hamilton monitors its combined sewer overflows in real time, and its combined sewage overflows into Hamilton Harbour.

In Hamilton, the older parts of the city, such as the lower city and the mountain north of Mohawk Road, have combined sewers, and the newer parts, such as Binbrook and Waterdown, have separated ones. The [[Hamilton Sewer Systems (City of Hamilton - 2026)|City's sewer systems page]] says building combined sewers was the accepted practice for over 100 years, and that nine large CSO tanks hold more than 314,000 cubic metres of diluted wastewater.

## Levels of service for a wastewater system

Ontario's [[O. Reg. 588-17 Asset Management Planning for Municipal Infrastructure (Ontario - 2017)|O. Reg. 588/17]] asks a municipality to report, in Table 2, how often its wastewater system fails the properties connected to it. Two of its metrics are the number of events a year where combined sewer flow exceeds system capacity, and the connection-days a year due to wastewater backups, each compared to the number of connected properties. The connection-days of a service issue are

> $$\text{Connection-Days} = \sum_{\text{properties affected}} \text{Days Affected}$$

- The sum runs over the connected properties the issue affects.

When every property is affected for the same number of days, it is the number of properties affected multiplied by the days.

> [!example]- What is this system's backup rate? {Example}
> A municipal wastewater system has 20,000 connected properties. In one year, wastewater backs up into 40 properties for 3 days each and into 10 more for 1 day each.
>
> > [!answer]-
> > - The connection-days are $40 \times 3 + 10 \times 1 = 130$.
> > - Compared to the connected properties, the rate is $130 / 20{,}000 = 0.0065$ connection-days per property, or 6.5 per 1,000 properties.

## Reducing the load on a combined sewer

Keeping stormwater out of a combined sewer leaves its capacity for the wastewater. The measures in Hamilton's plans and ICLR's homeowner guide include:

- **Sewer separation**: replacing the combined sewer with separate sanitary and storm sewers. Hamilton's [[Hamilton Climate Change Impact Adaptation Plan (City of Hamilton - 2022)|adaptation plan]] lists it among the City's existing programs.
- **Green infrastructure**: features such as depaved, planted ground that let rainwater soak in. Hamilton's planned "sponge plaza" aims to reduce strain on the combined sewer system and the combined sewage flowing back into basements and overflowing into the harbour.
- **Downspout disconnection**: [[Protect your home from basement flooding (ICLR - 2011)|ICLR]] notes that connecting downspouts to municipal sewers is illegal in many Canadian communities, because of combined sewer overflows and the added basement flooding risk.

> [!example]- A homeowner's downspouts drain into the sewer lateral. Why does disconnecting them help the neighbours too? {Example}
> - The downspouts send the roof's rainwater into the sewer during the storm, when the sewer is already near capacity.
> - Disconnected, with extensions directing the water at least 1.8 m from the home over a lawn, the water soaks into the ground instead.
> - Less stormwater in the sewer lowers the chance that the sewer overflows or backs up into any of the basements connected to it.

> [!trap] Treating a separated system as storm-proof
> Stormwater can still get into the sanitary sewers of a separated system, for example from downspouts or weeping tiles connected to them, and cause sewage to overflow into streets or back up into homes. O. Reg. 588/17 asks for a description of this risk and of how the sanitary sewers are designed to resist it.
