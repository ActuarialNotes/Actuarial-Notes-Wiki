---
id: "f3ila-an-013"
exam: "Exam F3ILA"
topic: "Insurance Risk"
learning_objective: "Risk categories and risk identification"
difficulty: medium
type: multi-part
bloom: apply
wiki_link:
  - Concepts/Insurance+Risk
  - Concepts/Risk
  - Concepts/Parameter+Risk
points: 7
verification:
  status: unverified
  confidence: null
  last_checked: null
  last_checked_by: null
  content_hash: sha256:74a07f077837cc4344a516d5b43d8d51f044c6bc98e74e77913929c200e6d25a
  sources: []
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-f3ila/f3ila-an-013.md
---

A life insurer has 40,000 one-year term policies of \$250,000 each. The assumed probability of death is 0.002 for every policy, and deaths are independent. The assumed rate itself may be wrong: the insurer judges that the true expected claims have a standard deviation of 5% around its estimate.

## Part a (3 points)

Calculate the standard deviation of total claims from random fluctuation alone, and from the possible error in the rate alone.

### Explanation

Expected claims are ${}40{,}000(0.002)(250{,}000) = \$20$ million.

- **Random fluctuation:** ${}250{,}000\sqrt{40{,}000(0.002)(0.998)} =$ **\$2.23 million**.
- **Error in the rate:** ${}0.05(20) =$ **\$1.00 million**.

## Part b (2 points)

Assume that the two are independent. Calculate the coefficient of variation of total claims now, and if the insurer had 400,000 such policies.

### Explanation

| | 40,000 policies | 400,000 policies |
| :--- | ---: | ---: |
| Expected claims | \$20 million | \$200 million |
| Random fluctuation | \$2.23 million | \$7.06 million |
| Error in the rate | \$1.00 million | \$10.00 million |
| Combined | \$2.45 million | \$12.24 million |
| **Coefficient of variation** | **12.2%** | **6.1%** |

The combined figure is ${}\sqrt{2.23^2 + 1.00^2} = 2.45$, and in the same way 12.24.

## Part c (2 points)

Explain what the results say about the benefit of selling more policies.

### Explanation

- Selling more policies reduces **random fluctuation** in proportion to the claims, from 11.2% to 3.5% here.
- It does nothing for an **error in the rate**, which affects every policy in the same way and stays at 5%. However large the block, the coefficient of variation can't fall below 5%.

For the larger block, most of the remaining risk is that the mortality assumption is wrong. The insurer reduces it with better experience studies, by reinsuring, or by offsetting it with annuities.

Source: figures calculated from the facts given. The split between level and volatility risk follows OSFI's *Life Insurance Capital Adequacy Test* guideline (2025), chapter 6.
