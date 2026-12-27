---
id: "f1ila-an-031"
exam: "Exam F1ILA"
topic: "Layer of Insurance"
learning_objective: "Principles of valuation – advanced topics"
difficulty: medium
type: free-entry
bloom: apply
wiki_link:
  - Concepts/Layer+of+Insurance
  - Concepts/Reinsurance
answer: "1.12"
points: 2
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-24
  last_checked_by: agent:validate-v1
  content_hash: sha256:94bb2e7c64dc932634d1891e7c483d55cf3b9ad567969776b9553622a3997bc9
  sources:
    - "Bahnemann, Distributions for Actuaries, CAS Monograph 2 (2015), chapter 5, sections on excess and layer claim sizes, PDF pp. 154 and 161-162, sha256:d4d172f9646852ab018ae3f0df95e5fbdbfabda4db55d6d4596977ed2eaa3ef8 — https://www.casact.org/sites/default/files/2021-03/8_Bahnemann.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-f1ila/f1ila-an-031.md
---

A life insurer expects its total death claims for next year to follow this distribution:

| Total claims (\$ millions) | Probability |
| ---: | ---: |
| 10 | 0.50 |
| 14 | 0.30 |
| 20 | 0.15 |
| 30 | 0.05 |

It buys stop-loss reinsurance that pays 80% of the claims in a layer of \$10 million above \$14 million. Calculate the reinsurer's expected payment, in \$ millions to two decimal places.

## Explanation

The layer runs from \$14 million to \$24 million.

| Total claims | Amount in the layer | Probability | Product |
| ---: | ---: | ---: | ---: |
| 10 | 0 | 0.50 | 0.00 |
| 14 | 0 | 0.30 | 0.00 |
| 20 | 6 | 0.15 | 0.90 |
| 30 | 10 | 0.05 | 0.50 |

The expected amount in the layer is ${}0.90 + 0.50 = 1.40$. The reinsurer pays 80% of it:

$$
0.80 \times 1.40 = 1.12
$$

The expected payment is **\$1.12 million**.

**Common wrong entries**

- **1.40** leaves out the 80% share.
- **1.36** ignores the upper limit and counts \$16 million of the largest outcome.

The expected claims are \$13.7 million, which is below the layer. Putting the average through the treaty would give a payment of zero.

Source: the solution's own calculation, from the definition of an expected value.
