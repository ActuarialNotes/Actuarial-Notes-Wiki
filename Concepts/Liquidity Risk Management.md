---
aliases:
  - Liquidity Risk Management Plan
  - Contingency Funding Plan
verification:
  status: verified
  confidence: medium
  last_checked: 2026-12-25
  last_checked_by: agent:validate-v1
  content_hash: sha256:1d49a3e31c4f6d0fba0e1271db185d0b5843fd65c0d291203c26ed6b8748f597
  sources:
    - "IAIS, Application Paper on Liquidity Risk Management (June 2020), sections 3.2 to 3.4, 4, 6 and 7, sha256:63cd8feb0380cad056562e70503ec1b1206d39c258ee7ca761b0044e82b487b9 — https://iais.org/uploads/2022/01/200629-Application-Paper-on-Liquidity-Risk-Management.pdf"
    - "Educational Note: Liquidity Risk Measurement, sections 3 and 4, sha256:0fbd9edefd05ab607638394181d0b40d890fb93966b8cba56e6d01678bc852f5 — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=34599&fid=13386"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Liquidity Risk Management.md
---
**Liquidity risk management** is the set of policies, limits, tests and plans by which an institution makes sure that it can pay what it owes when it falls due, in normal conditions and under stress. For an insurer it joins decisions that are often made apart: what the products promise, what the assets can be sold for, and who acts when cash runs short.

| Element | What it settles |
| --- | --- |
| Risk appetite | The stress the insurer intends to survive, and for how long |
| Limits | The lowest acceptable [[Liquidity Metric\|liquidity ratio]], and the most that may be held in illiquid assets or owed to one client |
| Product design | How quickly, and at what cost, contract holders can take their money |
| Investment guidelines | The amount and quality of liquid assets, and the matching of cash flows |
| Stress testing | Whether the limits hold in severe but plausible scenarios |
| Contingency funding plan | What will be sold or borrowed, in what order, and who decides |
| Monitoring and reporting | Who sees the position, how often, and what triggers escalation |

The board approves the risk appetite, and senior management sets the limits, runs the plan and reports breaches. This division of duties and the elements above follow the International Association of Insurance Supervisors' 2020 [paper on liquidity risk management](https://iais.org/uploads/2022/01/200629-Application-Paper-on-Liquidity-Risk-Management.pdf).

## Product design

A promise to pay on demand at a fixed value creates the largest need, so liquidity is cheapest to control before a product is sold. The designer can use a waiting period, a surrender charge, a market value adjustment, payment by instalments, or a cap on withdrawals by one client. Each makes the product less attractive or cheaper to buy, so the choice is made with pricing. [[Liability-Termination Provision]] compares them.

## Investment guidelines

- Hold a stock of unpledged, highly liquid assets sized to the stress, and not to expected claims.
- [[Cash Flow Matching|Match the timing]] of asset and liability cash flows where the liability can't be surrendered. Such liabilities can back illiquid assets that pay more, such as private loans.
- Limit holdings of any one issuer or type of asset, so that a sale does not move the price.
- Allow for collateral calls on derivatives. A hedge that protects capital can demand cash on the day it loses value.

> [!example]- How much can this insurer move into private loans? {Example}
> A stress would need $\$260$ million of cash within a month. The insurer holds $\$485$ million of liquid assets after haircuts. Its limit is a ratio of 1.25. It proposes to sell government bonds, counted at a haircut of 5%, and buy private loans, which count for nothing.
>
> > [!answer]-
> > - The limit requires $1.25 \times 260 = \$325$ million of sources.
> > - The amount to spare is $485 - 325 = \$160$ million after haircuts.
> > - Each $\$1$ of government bonds sold removes $\$0.95$ of sources, so at most $160/0.95 = \$168$ million can be moved.
> > - If a new product raises the stressed need by $\$60$ million, the requirement becomes $1.25 \times 320 = \$400$ million, and only $85/0.95 = \$89$ million can be moved.

## Stress testing

Scenarios should cover a shock to the whole market, one that affects the insurer alone, such as a downgrade or bad publicity, and both together. The two call for different responses. When only the insurer is affected, its assets can still be sold at normal prices. In a market-wide stress every holder is selling. Several horizons are tested, because a plan that works over a year may fail in the first week.

## Contingency funding plan

A contingency funding plan is written before it is needed. It states

- the early warning signs that start it, such as a rise in surrenders, a widening of the insurer's own credit spread or a rating put on review
- the sources to be used, in order, with the time each takes and the amount expected under stressed prices
- who has authority to act, and how the board, supervisor, agents, clients and rating agencies are told
- how cash can be moved between legal entities, and what prevents it.

A plan is tested by trial sales and drills. A credit line belongs in it only if the lender can't withdraw it.

## Rating agencies

Rating agencies assess whether an insurer could meet a loss of confidence, and they look at its liquid assets, its surrenderable liabilities and its plan. The link runs both ways. Weak liquidity can lower the rating, and a lower rating can bring surrenders by institutional clients, collateral calls and the loss of distributors. An insurer should therefore include its own downgrade among its scenarios.

> [!trap] Relying on capital in place of liquidity
> A well-capitalized insurer can still fail to pay on time. Assets that are worth more than the liabilities do not help on the day if they can't be sold, and raising the capital ratio by buying higher-yielding illiquid assets can make liquidity worse.
