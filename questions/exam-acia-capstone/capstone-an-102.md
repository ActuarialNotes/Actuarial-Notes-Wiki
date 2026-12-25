---
id: "capstone-an-102"
exam: "Exam ACIA-CAPSTONE"
topic: "Sinking Fund"
learning_objective: "A2. Financial mathematics"
difficulty: medium
type: free-entry
bloom: apply
wiki_link:
  - Concepts/Sinking+Fund
answer: "75209"
points: 2
verification:
  status: in_review
  confidence: null
  last_checked: 2026-12-25
  last_checked_by: agent:validate-v1
  content_hash: sha256:41a85a755acd4f9141e6e7b28d6b300d9e13e1a72d0146fa1e49df98c6d98097
  sources: []
  open_findings: 1
  open_critical: 0
  log: .verify/questions/exam-acia-capstone/capstone-an-102.md
---

A borrower can afford to pay \$9,000 at the end of each year for 12 years. Each payment covers interest on a loan at 5.5% and a level deposit into a sinking fund that earns 4.5%. The fund repays the whole loan after 12 years.

Calculate the largest loan the borrower can take. Give your answer in dollars, rounded to the nearest dollar.

## Explanation

If the loan is $L$, each payment is

$$
0.055L + \frac{L}{s_{\overline{12}|0.045}} = 9{,}000
$$

- ${}s_{\overline{12}|0.045} = 15.464032$, so its reciprocal is ${}0.064666$.
- ${}L = 9{,}000/(0.055 + 0.064666) = 75{,}209.21$.

The loan is **\$75,209**.

**Common wrong entries**

- **77,567** is ${}9{,}000\,a_{\overline{12}|0.055}$, the loan that level payments at 5.5% would repay. It treats the deposits as if they earned the loan rate.
- **82,067** is ${}9{,}000\,a_{\overline{12}|0.045}$, which charges the loan at the fund rate.

Source: Finan, [*A Basic Course in the Theory of Interest and Derivatives Markets*](https://departments.central.edu/actsci/files/2011/08/Exam_FM_Study_GuideFinan.pdf), section 39, pp. 353 to 355.
