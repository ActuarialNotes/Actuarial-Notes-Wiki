---
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:0c83fa50da18f8deb84518919ef1bb79aaee35df7d88a95118cd850c52087374
  sources:
    - "Odomirok et al., Financial Reporting Through the Lens of a Property/Casualty Actuary (CAS, 2014), printed pp.54-58, 229-284, 302-305, sha256:eee4cf26c25cc24d4802029ecc44bbc9b419f2bfa9d1859e6e808884a0ec04e6 — https://www.casact.org/sites/default/files/database/studynotes_odomirok-etal_financial-reportingv4.pdf"
    - "NAIC, Accounting Practices and Procedures Manual, March 2025, Part 1 (Indiana DOI copy), SSAP 62R ¶76, SSAP 65 ¶10, SSAP 71 ¶2, SSAP 72 ¶2-22 (PDF pp.450, 493, 525, 529-534), sha256:a29e7223b53854eff1beb79c3fd6a969c54529d2dacc74510ea122a5c7b4ad13 — https://www.in.gov/idoi/files/INDAP25-Pt-1.pdf"
    - "IFRS 17 as adopted by Regulation (EU) 2021/2036, ¶65, 65A, sha256:c3fd00c0bff726d1886fffc0404815217cba23a84d155d681cfbf9fa631ec315 — https://eur-lex.europa.eu/legal-content/EN/TXT/PDF/?uri=CELEX:32021R2036"
    - "IAA, A Global Framework for Insurer Solvency Assessment (2004), ¶5.60 (PDF p.43), sha256:8fa96eab138b3858cf7e9031e49478e241948df3ebc357e3a44bb4b449c83c3d — https://www.casact.org/sites/default/files/2021-05/6I_IAA_Solvency.pdf"
    - "Skadden, The Prudential Solvency Regime of China (Sept 2025), reinsurance credit, sha256:02a50feedd4587f5ac316910fac68eb9faa79a0da1817a3ecf5f0592e66b06b7 — https://www.skadden.com/insights/publications/2025/09/chapter-7-the-prudential-solvency-regime-of-china"
    - "NAIC, Risk-Based Capital (RBC) for Insurers Model Act #312 (Jan 2012), action levels, sha256:973063eff4e1d044765b1d06e88d025da452d900d587faadd85528ba4c45bf63 — https://content.naic.org/sites/default/files/model-law-312.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Capital and Surplus.md
---
**Capital and Surplus**, or *surplus as regards policyholders*, is a statutory insurer's net worth: admitted assets less liabilities on the [[Balance Sheet]]. It is the cushion between policyholders and loss if reserves prove inadequate or assets fall in value.

The **Capital and Surplus Account** at the foot of the statutory [[Income Statement]] reconciles surplus from one year end to the next. Year-end surplus is

> $$\text{PHS}_{\text{end}} = \text{PHS}_{\text{begin}} + \text{NI} + \text{DC} + \text{CP} - \text{Div}$$

- $\text{PHS}_{\text{begin}}$ is surplus at the prior year end.
- $\text{NI}$ is statutory net income.
- $\text{DC}$ is the year's direct charges and credits to surplus.
- $\text{CP}$ is capital paid in.
- $\text{Div}$ is dividends to stockholders.

> [!example]- What is this insurer's year-end surplus? {Example}
> Surplus at 12/31 prior year was $\$500$M. During the year, in \$ millions:
>
> | Item | Amount |
> | :--- | ---: |
> | Net income | 40 |
> | Change in net unrealised capital gains, less tax | −15 |
> | Change in net deferred income tax | +3 |
> | Increase in nonadmitted assets | 6 |
> | Increase in the provision for reinsurance | 2 |
> | Capital paid in | 10 |
> | Dividends to stockholders | 20 |
>
> > [!answer]-
> > - The direct charges and credits are $-15 + 3 - 6 - 2 = -20$, since increases in nonadmitted assets and in the provision for reinsurance reduce surplus.
> > - Year-end surplus is $500 + 40 - 20 + 10 - 20 = \$510$M.
> > - Surplus rises only $\$10$M although net income was $\$40$M, because the direct charges and the dividend absorbed all of the income.

## Composition of surplus

