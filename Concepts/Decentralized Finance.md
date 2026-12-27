---
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:f6930c7534d6d0af7beee66d4f5d048e1644488214606c8edbcdb72840b0bf38
  sources:
    - "FSB, The Financial Stability Risks of Decentralised Finance (Feb 2023), pp. 1-3 and sections 1-3 — https://www.fsb.org/uploads/P160223.pdf (sha256 1c4ab05c1f47b09acc6b90c36598590400c954bc69c4c27e9815edce3c227639)"
    - "SOA Research Institute, Decentralized Finance for Actuaries (Mar 2022), pp. 6-20, 25 — https://www.soa.org/globalassets/assets/files/resources/research-report/2022/decentralized-finance.pdf (sha256 af29af47eb4b3ffe221a884d31d8010e9cb631abec3f03b854286b2713b63b87)"
    - "SOA Research Institute, Decentralized Insurance Alternatives (September 2022), section 2 and section 3 (demand, correlated protocol risk, parametric cover) — https://www.soa.org/globalassets/assets/files/resources/research-report/2022/decentralized-ins-alt.pdf (sha256 c7c112262ab16a99bf528f506682304b878bb70eb813af3b1e3a58a6fca78ab2)"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Decentralized Finance.md
---

**Decentralized Finance** (DeFi) is a set of financial services for crypto-assets that run on public blockchains through self-executing programs, with the aim of replacing intermediaries such as banks, exchanges and brokers. The services rest on four layers:

1. **Permissionless blockchains**, which anyone can use, record and settle the transactions.
2. **Smart contracts** are programs stored on the blockchain that execute when their conditions are met.
3. **DeFi protocols** are sets of smart contracts that provide one service, such as lending.
4. **Decentralized applications** are the interfaces through which users reach the protocols.

Protocols can be combined, so the token issued by one can be used as collateral in another.

## Services

| Traditional service | DeFi form |
| :--- | :--- |
| Exchange | An automated market maker applies preset rules to trade against a pool of tokens supplied by users |
| Bank deposits and loans | Lenders deposit tokens in a pool, and borrowers post collateral worth more than the loan |
| Money | A stablecoin aims to hold a fixed value against a currency, backed by reserves, by crypto collateral or by an algorithm |
| Insurance | Members of a pool cover risks such as the failure of a smart contract |

Borrowers are not assessed for credit, so a loan is controlled by its collateral ratio, which is

> $$\text{Collateral ratio} = \frac{\text{Market value of collateral}}{\text{Amount borrowed}}$$

> [!example]- How far can the token's price fall before this loan is liquidated? {Example}
> A borrower posts 100 tokens worth $\$30$ each and borrows $\$1{,}800$ in a stablecoin. The protocol liquidates the collateral when the ratio falls below 125%.
>
> - The collateral ratio is $3{,}000/1{,}800 = 167\%$.
> - The ratio reaches 125% when the collateral is worth $1.25 \times 1{,}800 = \$2{,}250$.
> - That is a token price of $\$22.50$, a fall of 25%.
> - A larger fall triggers a sale of the collateral by the program, with no decision by a lender.

## Risks

The Financial Stability Board's 2023 report found that DeFi performs much the same functions as traditional finance and shares its weaknesses:

- **Liquidity and maturity mismatch**, as when depositors can leave a pool at once.
- **Leverage**, with automatic liquidations that can push prices down and set off more of them.
- **Interconnectedness**, since protocols rely on each other's tokens.
- **Operational fragility**, from coding errors, attacks, and dependence on outside price feeds (oracles) and on bridges between blockchains.

The degree of decentralization varies widely, and control can rest with a small group of developers or token holders. The report judged the links to traditional finance to be limited at that date.

## Relevance to insurers

Decentralized pools already sell cover for on-chain risks, such as the failure of a smart contract. A 2022 Society of Actuaries report found that traditional insurers hesitated to do so, because data and underwriting expertise were limited. Smart contracts can also run parametric cover for risks outside the blockchain, such as flight delay, in which a payment depends on a measured event.

> [!example]- How could a smart contract pay a flight delay claim? {Example}
> - The policy terms are coded as a payment of $\$200$ if arrival is more than three hours late.
> - An oracle supplies the recorded arrival time.
> - The contract pays when the condition is met, with no claim form or adjuster.
> - The remaining risks are an error in the code or in the oracle's data, and basis risk, since the passenger's loss can differ from $\$200$.

Cover for on-chain risks is hard to diversify. Protocols on the same blockchain can fail together, so a pool that insures many of them can face many claims from one event.

> [!trap] Reading over-collateralization as safety
> Collateral protects a lender only if it can be sold at the price assumed. When many loans hold the same falling token, the liquidations happen together and the price realized can be below the loan.
