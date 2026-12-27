---
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:4f0959fd5bead04d7e2f538e9c4144a10874b9fa51e1d9dd4f95ee9c7a4410e9
  sources:
    - "ACLI Life Insurers Fact Book 2025, chapter 6, printed pp.80-82 — https://www.acli.com/-/media/public/pdf/news-and-analysis/publications-and-research/2025fb/6_reinsurance_acli_fact_book_2025.pdf (sha256 de68f5b9131d7b3c9420c6d257dd442c64f628d1b1deef63121b1fad93e557b9)"
    - "NAIC Life and Health Reinsurance Agreements Model Regulation (MO-791, October 2002), NAIC posting, Sections 2-4, pp.1-5 — https://content.naic.org/sites/default/files/model-law-791.pdf (sha256 8f72f1423a345f7d5a3a5e935ffedd7552d8c7fc1295809c935ee4bb5a5f2e56)"
    - "SOA, CP 341 Curated Past Exam Questions and Solutions, September 2026, PDF pp.8-9, 17-20, 36-37 and 55-56 — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-cp-341-questions.pdf (sha256 94be26207a669e8837c8899f7115605d0c9c9691a3a07ace1a73168381da3491)"
    - "American Academy of Actuaries, Asset-Intensive Reinsurance Ceded Offshore From U.S. Life Insurers (February 2024), pp.2 and 12-15 — https://actuary.org/wp-content/uploads/2024/02/risk-brief-bermuda-reinsurance_0.pdf (sha256 847c1632b7d785190303c5c917f928f14ff9dff6abdec7af27b0a1db2564f86e)"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Coinsurance Reinsurance.md
---

**Coinsurance Reinsurance** is life, annuity or health reinsurance in which the reinsurer takes a proportionate share of every cash flow and risk of the reinsured policies, and holds its own share of the reserve. The word also names the share of a loss paid by a policyholder, which is on [[Coinsurance]] and is a separate idea.

For a ceded share $s$, the reinsurer receives $s$ of the premiums and pays $s$ of the death benefits, surrenders and other benefits. It also pays the cedant an **expense allowance**, a percentage of the ceded premium toward commissions, underwriting and administration. The cedant's settlement with the reinsurer each period is

> $$\text{Paid to reinsurer} = s\,(P - B) - a\,s\,P$$

- $P$ is the gross premium on the reinsured policies.
- $B$ is the benefits paid on them.
- $a$ is the allowance rate, which can be set higher in the first policy year, when the cedant's costs are highest.

## Relief from new business strain

In the first year of a policy, expenses and the first reserve often add up to more than the premium. The insurer's statutory surplus falls as it sells, which is new business strain. Coinsurance shares the strain with the reinsurer through the first-year allowance and the ceded reserve.

> [!example]- How much does 80% coinsurance reduce the first-year strain on this block? {Example}
> A new block has premiums of $\$1{,}000$ thousand, death claims of 100, an increase in reserve of 200 and first-year expenses of 1,300. The first-year allowance is 115% of ceded premium. Investment income and tax are ignored.
>
> > [!answer]-
> > - Without reinsurance the gain is $1{,}000 - 100 - 200 - 1{,}300 = -600$.
> > - With 80% ceded, the cedant keeps $0.20(1{,}000 - 100 - 200) = 140$.
> > - It still pays all the expenses, and receives an allowance of $1.15 \times 800 = 920$.
> > - The gain is $140 - 1{,}300 + 920 = -240$. Coinsurance removes $\$360$ thousand of the strain.
> > - The reinsurer's first-year result is $0.80(700) - 920 = -360$, before its own expenses. It has to recover this from later years.

## What moves to the reinsurer

The reinsurer sets up its share of the reserve, and the cedant takes a [[Credit for Reinsurance|reserve credit]] for the same amount. Assets move too, so the reinsurer earns the investment income and carries the asset risks. For a block already in force the assets go across at the start, less a ceding commission, as on [[Inforce Reinsurance#Coinsurance|Inforce Reinsurance]].

The transfer of assets has costs. The cedant loses control of the investments, may realize gains or losses on what it sells, and depends on the reinsurer to pay for as long as the policies last. Two variations leave the assets with the cedant: [[Reinsurance Transaction#Modified coinsurance|modified coinsurance]], which leaves the reserve there as well, and [[Funds Withheld Reinsurance|funds withheld]].

U.S. statutory rules allow the reserve credit only if every significant risk of the business is transferred. A treaty fails, for example, if the cedant must repay the reinsurer's losses, or if the reinsurer can take away surplus at its own option.

## Term insurance and annuities

The risks that must be transferred differ by product:

| Product | Significant risks in the U.S. rules |
| --- | --- |
| Term life | Mortality and [[Lapse\|lapse]] |
| Permanent life | Mortality, lapse, credit quality, reinvestment and disintermediation |
| Immediate annuities | Mortality, credit quality and reinvestment |
| Deferred annuities (single or flexible premium) | Lapse, credit quality, reinvestment and disintermediation |

Term insurance has little or no cash value, so there is little investment risk and coinsurance is a simple way to transfer the risk. Annuity coinsurance is **asset-intensive**: large reserves and the assets behind them move, so the reinsurer's result depends on how the assets perform. The cedant then looks closely at the reinsurer's credit, investment guidelines, [[Reinsurance Credit Risk|collateral]] and its own right to recapture.

> [!trap] Reducing the cedant's expenses by the ceded share
> The cedant still pays all the commission and administration on the policies. The allowance is what the reinsurer pays toward them, so if it is less than the cost of the ceded share, the cedant bears the difference.
