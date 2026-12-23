---
id: "f1pc-an-008"
exam: "Exam F1PC"
topic: "Cross-Selling"
learning_objective: "Portfolio analytics"
difficulty: medium
type: multi-part
bloom: apply
wiki_link:
  - Concepts/Cross-Selling
points: 4
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:404a6489fe46f4926961075fd751a2eb2d4956bd022384fb1ad8f80772f8c975
  sources:
    - "Kaishev, Nielsen and Thuring, Optimal customer selection for cross-selling of financial services products (2013), accepted version, sections 2 and 5, pp. 5, 12, 14, https://openaccess.city.ac.uk/id/eprint/15206/1/Kaishev%20et%20al.%20%282012%29%20ESWA.pdf, sha256:5b36eb89201aa9871e61a90eb3db7c890f186d14d2a8d636cc72a128a554afd8"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-f1pc/f1pc-an-008.md
---

An insurer plans to offer travel insurance to its home insurance customers. The premium is \$150, and approaching a customer costs \$2. Assume that a customer's decision to buy is independent of the cost of claims.

| Group | Customers | Probability of buying | Expected claims and expenses if sold |
|---|---|---|---|
| 1 | 4,000 | 9% | \$132 |
| 2 | 6,000 | 5% | \$90 |
| 3 | 5,000 | 4% | \$95 |
| 4 | 3,000 | 2% | \$70 |

## Part a (2.5 points)

Calculate the expected profit from approaching one customer in each group, and state which groups the insurer should approach.

### Explanation

The expected profit for one customer is the probability of buying times the margin, less the cost of the approach.

| Group | Margin | Expected profit |
|---|---|---|
| 1 | \$18 | 0.09 × 18 - 2 = -\$0.38 |
| 2 | \$60 | 0.05 × 60 - 2 = \$1.00 |
| 3 | \$55 | 0.04 × 55 - 2 = \$0.20 |
| 4 | \$80 | 0.02 × 80 - 2 = -\$0.40 |

The insurer should approach groups 2 and 3.

Source for the method: Kaishev, Nielsen and Thuring, "Optimal customer selection for cross-selling of financial services products", *Expert Systems with Applications* 40(5), 2013.

## Part b (1.5 points)

The budget covers 5,000 customers. The marketing department would approach the customers most likely to buy. Calculate the difference in expected profit between its choice and the best choice.

### Explanation

Marketing would choose all 4,000 in group 1 and 1,000 in group 2:

$$4{,}000(-0.38) + 1{,}000(1.00) = -\$520$$

The best choice is 5,000 customers from group 2:

$$5{,}000(1.00) = \$5{,}000$$

The difference is \$5,520.
