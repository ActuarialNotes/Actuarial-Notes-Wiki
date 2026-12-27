---
id: "f1ila-an-019"
exam: "Exam F1ILA"
topic: "Guaranteed Minimum Accumulation Benefit"
learning_objective: "Data"
difficulty: medium
type: free-entry
bloom: apply
wiki_link:
  - Concepts/Guaranteed+Minimum+Accumulation+Benefit
answer: "10"
points: 2
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-24
  last_checked_by: agent:validate-v1
  content_hash: sha256:2f017da36422256b9349c6dbf4febe61d494a829610721806724d738ee94f0ee
  sources:
    - "Hardy, Long-Term Actuarial Mathematics Study Note (SOA, ALTAM-21-23), section 3.3, sha256:995033045fafcbfbeb02cd375a7b8548ad9e87089bfee4e37af6bf3493b127e6 — https://www.soa.org/globalassets/assets/files/edu/2023/2023-07-altam-21-23.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-f1ila/f1ila-an-019.md
---

Four segregated fund contracts reach the renewal date of their guaranteed minimum accumulation benefit on the same day. If a contract's fund is below its guarantee, the insurer tops it up.

| Contract | Fund value (\$000) | Guarantee (\$000) |
| :--- | ---: | ---: |
| 1 | 46 | 50 |
| 2 | 80 | 72 |
| 3 | 29 | 35 |
| 4 | 61 | 60 |

Calculate the insurer's total payment on that day, in \$000.

## Explanation

The guarantee applies to each contract on its own. The payment is the amount by which the guarantee exceeds the fund, and never less than zero.

| Contract | Payment |
| :--- | ---: |
| 1 | 4 |
| 2 | 0 |
| 3 | 6 |
| 4 | 0 |

The total is **10**, or \$10,000. The guarantees of contracts 2 and 4 are reset to \$80,000 and \$61,000.

**Common wrong entries**

- **1** nets the totals, 217 of guarantees less 216 of funds. A surplus on one contract can't pay for a shortfall on another.
- **-1** is the same error with the sign reversed.

This is why a valuation needs contract-level data. A file with only the total fund and the total guarantee would show almost nothing owed.

Source: Hardy, *Long-Term Actuarial Mathematics Study Note* ([ALTAM-21-23](https://www.soa.org/globalassets/assets/files/edu/2023/2023-07-altam-21-23.pdf)), section 3.3. The figures are the solution's own.
