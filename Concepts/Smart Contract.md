---
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-25
  last_checked_by: agent:validate-chk-f2fie-b
  content_hash: sha256:197a2bde8c392a08a1686c5fb041e8f4e6f95e6e6308ebe19a7b2aa7c120bf41
  sources:
    - "Popovic et al., Understanding blockchain for insurance use cases (2020), sections 2 to 4, sha256:3e6b39a9b0ce81025e93176399493dee61dfb938b0449b17835eb571a7fb843c — https://doi.org/10.1017/S1357321720000148"
    - "NIST, Blockchain Technology Overview (NISTIR 8202), on smart contracts, sha256:8cb346731900118be97a2eaf2a1613b2ed58922eb99ab1b766960932a741d0e6 — https://nvlpubs.nist.gov/nistpubs/ir/2018/NIST.IR.8202.pdf"
    - "Ethereum Foundation, Hard fork completed (July 20, 2016), whole page, sha256:9494029d48057d856b0af83328ab164372ddf883544d0fbbd496eeb2a83d2cff — https://blog.ethereum.org/2016/07/20/hard-fork-completed"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Smart Contract.md
---

A **Smart Contract** is a program stored on a [[Blockchain|blockchain]] that carries out agreed actions by itself when set conditions are met. The participants' computers run the same code and must reach the same result, which is then recorded on the chain. It may not be a contract in law, though it can be used to carry one out.

A smart contract for an insurance payment works in four steps:

1. The parties agree the terms, which are written as code.
2. The code and the money that backs it are placed on the blockchain.
3. A source outside the chain, called an **oracle**, reports the event.
4. If the report meets the condition, the code pays the policyholder.

The payment rule is a function of the reported figure $x$, such as

> $$\text{Payment} = \begin{cases} 0 & x \ge T \\ \min\left[M,\ c\,(T - x)\right] & x < T \end{cases}$$

- $T$ is the trigger, $c$ the payment for each unit below it and $M$ the most that can be paid.

> [!example]- What does this rainfall policy pay? {Example}
> A farmer's policy pays $\$40$ for each millimetre by which the season's rain falls short of 300 mm, up to $\$6{,}000$. The weather service reports 210 mm.
>
> > [!answer]-
> > - The shortfall is $300 - 210 = 90$ mm.
> > - The payment is $\min(6{,}000,\ 40 \times 90) = \$3{,}600$, sent without a claim form.
> > - If the farmer's own field had 170 mm of rain, the payment is still $\$3{,}600$. The gap between the payment and the loss is [[Basis Risk|basis risk]].

## Where it suits insurance

It suits [[Insurtech#Parametric insurance|parametric insurance]], where a public figure decides the payment. Examples are flight delays, wind speed and earthquake strength. It also suits the regular payments of a reinsurance treaty or a [[Longevity Swap|longevity swap]], once the parties agree on the data.

It doesn't suit a claim that needs judgment. Code can't decide whether a driver was careless or what a fair repair costs.

| | Ordinary contract | Smart contract |
| :--- | :--- | :--- |
| Terms | Written in words, open to interpretation | Written in code, which does exactly what it says |
| Performance | Each side acts, and can refuse | Automatic |
| Cost of a claim | Handling and disputes | Very low, once the code is built |
| Correcting a mistake | By agreement or in court | Difficult once the code has run |

## The oracle problem

The code trusts whatever the oracle sends. If the source is wrong, late or hacked, the contract pays the wrong amount and nothing on the chain shows it. An oracle is also a single point of failure in a system meant to have none. Several independent sources, with a rule such as taking the middle value, reduce the risk.

## Other risks

- **Errors in the code.** In 2016 an attacker took more than $\$50$ million of the Ether held by a fund called The DAO, using a flaw in its smart contracts. The Ethereum chain had to be split to undo it.
- **Legal status.** It isn't clear everywhere that a court would treat the code as a contract. In 2019 a UK expert group concluded that smart contracts can be enforced under English law.
- **Money tied up.** Funds that back the payments are held on the chain, so they can't be invested elsewhere.
- **Changes.** A new law or an unforeseen event can require a change that the code doesn't allow.

> [!trap] Thinking the code checks the facts
> A smart contract checks that a condition is met in its data. It can't tell whether the data matches what happened.
