---
verification:
  status: verified
  confidence: medium
  last_checked: 2026-12-25
  last_checked_by: agent:validate-chk-f2fie-b
  content_hash: sha256:cb1b215acaeae983e1b9741721ed871710596e8167a48dd8869896a1e59214fc
  sources:
    - "Norges Bank Investment Management, Discussion Note 2-2013, whole document, sha256:7eb1b9a408b177f4e98a7be43c6389b8be929928ac597dafd25eca77dd64de84 — https://www.nbim.no/globalassets/documents/dicussion-paper/2013/discussionnote_2-13.pdf"
    - "Ofgem, Handbook for Implementing the RIIO Model (2010), chapters 5 and 8, sha256:f79aa9b5d46c2f662ac4877976a75230fb8e5d64721a2365b915b848ea958f3a — https://www.ofgem.gov.uk/sites/default/files/docs/2010/10/riio_handbook_0.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Infrastructure Investment.md
---

**Infrastructure Investment** is owning or lending to the assets that provide a community's basic services, such as roads, power networks, water systems and hospitals. **Economic infrastructure** supports trade and is often paid for by its users. **Social infrastructure**, such as schools and courts, is usually paid for by the government.

Investors buy it for steady income over a long time. High costs of entry and steady demand mean that many assets have little competition, and their income is often linked to inflation. How true this is depends on the asset:

| Type | Source of income | Main risk |
| :--- | :--- | :--- |
| Regulated utility | Prices set by a regulator | The regulator lowers the allowed return |
| Toll road, airport or port | Fees from users | Fewer users than forecast |
| Public-private partnership | Payments from a government for keeping the asset available | Construction and performance failures |
| Power plant selling at market prices | The market price of power | The price of power falls |

## Greenfield and brownfield

A **greenfield** project is yet to be built. It has construction risk, no record of demand and no income for some years. A **brownfield** asset is already operating and paying out, so it is less risky and has a lower expected return. Many institutions pay to enter when construction is over, and the change in risk lifts the value for those who built it.

## Income of a regulated asset

A regulator commonly lets a utility earn a set return on its **regulated asset base**. Ofgem, the British energy regulator, adds up the same parts in its [RIIO handbook](https://www.ofgem.gov.uk/sites/default/files/docs/2010/10/riio_handbook_0.pdf). The yearly revenue allowed is

> $$\text{Revenue} = r \times \text{RAB} + \text{Depreciation} + \text{Operating costs}$$

- $r$ is the return the regulator allows.
- RAB is the regulated asset base, the approved value of the assets less depreciation. In some countries it is raised with inflation each year.

> [!example]- How does inflation reach the investor in this utility? {Example}
> The asset base is $\$500$ million, the allowed return is 4.5% above inflation, depreciation is $\$20$ million and operating costs are $\$30$ million.
>
> > [!answer]-
> > - Revenue is $0.045(500) + 20 + 30 = \$72.5$ million.
> > - After a year with 3% inflation the base is $500 \times 1.03 - 20 = \$495$ million. The return on it, before new investment, is $\$22.3$ million.
> > - The higher base compensates the investor for inflation. A cut in the allowed return to 4.0% would lower next year's return to $\$19.8$ million.

## Ways to invest

- **Listed** shares and funds can be sold daily, but their prices move with the stock market.
- **Unlisted funds** pool several assets, charge high fees and lock money in for ten years or more.
- **Direct ownership** avoids those fees and suits a large investor with its own team. Each asset is a large part of the portfolio.
- **Infrastructure debt** pays fixed income, with strong covenants and security over the project.

## Role in a portfolio

Infrastructure suits a pension plan or life insurer with long liabilities, especially when the benefits rise with inflation. It pays for being hard to sell and gives some protection against inflation. The drawbacks are:

- Projects carry a lot of debt, so a small fall in income is a large fall for the owners, and refinancing depends on interest rates.
- A government can change the rules after the money is spent, when the asset can't be moved.
- Values come from appraisals, which make returns look [[Real Estate#Appraisal smoothing|smoother]] than they are.
- There are few good benchmarks, so funds are often judged against inflation plus a margin.

> [!trap] Treating all infrastructure as safe
> A government-backed availability payment behaves like a bond. A new toll road behaves like a private company with one product.
