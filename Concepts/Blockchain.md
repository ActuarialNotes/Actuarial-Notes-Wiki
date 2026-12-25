---
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-25
  last_checked_by: agent:validate-chk-f2fie-b
  content_hash: sha256:0ba106eb464926adfacd03aacb8a372faf155232c68e2c8b8862c5b27ecbcb3c
  sources:
    - "Popovic et al., Understanding blockchain for insurance use cases (2020), sections 2 to 5, sha256:3e6b39a9b0ce81025e93176399493dee61dfb938b0449b17835eb571a7fb843c — https://doi.org/10.1017/S1357321720000148"
    - "NIST, Blockchain Technology Overview (NISTIR 8202), on consensus and permissions, sha256:8cb346731900118be97a2eaf2a1613b2ed58922eb99ab1b766960932a741d0e6 — https://nvlpubs.nist.gov/nistpubs/ir/2018/NIST.IR.8202.pdf"
    - "Ethereum Foundation, Hard fork completed (July 20, 2016), whole page, sha256:9494029d48057d856b0af83328ab164372ddf883544d0fbbd496eeb2a83d2cff — https://blog.ethereum.org/2016/07/20/hard-fork-completed"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Blockchain.md
---

A **Blockchain** is a shared database that many parties keep identical copies of and update by agreed rules, without a central authority. Records are added in groups called **blocks**. Each block carries a fingerprint of the one before it, so a change to an old record shows at once.

Four features distinguish it from an ordinary database:

- **Distributed.** Every participant holds the same verified record, so there is nothing to reconcile.
- **Decentralized.** No single party maintains or checks it, and no single failure stops it.
- **Tamper-resistant.** Altering a record would mean altering every later block on most of the copies.
- **Transparent.** Those with access can audit the whole history.

## Components

| Component | What it does |
| :--- | :--- |
| Cryptographic hash | Turns data of any length into a short code of fixed length. The smallest change gives a different code, and the data can't be worked out from it |
| Digital signature | Proves that a change came from the holder of a private key |
| Merkle tree | Combines the hashes of many records into one, so that any record can be checked quickly |
| Consensus mechanism | The rules by which the participants agree on the next block |

The header of block $n$ contains the hash of the block before it:

> $$H_n = h(H_{n-1},\ \text{Merkle root}_n,\ \text{other header data})$$

- $h$ is the hash function and $H_n$ the fingerprint of block $n$.

> [!example]- What happens if someone changes a claim recorded in block 50 of 60? {Example}
> - The hash of the claim changes, so the Merkle root of block 50 and its fingerprint $H_{50}$ change.
> - Block 51 still holds the old $H_{50}$, so the two no longer match.
> - To hide the change, the attacker has to rebuild blocks 50 to 60 and get the network to accept them.
> - On a proof-of-work chain that needs more than half of the network's computing power, which is called a 51% attack.

## Consensus mechanisms

| Mechanism | Who adds the next block | Usual setting | Weakness |
| :--- | :--- | :--- | :--- |
| Proof of work | The first to solve a hard puzzle | Open to anyone | Uses a great deal of electricity |
| Proof of stake | One chosen from those who have put up the network's own currency, and who can lose it | Open to anyone | Power goes to those who hold the most |
| Proof of authority | Known, trusted parties | Members only | Works only within a closed group |

A **permissionless** blockchain lets anyone join and add records. A **permissioned** one is run by a company or group of companies, who choose the members. The second is faster and more private and gives up some of the decentralization, so it is the usual choice for insurers.

## Cryptocurrencies and tokens

A **cryptocurrency**, such as Bitcoin, is a digital currency whose ownership is recorded on a blockchain. It pays those who maintain an open network. A **token** is a digital claim on something else, such as a share in a pool of insurance risk. For an insurer, a cryptocurrency can be:

- A means of paying premiums and claims without a bank, which leaves the insurer with price risk unless it converts the money at once.
- An investment, with large price swings and an uncertain accounting and capital treatment.
- Property to be insured, for example against theft of the private keys.

## Uses in insurance

| Use | Problem | What the blockchain adds | Obstacle |
| :--- | :--- | :--- | :--- |
| Claims processing | Manual steps and claims made twice | A [[Smart Contract\|smart contract]] pays when a trusted source reports the event, and a shared record exposes double claims | Few events can be verified so simply |
| Reinsurance and swaps | Settlement takes months, because each party reconciles its own data | One record of premiums and claims, with payments made automatically | No common standard |
| Tokenization of insurance risk | Fees to intermediaries and little information for investors | A block of business is turned into tokens, and its cash flows are open to those who hold them | Unclear securities law |
| Decentralized use of data | Customer and sensor data sit in separate systems | Customers keep their own data and choose who sees it | Needs a change in habits |

## Adoption

The Institute and Faculty of Actuaries' working party on the subject divides adoption into five stages:

1. **Opportunity.** Consider how a blockchain could improve a process or allow a new one, and what doing nothing would risk.
2. **Planning.** Ask whether a blockchain is needed at all, choose the type and write a business case.
3. **Pilot.** Test that the idea does what the business case says, and agree the roles of the parties.
4. **Implementation.** Build the systems, train staff and go live.
5. **Business as usual.** Review the controls, the partners and the sources of outside data regularly.

> [!example]- Does this insurer need a blockchain? {Example}
> - An insurer wants its three claims offices to share one record. It owns all three.
> - The parties already trust one authority, so an ordinary central database is cheaper and faster.
> - The answer could change if the record were shared with ten competing insurers, none of which would let another run it.

## Risks and challenges

- **Cost.** Standards are still emerging, skilled people are scarce and most early trials in insurance didn't reach production.
- **Network effect.** The benefit depends on others joining, and competitors may not want to share data or rely on a system someone else owns.
- **Security.** Code can contain errors, private keys can be lost, and a mistake can't easily be reversed.
- **Bad data.** The chain protects a record after it is entered. It can't tell whether the record was true.
- **Law.** A right to have personal data deleted conflicts with a record that can't be changed. One answer is to keep the data elsewhere and store only its hash or a pointer. The legal status of tokens and smart contracts also varies.
- **Culture.** Staff and partners have to accept a new way of working.

> [!trap] Taking tamper-resistant to mean true
> A false claim entered on a blockchain is a false claim that nobody can remove.
