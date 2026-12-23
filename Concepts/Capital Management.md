---
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:8541a99e0e49a91a5220a069164a0b46f399feeb10bde445d5328cf3169c0ae3
  sources:
    - "OSFI, Life Insurance Capital Adequacy Test 2025, sections 1.1 and 2.3, pp. 5–8 and 42–43, sha256:4953dacbdecc6e2b248447bfe65ebfef59788988c6cb02f905f12eabebd459f5 — https://www.osfi-bsif.gc.ca/sites/default/files/documents/2025-licat-guideline-ligne-directrice-tsav-en.pdf"
    - "Milliman, Reinsurance as a capital management tool for life insurers, June 2020, pp. 4–8, sha256:9228001330f56f91418ac6d59683c3bed1c0bc6431b453531b8f20b458d53771 — https://edge.sitecorecloud.io/millimaninc5660-milliman6442-prod27d5-0001/media/Milliman/PDFs/Articles/reinsurance-capital-management-life-insurers.pdf"
    - "SOA, ILA 101 curated past exam solutions, PDF pp. 232–234, sha256:c4d45189e71a1478fc7b9872e9aba111f3ddec65abd5d5389aacaf9081ea0081 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-ila-101-solutions.pdf"
    - "SOA, ILA 201I curated past exam solutions, PDF pp. 6–7, sha256:87ff63d6c625116f400c5723d46c42ae0665fbd91af73b7d2131a631fd184cc4 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-ila-201i-solutions.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Capital Management.md
---

**Capital Management** is the process by which an insurer decides how much capital to hold, in what form, and how to raise, use and return it. The aim is to keep enough [[Capital|capital]] for its risks, its regulators and its rating, at a reasonable cost. The usual measure is the capital ratio:

> $$\text{Capital ratio} = \frac{\text{Available capital}}{\text{Required capital}}$$

