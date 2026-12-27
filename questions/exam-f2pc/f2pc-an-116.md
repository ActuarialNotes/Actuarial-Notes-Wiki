---
id: "f2pc-an-116"
exam: "Exam F2PC"
topic: "Risk Diversification"
learning_objective: "IFRS17 financial reporting"
difficulty: hard
type: multi-part
bloom: analyze
wiki_link:
  - Concepts/Risk+Diversification
  - Concepts/Risk+Adjustment+for+Non-Financial+Risk
points: 6
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-chk-pc-new2
  content_hash: sha256:ccf1676c7a123ea5484446c5ce57410c7226fcdbc0c3df42b8904d6bdd759755
  sources:
    - "CIA educational note, IFRS 17 Risk Adjustment for Non-Financial Risk for P&C Insurance Contracts (August 2024), pp. 12-14, sha256:c34ba39e72404117d9827b3a71f478242b379024de017eea798f7f0e337d9d71 — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=348400&fid=348401"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-f2pc/f2pc-an-116.md
---

A Canadian insurer calculates its risk adjustment for non-financial risk under IFRS 17 at the level of the whole entity, and then allocates it to portfolios. The stand-alone risk adjustments, in millions of dollars, are:

| Portfolio | Stand-alone risk adjustment |
| --- | ---: |
| Automobile | 24.0 |
| Property | 10.0 |
| Liability | 16.0 |

The selected correlations are 0.50 between automobile and liability, 0.25 between automobile and property, and 0.25 between property and liability. Aggregate with

$$RA = \sqrt{\sum_i \sum_j \rho_{ij}\, RA_i\, RA_j}$$

## Part a (1.5 points)

Calculate the risk adjustment of the entity and the benefit of diversification.

### Explanation

$$RA^2 = 24^2 + 10^2 + 16^2 + 2(0.50)(24)(16) + 2(0.25)(24)(10) + 2(0.25)(10)(16) = 1{,}516$$

The risk adjustment is **\$38.9 million**. The stand-alone amounts add up to \$50.0 million, so the diversification benefit is **\$11.1 million**, or 22%.

## Part b (2.5 points)

Allocate the entity's risk adjustment to the portfolios in two ways:

- in proportion to the stand-alone amounts
- by marginal impact, which is the fall in the entity's risk adjustment when a portfolio is removed, scaled so that the total agrees

### Explanation

| Portfolio | Proportional | Entity without it | Marginal impact | Scaled |
| --- | ---: | ---: | ---: | ---: |
| Automobile | **18.7** | 20.9 | 18.1 | **21.4** |
| Property | **7.8** | 34.9 | 4.1 | **4.8** |
| Liability | **12.5** | 28.2 | 10.7 | **12.7** |
| **Total** | 38.9 | | 32.8 | 38.9 |

- Proportional: each stand-alone amount times ${}38.94/50.0 = 0.779$.
- Without property, for example: $\sqrt{24^2 + 16^2 + 2(0.50)(24)(16)} = 34.87$, so its marginal impact is ${}38.94 - 34.87 = 4.07$.
- Scaling factor: ${}38.94/32.84 = 1.186$.

## Part c (2 points)

The property manager argues for the marginal method and the automobile manager for the proportional method. Explain the difference in results. Then state one condition that should be met before the insurer reflects diversification between portfolios in its risk adjustment at all.

### Explanation

**The difference.** Property has a low correlation with the other two, so adding it to them increases total risk by much less than its stand-alone amount. The marginal method gives property the credit for this. The proportional method gives every portfolio the same 22% discount, whatever its correlations. Automobile is the largest portfolio and is closely tied to liability, so it gets less credit under the marginal method.

IFRS 17 prescribes neither method. The insurer should choose one that reflects the risk of each portfolio and use it consistently.

**The condition.** The risk adjustment is the compensation the entity requires for bearing non-financial risk. The insurer should be able to show that diversification lowers the compensation it requires, for example because its pricing already allows for it. If its pricing ignores diversification between portfolios, the benefit is harder to justify. It should also check that the correlations still hold at the confidence level used.

These points are in the CIA's educational note *IFRS 17 Risk Adjustment for Non-Financial Risk for Property and Casualty Insurance Contracts* (August 2024), pp. 12–14.