Surplus comprises capital stock, gross paid-in and contributed surplus, surplus notes, special surplus funds and unassigned funds, less treasury stock. A mutual has no capital stock. Its surplus is built from retained earnings and, often, surplus notes.

Surplus notes qualify because interest and principal cannot be paid without the regulator's approval, which subordinates them to policyholders.

## Direct charges and credits to surplus

**Direct charges and credits** bypass net income: the change in net unrealised capital gains (less capital gains tax), the change in net deferred income tax, the change in nonadmitted assets, the change in the provision for reinsurance, the change in surplus notes, and the cumulative effect of changes in accounting principles. An **increase** in nonadmitted assets or in the provision for reinsurance **reduces** surplus.

Statutory conservatism (nonadmitted assets, expensed acquisition costs, undiscounted reserves, the [[Schedule F]] provision) is designed so that surplus is money a regulator could count on in a wind-up.

## Monitoring surplus

[[Risk-Based Capital]] compares total adjusted capital (essentially surplus) with authorized control level RBC. A ratio below $200\%$ is the Company Action Level, $150\%$ the Regulatory Action Level, $100\%$ the Authorized Control Level and $70\%$ the Mandatory Control Level. Premium- and reserves-to-surplus ([[Insurance Leverage]]) and the year's change in surplus ([[IRIS Ratios]]) give earlier warning.

> [!example]- How much adverse reserve development would take this insurer to the Company Action Level? {Example}
> Total adjusted capital is $\$510$M, authorized control level RBC is $\$120$M, and net loss and LAE reserves are $\$1{,}500$M. Ignore tax and any change in the RBC requirement itself.
>
> > [!answer]-
> > - The RBC ratio is $510/120 = 425\%$.
> > - The Company Action Level threshold is $2.00 \times 120 = \$240$M.
> > - The cushion is $510 - 240 = \$270$M, which is $270/1{,}500 = 18\%$ of carried reserves.
> > - About $\$270$M of adverse development would force the company to file an RBC plan.

## Dividends and other regimes

Stockholder dividends can be paid only out of unassigned surplus, and each state sets further conditions. The notes to the statutory statements show how much can be paid as ordinary dividends and which dividends were extraordinary. So statutory surplus, not GAAP equity, governs how much capital a parent can extract.

The [[GAAP]] and [[IFRS]] counterpart of the account is the statement of changes in shareholders' equity, which usually starts from larger equity under GAAP and routes deferred tax through income.

## Reinsurance and capital outside the U.S.

[[Reinsurance]] changes both the capital an insurer holds and the capital it is required to hold.

- **Required capital** falls, because the insurer keeps less risk. A supervisor should give this credit only if risk is really transferred, and should add a charge for the chance that the reinsurer doesn't pay ([[Reinsurance Credit Risk]]). China's C-ROSS gives less credit when an overseas reinsurer not licensed in China posts no collateral.
- **Capital held** falls by the net cost of the reinsurance. Under [[IFRS 17]] a net cost or gain on buying it is generally deferred and recognised over the coverage period, so equity hardly moves on the first day. Reinsurance of events that have already happened is an exception, and its net cost is an expense at once.

U.S. statutory accounting differs on the first day. Acquisition costs have already been expensed, so a ceding commission that repays them raises surplus at once. Any commission above the acquisition cost of the business ceded is a liability first, and is spread over the contract period.

> [!example]- How does this reinsurance change the insurer's solvency ratio? {Example}
> An insurer that reports under IFRS 17 holds capital of 240 against a requirement of 200. It buys reinsurance for the coming year at a net cost of 8. The insurance risk charge falls by 60, and a charge of 10 is added for the reinsurer's credit risk. The charges are added together, and the supervisor measures capital from the IFRS balance sheet.
>
> > [!answer]-
> > - The ratio before the reinsurance is $240/200 = 120\%$.
> > - The requirement becomes $200 - 60 + 10 = 150$.
> > - On the first day the net cost is deferred, so capital stays at 240 and the ratio is $240/150 = 160\%$.
> > - By the end of the year the cost has been recognised. With nothing else changed, the ratio is $(240 - 8)/150 = 155\%$.

> [!trap] Reading the change in surplus from net income alone
> Net income is only one line of the account. Direct charges and credits, capital paid in and dividends also move surplus, and in the example above they take a $\$40$M profit down to a $\$10$M rise.