- Available capital is what the insurer has, on the basis the measure defines.
- Required capital is what the measure says it needs. It can come from a [[Regulatory Capital|regulator's formula]], a [[Rating Agency|rating agency]] or the insurer's own [[Economic Capital|economic capital]] model.

An insurer raises the ratio by adding to the numerator or by cutting the denominator.

> [!example]- How can this insurer reach a ratio of 175%? {Example}
> Available capital is $\$600$ million and required capital is $\$400$ million.
>
> - The ratio is $600/400 = 150\%$.
> - It could raise capital: $1.75 \times 400 = 700$, so it needs $\$100$ million more.
> - It could cut required capital to $600/1.75 = \$342.9$ million, for example by reinsuring $\$57.1$ million of the requirement.
> - A dollar of required capital removed does the work of $\$1.75$ of new capital.

## Ways to change the ratio

| Action | Effect | Cost or limit |
| --- | --- | --- |
| Issue shares, or receive capital from the parent | Raises available capital | Dilutes the owners; may be unavailable in a crisis |
| Issue subordinated debt | Raises available capital, in a lower tier | Interest; regulators limit the amount |
| Cut or defer shareholder dividends | Keeps available capital | Unpopular with shareholders |
| Reinsure | Cuts required capital | Gives up profit; adds the reinsurer's credit risk |
| Move to safer assets, or match assets and liabilities more closely | Cuts asset and interest rate charges | Lower yield |
| Hedge | Cuts market risk charges, if the formula gives credit | Cost of the hedge; basis risk |
| Reprice, or slow new business | Cuts strain and future requirements | Fewer sales |
| Change charges or credited rates on in-force policies | Raises future earnings | Lapses; limits in the contract |

> [!example]- Which action suits each insurer? {Example}
> - Insurer A has a ratio close to its target after a fall in equity prices, and its shares trade at a low price. It should first cut equity exposure and defer dividends, because issuing shares now would dilute its owners heavily.
> - Insurer B has strong mortality results, but fast growth in term sales is straining its ratio. Reinsuring part of the new business releases capital and lets it keep selling.

A change of charges or credited rates must follow the rules for a [[Non-Guaranteed Element|non-guaranteed element]].

## Reinsurance as a capital tool

The relief from [[Reinsurance|reinsurance]] depends on which risks the treaty moves.

| Treaty | Mortality risk | Asset risk |
| --- | --- | --- |
| [[Yearly Renewable Term Reinsurance]] | Ceded | Kept |
| [[Coinsurance Reinsurance]] | Ceded | Ceded with the assets |
| Modified coinsurance | Ceded | The ceding company holds the assets; the result is passed to the reinsurer |

Yearly renewable term gives little relief on a product whose main risks are lapse and investment. Relief is also smaller for a well diversified insurer, because the ceded risk was already partly offset by others. A regulator normally gives credit only for a real transfer of risk, and it may require collateral or a letter of credit from a reinsurer it doesn't supervise.

> [!example]- How much capital does this quota share release? {Example}
> An insurer's mortality requirement is $\$60$ million and its other requirement is $\$80$ million. They are combined as $\sqrt{60^2 + 80^2}$. It cedes half its mortality risk.
>
> - Before the treaty, required capital is $\$100$ million.
> - After it, required capital is $\sqrt{30^2 + 80^2} = \$85.4$ million.
> - The release is $\$14.6$ million, about half of the $\$30$ million mortality charge ceded.
> - If the ceded profit is worth $\$2$ million a year, the released capital costs $2/14.6 = 13.7\%$ a year. The insurer should compare that with its [[Cost of Capital|cost of capital]].

## The two Canadian ratios

Canada's life insurance test (LICAT) shows how the form of capital matters. It has two ratios:

> $$\text{Total} = \frac{\text{Tier 1} + \text{Tier 2} + \text{SA} + \text{ED}}{\text{BSB}}$$

> $$\text{Core} = \frac{\text{Tier 1} + 0.7\,(\text{SA} + \text{ED})}{\text{BSB}}$$

- Tier 1 is the most permanent capital, mainly common equity.
- Tier 2 is other qualifying capital, such as subordinated debt, up to $100\%$ of net Tier 1.
- $\text{SA}$ is the surplus allowance, equal to the net risk adjustment in the financial statements.
- $\text{ED}$ is eligible deposits, such as collateral from unregistered reinsurers.
- $\text{BSB}$ is the base solvency buffer, the risk requirement.

The minimum ratios are $90\%$ total and $55\%$ core. The supervisory targets are $100\%$ and $70\%$, and an insurer sets its own [[Internal Target Capital Ratio|internal targets]] above them.

> [!example]- Would a debt issue solve this insurer's problem? {Example}
> In $\$$ millions, Tier 1 is $560$, Tier 2 is $150$, the surplus allowance is $100$, eligible deposits are $20$ and the base solvency buffer is $900$. The insurer is considering a $\$100$ million Tier 2 debt issue.
>
> > [!answer]-
> > - The total ratio is $(560 + 150 + 100 + 20)/900 = 92.2\%$, above the minimum but below the target of $100\%$.
> > - The core ratio is $(560 + 0.7 \times 120)/900 = 71.6\%$, just above its target of $70\%$.
> > - After the issue, Tier 2 is $250$, which is under the limit of $560$, and the total ratio is $930/900 = 103.3\%$.
> > - The core ratio doesn't change, because Tier 2 isn't in it.
> > - The debt fixes the total ratio, but a loss of about $\$14$ million of Tier 1 would still take the core ratio below target.

## Choosing the level

More capital isn't always better. A very high ratio protects the franchise, the rating and the ability to grow through a bad year. It also lowers [[Return on Equity|return on equity]], and it may lead managers to use the surplus carelessly. A low ratio raises return, but a moderate loss could bring a downgrade or supervisory action.

The insurer must meet its regulatory, rating and economic requirements at once, so the one that needs the most capital sets the level. [[Capital Adequacy]] covers how each group of stakeholders sees the question.

Capital can also be in the wrong place. In a group, assets held in a trust, or in a subsidiary whose regulator restricts dividends, can't be moved freely, so each company is checked as well as the group.

> [!example]- How large a dividend can this group pay? {Example}
> In $\$$ millions:
>
> | Company | Capital | Largest requirement | Restricted |
> | --- | ---: | ---: | --- |
> | Life | 900 | 860 | No |
> | Annuity | 500 | 530 | No |
> | Reinsurer | 1,100 | 900 | All of the excess |
> | Group | 2,500 | 2,150 | |
>
> > [!answer]-
> > - The group has $2{,}500 - 2{,}150 = 350$ more than it needs.
> > - The reinsurer's excess of $200$ is restricted.
> > - The life company can release $40$, and the annuity company needs $30$ of it.
> > - That leaves about $\$10$ million for a dividend, not $\$350$ million.

## Capital by line of business

Capital is allocated to lines of business to measure their returns and to choose which should grow. Because risks offset, the capital a line adds to the company is less than it would need alone. A line's **marginal capital** is

> $$C_i^{\text{marg}} = C(\text{all lines}) - C(\text{all lines except } i)$$

- $C(\cdot)$ is the capital needed for that set of lines.

The marginal amounts usually add up to less than the total. The rest can be left unallocated, because forcing it onto the lines can make a worthwhile line look unprofitable. [[Risk Capital]] covers the allocation methods.

> [!example]- How much of the total is unallocated? {Example}
> Three lines together need $\$100$ million. Without line A the company needs $\$70$ million, without B $\$75$ million and without C $\$80$ million.
>
> - The marginal amounts are $30$, $25$ and $20$, a total of $\$75$ million.
> - $\$25$ million is unallocated.
> - Dropping line A would release $\$30$ million, even if A alone would need more.

> [!trap] Judging an action by the ratio alone
> Reinsurance that lifts the ratio can still cost more than the capital it releases is worth. Compare its cost with other sources of capital.
