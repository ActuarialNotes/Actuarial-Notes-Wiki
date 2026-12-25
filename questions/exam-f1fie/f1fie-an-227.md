---
id: "f1fie-an-227"
exam: "Exam F1FIE"
topic: "Dynamic Policyholder Behavior"
learning_objective: "Guaranteed investment products and annuities"
difficulty: medium
type: multiple-choice
bloom: analyze
wiki_link:
  - Concepts/Dynamic+Policyholder+Behavior
answer: "D"
points: 2
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-25
  last_checked_by: agent:validate-chk-f1fie-b
  content_hash: sha256:2929f79792d5daf0e44d1806b93eaa534b3800471cc14156aeae2ed113a72f17
  sources:
    - "American Academy of Actuaries, Considerations Regarding Dynamic Lapses in Actuarial Modeling (December 2023), lapses when a guarantee is in the money, and when interest rates rise, sha256:6c4b6f762b4b7c40c30af3dd56c61f3ae3729578e4b6ff9dec744359c766c84e — https://actuary.org/wp-content/uploads/2023/12/life-paper-dynamic-lapses_0.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-f1fie/f1fie-an-227.md
---

An insurer models two blocks with fixed lapse rates taken from its average experience:

- **Block 1:** segregated funds invested in equities, with a guaranteed amount at maturity.
- **Block 2:** deferred annuities credited a fixed rate, past their surrender charge period, that pay book value on surrender. Bonds of longer duration back them.

Policyholders in fact respond to markets. In which scenario does the fixed lapse rate understate the insurer's loss on each block?

- A) Block 1 when equities rise. Block 2 when interest rates fall.
- B) Block 1 when equities rise. Block 2 when interest rates rise.
- C) Block 1 when equities fall. Block 2 when interest rates fall.
- D) Block 1 when equities fall. Block 2 when interest rates rise.

## Explanation

The correct answer is **D**.

- **Block 1:** When equities fall, the guarantee is worth more than the fund. Fewer policyholders lapse than the model assumes, so the insurer pays the guarantee on more contracts.
- **Block 2:** When interest rates rise, competitors credit more than the insurer does. More policyholders surrender than the model assumes. The insurer pays them book value and sells bonds that are worth less than book value.

The loss comes from too few lapses on one block and too many on the other.

**Why not the others**

- **(A)** Both scenarios are the wrong way round. When rates fall, holders of Block 2 keep a credited rate that has become attractive, and no bonds are sold at a loss to pay surrenders.
- **(B)** Block 2 is right. When equities rise, the guarantee in Block 1 is out of the money and costs little, though the extra lapses do lose future fees.
- **(C)** Block 1 is right, and Block 2 has the wrong direction for the reason given under A. If the annuities also carry a high minimum credited rate, low interest rates bring a different loss, from policyholders who stay.

Source: American Academy of Actuaries, [*Considerations Regarding Dynamic Lapses in Actuarial Modeling*](https://actuary.org/wp-content/uploads/2023/12/life-paper-dynamic-lapses_0.pdf) (2023), for the effect of guarantees in the money on lapses, and for surrenders of deferred annuities when interest rates rise. The blocks are illustrative.
