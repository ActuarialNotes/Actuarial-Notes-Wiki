---
id: "f3gb-an-016"
exam: "Exam F3GB"
topic: "Variable Fee Approach"
learning_objective: "Insurance company financial reporting"
difficulty: medium
type: free-entry
bloom: apply
wiki_link:
  - Concepts/Variable+Fee+Approach
  - Concepts/Contractual+Service+Margin
answer: "21.93"
points: 2
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-24
  last_checked_by: agent:validate-chk-f3gb
  content_hash: sha256:257f73733b3e86c07d7bbd48f0f243261593c544acb50a1565d2d21a97b6b78f
  sources:
    - "Commission Regulation (EU) 2021/2036, IFRS 17 Insurance Contracts, paragraphs 45, B104, B111 to B113 and B119, sha256:995b5958e0229e3609fe5e2e0841d54f46dc17deed81af2cc8ce2f207b4ad78a — https://eur-lex.europa.eu/legal-content/EN/TXT/HTML/?uri=CELEX:32021R2036"
  open_findings: 1
  open_critical: 0
  log: .verify/questions/exam-f3gb/f3gb-an-016.md
---

A group savings contract is measured with the variable fee approach. Its contractual service margin (CSM) is \$24.0 million at the start of the year. During the year:

- a rise in share prices increases the insurer's share of the fair value of the underlying funds by \$3.0 million
- the cost of the death guarantees, which relates to future service, rises by \$1.2 million
- 15% of the coverage units are used

The rate locked in at initial recognition was 3%. No contracts were added.

Calculate the CSM at the end of the year, in \$ millions to two decimal places.

## Explanation

Both changes adjust the CSM under this approach, because they alter the fee the insurer will earn for future service.

$$
24.0 + 3.0 - 1.2 = 25.8
$$

The service given this year releases 15% to insurance revenue, which leaves

$$
25.8 \times 0.85 = 21.93
$$

The closing CSM is **\$21.93 million**.

**Common wrong entries**

- **21.01** accretes 3% interest on the opening CSM and leaves out the market changes. That is the general measurement model.
- **24.20** or **22.20** releases 15% of the opening CSM, before the year's adjustments.
- **23.97** adds the rise in the guarantee cost, which reduces the insurer's fee.

Source: IFRS 17, paragraphs 45, B104, B111 to B113 and B119, as adopted in [Commission Regulation (EU) 2021/2036](https://eur-lex.europa.eu/legal-content/EN/TXT/HTML/?uri=CELEX:32021R2036). The figures are the solution's own.
