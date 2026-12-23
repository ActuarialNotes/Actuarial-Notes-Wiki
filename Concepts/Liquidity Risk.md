---
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-chk-pc-new3
  content_hash: sha256:f5b477a1419ffe9a51a51054365d1e9b51ec88e09c2ac4e4a7da622e9553802d
  sources:
    - "IAIS, Application Paper on Liquidity Risk Management (June 2020), paragraphs 35-47 and sections 3, 6, sha256:63cd8feb0380cad056562e70503ec1b1206d39c258ee7ca761b0044e82b487b9 — https://iais.org/uploads/2022/01/200629-Application-Paper-on-Liquidity-Risk-Management.pdf"
    - "IAIS, Holistic Framework for Systemic Risk in the Insurance Sector (Nov 2019), paragraphs 22-23, sha256:ba5872a8bde2a1f4462a489acb87a1033a37e7cd80a38548e35ac6d77851b058 — https://www.iais.org/uploads/2022/01/191114-Holistic-Framework-for-Systemic-Risk.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Liquidity Risk.md
---

**Liquidity Risk** is the risk that an insurer cannot turn its assets into cash in time to pay what it owes as it falls due. It is a matter of timing. An insurer whose assets are worth more than its liabilities can still fail if it cannot raise cash this week.

A liquidity stress test compares the two sides over a set time. One measure is the liquidity coverage ratio,

> $$\text{Liquidity coverage} = \frac{\sum_i A_i\,(1 - h_i)}{\text{Net cash outflow under stress}}$$

- $A_i$ is the market value of asset class $i$ that can be sold within the time and is not pledged to anyone.
- $h_i$ is its haircut, the part of the value lost in a quick sale under stress.

> [!example]- Can this insurer meet one month of cash needs after a severe windstorm? {Example}
> Figures are in $\$$ millions. Another $\$90$ million is in private loans and real estate, which cannot be sold within a month.
>
> | Asset | Market value | Haircut |
> | :--- | ---: | ---: |
> | Cash | 30 | 0% |
> | Government bonds | 120 | 5% |
> | Corporate bonds | 100 | 20% |
> | Public equities | 60 | 35% |
>
> In the month it must pay claims of 180, expenses of 20 and derivative collateral of 15, and it will collect premiums of 25. Reinsurers owe it 70 for the storm but will pay after 60 days. Of the government bonds, 40 are pledged.
>
> > [!answer]-
> > - Net outflow is $180 + 20 + 15 - 25 = 190$. The reinsurance is left out because it arrives too late.
> > - Government bonds that can be sold are $120 - 40 = 80$.
> > - Stressed value is $30 + 80(0.95) + 100(0.80) + 60(0.65) = 30 + 76 + 80 + 39 = 225$.
> > - Coverage is $225/190 = 1.18$, so the needs are met with $\$35$ million to spare.
> > - Adding the late reinsurance and the pledged bonds would have shown 263 of assets against 120 of needs, a ratio of 2.19.

## Where it comes from

The International Association of Insurance Supervisors (IAIS) lists the main sources for an insurer:

- **Insured events**, such as a catastrophe, or reinsurance that is collectible but slow to arrive.
- **Policyholders**, who may surrender or withdraw.
- **A downgrade**, which can bring demands for collateral or a loss of business.
- **Derivatives and securities lending**, which can call for cash at short notice.
- **Trapped funds**, held in another entity or country and not free to move.

The IAIS regards liquidity risk as lower for some general insurers with steady premiums. It is higher where illiquid assets back liabilities that can be called quickly.

## Liquidity and capital

| | Capital | Liquidity |
| --- | --- | --- |
| Question | Are assets worth enough more than liabilities? | Can cash be paid on the day? |
| Horizon | Often one year or longer | Days to months, up to a year |
| A reinsurance recoverable | An asset, less any doubt that it will be paid | Nothing until it is paid |

A stress that is severe for capital may be mild for liquidity, and the reverse, so each has its own test. The IAIS suggests testing horizons such as one month and three months, and up to one year.

## Managing it

An insurer holds unencumbered, highly liquid assets where they are needed, matches the timing of its cash flows ([[Cash Flow Matching]]) and limits its reliance on any one source of funds. It also keeps a **contingency funding plan**, which says in advance what it will sell or borrow, in what order, and who decides.

> [!trap] Counting on a credit line in the stress
> Lenders can withdraw in the same event that creates the need. The IAIS calls it prudent to assume that off-balance-sheet sources of funding are unavailable, and to treat them as emergency measures in the contingency funding plan.
