---
id: "f1fie-an-007"
exam: "Exam F1FIE"
topic: "Jensen's Inequality"
learning_objective: "Mathematics, statistics and stochastic calculus"
difficulty: medium
type: multi-part
bloom: analyze
wiki_link:
  - Concepts/Jensen's+Inequality
  - Concepts/Convexity
points: 8
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-25
  last_checked_by: agent:validate-v1
  content_hash: sha256:92e6b76d5ee8a945b92e163228a7125ac45dd35dbbea3b1dc57bb9c8a98d986f
  sources:
    - "An Introduction to Financial Derivatives: Open Lecture Notes, Exercise 3.6, p.71, sha256:49d8cd318c822708f3ae8ffd88f506c808622ae531c86465b844915e0b1b2cca — https://arxiv.org/pdf/2611.01355"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-f1fie/f1fie-an-007.md
---

An insurer guarantees that a segregated fund will be worth at least \$100 at maturity. Its model has three equally likely values for the fund at maturity: \$60, \$105 and \$150. Ignore discounting, lapses and deaths.

## Part a (2 points)

Calculate the cost of the guarantee in the average scenario, and the expected cost over the three scenarios.

### Explanation

- The average fund value is $(60 + 105 + 150)/3 = \$105$. The guarantee costs nothing at that value.
- The costs in the three scenarios are 40, 0 and 0, so the expected cost is ${}40/3 = \mathbf{\$13.33}$.

## Part b (3 points)

A manager says: "The fund is expected to end above the guarantee, so the guarantee is free." Use Jensen's inequality to explain the error. State what would happen to both figures in part a if the outer scenarios moved to \$45 and \$165.

### Explanation

The cost, $\max(100 - F, 0)$, is a convex function of the fund value $F$. Jensen's inequality says that

$$E[\max(100 - F, 0)] \ge \max(100 - E[F], 0)$$

The manager has worked out the right side, which is zero. The insurer pays in the poor scenario and gets nothing back in the good one, so the expected cost is the left side.

With \$45, \$105 and \$165, the average fund value is still \$105 and the cost there is still zero. The expected cost rises to ${}55/3 = \$18.33$. More uncertainty makes the guarantee dearer, even with no change in the average.

## Part c (3 points)

The insurer also holds a 20-year zero-coupon bond paying \$100. Its yield next year is uncertain, with a mean of 4% and a standard deviation of 1.2%. Ignore the passage of time. Estimate by how much the uncertainty raises the expected price above the price at a 4% yield, using a second-order approximation. State who benefits.

### Explanation

For $f(y) = 100(1+y)^{-20}$ the second derivative is

$$f''(y) = 100(20)(21)(1+y)^{-22}, \qquad f''(0.04) = 17{,}722$$

The gap is approximately

$$\tfrac12 f''(0.04)\operatorname{Var}(y) = \tfrac12(17{,}722)(0.012^2) = \mathbf{\$1.28}$$

on a price of ${}100(1.04)^{-20} = \$45.64$.

The holder of a convex position benefits. The insurer gains from convexity on this bond and loses from it on the guarantee, where it has sold the option.

Source: Lorig, *An Introduction to Financial Derivatives* ([lecture notes](https://arxiv.org/pdf/2611.01355)), Exercise 3.6, for the inequality. The figures are illustrative.
