---
verification:
  status: unverified
  confidence: null
  last_checked: null
  last_checked_by: null
  content_hash: sha256:da3c469d633e98506bda75da7d1857d903ac1059e86f7d05bd5db8f5c7619081
  sources: []
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Decentralized Finance.md
---

**Decentralized Finance** (DeFi) is a set of financial services run by programs on a public blockchain instead of by banks, brokers or insurers. A user can lend, borrow, trade or buy cover by dealing with the program directly.

| Term | Meaning |
| --- | --- |
| Blockchain | A shared ledger copied across many computers, whose past entries can't be changed |
| Smart contract | A program stored on the blockchain that runs by itself when set conditions are met |
| Token | A digital asset recorded on the blockchain, used for payment, as collateral or for voting |
| Oracle | A service that passes outside information, such as prices or weather, to a smart contract |
| Protocol | A financial service built from smart contracts |

## Characteristics

| Characteristic | Benefit | Drawback |
| --- | --- | --- |
| No intermediary | Lower overhead, and no need to trust an institution | Trust moves to the code, which can be faulty, and transaction fees can be high |
| Decentralized | No single point of failure | More complex, with no one clearly accountable |
| Permissionless | Open to anyone with internet access | Barriers remain in moving money on and off the chain |
| Composable | Services can be built on one another | A failure in one spreads to those built on it |
| Transparent and immutable | Anyone can check the code and the transactions | Attackers can study the code too, and a wrong payment can't be reversed |

## Public, private and consortium blockchains

| Type | Who can take part | Suits |
| --- | --- | --- |
| Public | Anyone | Reaching a wide market |
| Private | Approved parties, with specified permissions | A firm that must control access to its data |
| Consortium | A chosen group whose members jointly validate entries | Several institutions sharing records, such as banks settling with each other |

DeFi in the strict sense uses public chains. An insurer or bank may choose another type for its own administration.

> [!example]- Which type of blockchain suits five insurers that want to share reinsurance settlement records? {Example}
> - The records are confidential, so a public chain is unsuitable.
> - No single insurer should control the ledger, so a private chain run by one of them is a poor fit.
> - A consortium chain lets the five validate entries together and keeps others out.

## Main services

- **Exchanges.** A decentralized exchange swaps tokens through smart contracts, using pools of tokens that users supply for a share of the fees. A centralized exchange holds its customers' assets and records trades off the chain. It is easier to use, but customers have to trust it with their assets.
- **Stablecoins.** These tokens are pegged to a currency such as the US dollar. Some are backed by reserves held off the chain. Others, such as Dai, are created by locking up crypto assets worth more than the coins issued.
- **Lending.** Borrowers usually post more collateral than they borrow. If the collateral falls below a set level, it is sold to repay the loan.
- **Derivatives and portfolio services.** Contracts replicate futures, options and managed strategies.

The collateral ratio of a loan is

> $$\text{Collateral ratio} = \frac{\text{Value of collateral}}{\text{Value of loan}}$$

> [!example]- At what price is this borrower's collateral sold? {Example}
> A borrower locks 6 units of a crypto asset priced at $\$2{,}000$ and borrows $\$6{,}000$ of stablecoins. The contract sells the collateral if the ratio falls below $150\%$.
>
> > [!answer]-
> > - The starting ratio is $6(2{,}000)/6{,}000 = 200\%$.
> > - The limit is reached when the collateral is worth $1.5 \times 6{,}000 = \$9{,}000$.
> > - That is a price of $9{,}000/6 = \$1{,}500$, a fall of $25\%$.
> > - The sale is automatic, so a sharp fall in price can trigger many sales at once.

## Decentralized insurance

Most decentralized cover so far is for risks on the blockchain itself, such as a smart contract being hacked or a stablecoin losing its peg. The same functions exist as at an insurer, but they are carried out differently:

| Function | Traditional insurer | Decentralized cover |
| --- | --- | --- |
| Underwriting | Underwriting department | Participants deposit funds in the pools for risks they judge acceptable |
| Capital | Shareholders' or members' surplus | Funds staked in risk pools for a return |
| Pricing | Actuarial rates | Partly from how much capital each pool attracts |
| Claims | Claims department | A vote by members or claim assessors, or an automatic trigger |

**Claims by vote** need members with the expertise to investigate. A protocol can require assessors to stake tokens, some of which are lost for dishonest voting. **Parametric claims** are paid automatically when an oracle reports the trigger event. They are fast and leave no room for dispute, but they need reliable data and may not match the loss suffered.

> [!example]- How does a parametric flight delay cover pay? {Example}
> A smart contract pays $\$250$ to each policyholder whose flight arrives more than three hours late, according to an airline data feed. In one month, 40 insured flights qualify, with one policyholder on each.
>
> > [!answer]-
> > - The contract pays $40 \times 250 = \$10{,}000$ with no claim forms or adjusters.
> > - A passenger whose costs were $\$600$ still receives $\$250$, so the cover can fall short of the loss.
> > - If the feed reports a wrong time, the contract pays wrongly and the payment can't be reversed.

In **peer-to-peer insurance**, members pool their premiums to pay each other's claims, and a reinsurer covers losses above the pool. The reinsurer depends on the platform's underwriting and on its smart contracts, so it should check both before agreeing terms.

## Risks and mitigation

| Risk | Example | Mitigation |
| --- | --- | --- |
| Smart contract | A coding error lets a hacker withdraw the pool | Independent code audits, and rewards for reporting bugs |
| Custody | A lost or stolen private key loses the assets | Controls over keys, and custody cover |
| Price and liquidity | Collateral falls in value, or a token can't be sold | Diversification, hedging and position limits |
| Economic design | A stablecoin loses its peg | Due diligence on how the protocol works |
| Contagion | One protocol's failure spreads to others built on it | Limits on exposure to linked protocols |
| Governance | A small group gains control of the votes | Due diligence on who holds the voting tokens |
| Regulatory | A country restricts or bans the activity | Due diligence on the rules in each market |

> [!trap] Treating an audited smart contract as safe
> An audit lowers the risk and doesn't remove it. Many protocols have been exploited after passing one.

## What it means for an insurer

An insurer can use the technology without giving up its role. Smart contracts can automate premium collection and simple claims, which lowers expenses. Selling through decentralized platforms can reach new customers. Against this, the insurer takes on [[Operational Risk|operational risk]] from code it can't easily correct, volatile assets if premiums or benefits are in a cryptocurrency, and uncertain regulation. It should set internal limits on how much of a cryptocurrency it is exposed to, and give risk management the staff and skills to enforce them.

The decision is a [[Business Strategy|strategic]] one: whether the new market or the saving in cost is worth a [[Business Risk|business risk]] that the firm has little experience of managing. [[Insurtech]] covers the wider use of technology in insurance.
