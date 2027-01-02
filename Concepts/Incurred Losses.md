---
verification:
  status: verified
  confidence: medium
  last_checked: 2027-01-02
  last_checked_by: agent:validate-v1
  content_hash: sha256:d92e4fca79e1265221d3cd18035cec652a3a35b6ca3fe01117e5fc76bb5cfb99
  sources:
    - "Friedland, Estimating Unpaid Claims Using Basic Techniques (CAS, Version 3, July 2010), Ch.1 p.15 (PDF p.21); Ch.2 pp.23-25 (PDF pp.29-31); Ch.3 pp.33, 36 (PDF pp.39, 42); Ch.5 p.52 (PDF p.58), sha256:5e9830823346d2001d9bdcebecd0d0d399cac32a9a63d5cf021a6c7f03d50464 — https://www.casact.org/sites/default/files/2021-03/5_Friedland.pdf"
    - "Friedland, Estimating Unpaid Claims Using Basic Techniques (CAS, Version 3, July 2010), Part 3 introduction p.80 (PDF p.86); Ch.7 pp.96-102 (PDF pp.102-108); Ch.13 pp.285-286 (PDF pp.291-292); Ch.16 p.372 (PDF p.378); Ch.17 p.392 and footnote 99 (PDF p.398), sha256:5e9830823346d2001d9bdcebecd0d0d399cac32a9a63d5cf021a6c7f03d50464 — https://www.casact.org/sites/default/files/2021-03/5_Friedland.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Incurred Losses.md
---

![[Media/Figures/Incurred_Losses.svg|340]]

**Incurred Losses**, which Friedland calls **reported claims**, are the cumulative [[Paid Losses|paid claims]] on known claims through a valuation date plus the [[Case Reserves|case outstanding]] on them at that date. They are also called case incurred losses, and they exclude [[IBNR]]. For an accident year at a valuation date they are

> $$\text{Reported Claims} = \text{Paid Claims} + \text{Case Outstanding}$$

- $\text{Paid Claims}$ are the cumulative payments on the accident year's claims through the valuation date.
- $\text{Case Outstanding}$ is the case reserves on its reported claims at the valuation date, which is also the average case outstanding times the number of open claims.
- Reported claims net of recoveries, such as deductibles, need both amounts net of them. Insurers differ on whether their case outstanding is set net of the deductible.

The ultimate claims are the reported claims plus the IBNR, so the IBNR is

> $$\text{IBNR} = \text{Ultimate Claims} - \text{Reported Claims}$$

This IBNR is the broad one. It is the pure IBNR, or IBNYR, on claims that have occurred but have not yet been reported, plus the IBNER, the future development on claims already reported. A cumulative reported triangle is built by adding each accident year's case outstanding at each valuation date to its cumulative paid claims.

> [!example]- What are its reported claims, its ultimate claims and its IBNR? {Example}
> An accident year has $\$450{,}000$ paid and $\$350{,}000$ of case outstanding at 24 months. The reported CDF from 24 months to ultimate is 1.35.
>
> > [!answer]-
> > - The reported claims are $450{,}000 + 350{,}000 = \$800{,}000$.
> > - The ultimate claims are $800{,}000 \times 1.35 = \$1{,}080{,}000$.
> > - The IBNR is $1{,}080{,}000 - 800{,}000 = \$280{,}000$.
> > - It is the pure IBNR on claims not yet reported plus the expected development on the claims already in the $\$800{,}000$.

## Incurred losses in a calendar year

The word *incurred* means different things to different people. To someone in finance, the incurred losses of a calendar year are the payments made in the year plus the change in total unpaid claims, including IBNR. To an actuary building a triangle, incurred losses are cumulative payments plus case outstanding, with no IBNR. Some U.S. triangles, such as Schedule P's incurred losses, do include IBNR. Friedland uses *reported claims* for the triangle to avoid the ambiguity.

## Reported claim development

Reported claims emerge faster than paid claims, because a case reserve is set as soon as a claim is known. The reported CDFs are therefore smaller than the paid CDFs, and reported development is less leveraged. The cost is that reported development mixes new information with re-estimates of known claims, so it assumes that [[Case Adequacy|case adequacy]] has not changed. A strengthening of case outstanding raises the latest diagonal, and applying the historical reported factors to it overstates ultimate claims.

Reported claims can also develop downward, when claims settle for less than their case reserves or when [[Salvage and Subrogation|salvage and subrogation]] recoveries are in the data. Age-to-age factors below 1.000 are then expected.

> [!trap] Subtracting paid claims to get IBNR
> IBNR is ultimate claims minus reported claims, not minus paid claims. Ultimate claims minus paid claims is everything still to be paid, which also holds the case outstanding.
