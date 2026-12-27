---
id: "f2fie-an-244"
exam: "Exam F2FIE"
topic: "Smart Contract"
learning_objective: "Machine learning, neural networks, application of blockchain on insurance"
difficulty: hard
type: multi-part
bloom: evaluate
wiki_link:
  - Concepts/Smart+Contract
  - Concepts/Blockchain
points: 8
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-25
  last_checked_by: agent:validate-chk-f2fie-b
  content_hash: sha256:99807ebcba3a5634b4e6d3143ef42193afc071cd47756a1c8676d2edab1276d1
  sources:
    - "Popovic et al., Understanding blockchain for insurance use cases (2020), sections 2 to 4, sha256:3e6b39a9b0ce81025e93176399493dee61dfb938b0449b17835eb571a7fb843c — https://doi.org/10.1017/S1357321720000148"
    - "NIST, Blockchain Technology Overview (NISTIR 8202), on smart contracts, sha256:8cb346731900118be97a2eaf2a1613b2ed58922eb99ab1b766960932a741d0e6 — https://nvlpubs.nist.gov/nistpubs/ir/2018/NIST.IR.8202.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-f2fie/f2fie-an-244.md
---

An insurer plans drought cover for farmers, run by a smart contract on a blockchain. It pays \$25 for each millimetre by which the season's rain falls short of 250 mm, up to \$1,500 a policy. A public weather service supplies the rainfall figure.

## Part a (2 points)

The service reports 172 mm at the station and a farmer's own gauge shows 140 mm. Calculate the payment, and what it would have been with the farmer's figure.

### Answer

\$1,500 in both cases

### Explanation

- The shortfall is ${}250 - 172 = 78$ mm, worth ${}25(78) = \$1{,}950$. The limit of \$1,500 applies.
- With 140 mm the shortfall is 110 mm, worth \$2,750, and the limit applies again.

The limit is reached at 190 mm. Below that, the farmer's loss can grow and the payment can't.

## Part b (3 points)

The project team says, "The blockchain can't be altered, so farmers can be sure of getting the right payment." Evaluate the statement.

### Explanation

**Sample answer**

The record on the chain is very hard to alter, so the figures and the payment can be checked by anyone later. The rule will also be applied exactly as written.

That doesn't make the payment right. The code uses whatever figure the weather service sends. If the gauge is broken or the feed is hacked, the contract pays the wrong amount and the chain keeps a perfect record of it. The figure can also be correct at the station and wrong for the farm, which is basis risk. A fault in the code would be repeated on every policy.

**What earns credit:** what the chain does guarantee, dependence on the outside data source, and one more way to be wrong.

## Part c (3 points)

Recommend three controls the insurer should have in place before the launch.

### Explanation

**Sample answer**

1. Use several rainfall sources and a rule such as the middle value, so that one bad feed can't decide the payment.
2. Have the code reviewed by an independent party and run it on past seasons. Include a way to pause payments, and an appeal process when a figure is clearly wrong.
3. Explain to farmers in plain words that the payment depends on the station, not on their field, and confirm with lawyers that the contract meets insurance law.

**What earns credit:** three controls that cover the data, the code, and the customer or the law.

Source: Popovic et al., [*Understanding blockchain for insurance use cases*](https://doi.org/10.1017/S1357321720000148) (British Actuarial Journal, 2020), on smart contracts and oracles; NIST, [*Blockchain Technology Overview*](https://nvlpubs.nist.gov/nistpubs/ir/2018/NIST.IR.8202.pdf), IR 8202 (2018). The figures are the solution's own.
