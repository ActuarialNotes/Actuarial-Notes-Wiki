---
id: "f2ila-an-020"
exam: "Exam F2ILA"
topic: "Product Risk Profile"
learning_objective: "Relationship between the product features, risks, assumptions, and modelling"
difficulty: hard
type: multi-part
bloom: evaluate
wiki_link:
  - Concepts/Product+Risk+Profile
  - Concepts/Stochastic+Model
points: 5
verification:
  status: verified
  confidence: medium
  last_checked: 2026-12-24
  last_checked_by: agent:validate-chk-f2ila
  content_hash: sha256:6b8292cea4fc717e06bcc5678e3a27be4ac5f53e59315b42d3dc8a91389eff28
  sources:
    - "OSFI, Life Insurance Capital Adequacy Test 2025, Chapter 6, section 6.5, sha256:e41dfd08dce971d8cb540756a5e2099672f2dd601d7cf7dd8a37c3fbcf3ad528 — https://www.osfi-bsif.gc.ca/en/guidance/guidance-library/life-insurance-capital-adequacy-test-2025-chapter-6-insurance-risk"
    - "SOA ILA 101 curated past exam solutions, PDF p. 147, sha256:c4d45189e71a1478fc7b9872e9aba111f3ddec65abd5d5389aacaf9081ea0081 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-ila-101-solutions.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-f2ila/f2ila-an-020.md
---

An insurer models a segregated fund product with a maturity guarantee. On its best-estimate scenario the present value of profit is \$7.0 million. It then runs ten equally likely scenarios, with and without a hedging program. The present values of profit, in \$ millions, are:

| | Scenarios, from worst to best |
| --- | --- |
| Without hedging | –14, –6, 1, 3, 5, 6, 8, 9, 11, 13 |
| With hedging | –5, –2, 0, 1, 2, 3, 4, 4, 5, 6 |

## Part a (1 point)

Calculate the average present value of profit without hedging, in \$ millions to one decimal place.

### Answer

3.6

### Explanation

The ten values add to 36, so the average is **3.6**. This is about half of the best-estimate result of 7.0, because the guarantee costs money in the poor scenarios and brings nothing in the good ones.

## Part b (1 point)

Calculate the average loss in the worst 20% of scenarios without hedging, in \$ millions to one decimal place. Enter the loss as a positive number.

### Answer

10.0

### Explanation

The worst 20% are the two scenarios with –14 and –6. The average loss is ${}(14 + 6)/2 = 10.0$.

## Part c (3 points)

The insurer's risk appetite allows an average loss of up to \$4 million in the worst 20% of scenarios. Recommend whether to hedge, and describe what else belongs in this product's risk profile.

### Explanation

Points to make:

- With hedging the average loss in the worst 20% is ${}(5 + 2)/2 = 3.5$, which is within the limit. Without hedging it is 10.0, which isn't.
- Hedging costs 1.8 of average profit, from 3.6 to 1.8.
- The profile also needs risks that the hedge doesn't remove, such as low lapses when the guarantee is valuable, and the hedge's own mismatch and cost.
- Ten scenarios are too few to measure the tail well.

**Sample answer.** I would hedge. Without hedging the average loss in the worst 20% is \$10.0 million, which is two and a half times the limit. With hedging it is \$3.5 million. The price is half of the average profit, so the insurer should also ask whether \$1.8 million is enough for the capital the product uses, or whether the guarantee should be reduced. The risk profile should also show policyholder behaviour, because owners keep contracts whose guarantee is valuable and the cost then rises. Mortality, expenses, and the difference between the funds and the instruments used to hedge them belong there too. The run should be repeated with many more scenarios, since two values decide the tail here.

Source: Actuarial Notes, *Product Risk Profile* and *Stochastic Model*.
