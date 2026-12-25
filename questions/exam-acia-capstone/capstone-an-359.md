---
id: "capstone-an-359"
exam: "Exam ACIA-CAPSTONE"
topic: "Mean-Variance Optimization"
learning_objective: "A3. Business, economics, and finance"
difficulty: medium
type: multiple-select
bloom: evaluate
wiki_link:
  - Concepts/Mean-Variance+Optimization
answer: "ACD"
points: 1
verification:
  status: unverified
  confidence: null
  last_checked: null
  last_checked_by: null
  content_hash: sha256:c96f1c07c69b77d66870d3b67cffc1828a46b25f380defe9690fa165b282e8bf
  sources: []
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-acia-capstone/capstone-an-359.md
---

A foundation runs a mean-variance optimization with estimates from the last ten years. The result puts 70% in one small market that had very high returns in those years. Which of these are sound criticisms of the result? Select all that apply.

- A) The method favours the class whose expected return is most likely to have been overestimated
- B) The method ignores the correlations between the classes
- C) The method treats two portfolios with the same mean and variance as equally good, even if one has a greater chance of a very large loss
- D) A small change in the expected return of that market could move the weights a long way
- E) The method needs the investor to dislike risk, so a foundation can't use it

## Explanation

**A, C and D are correct.**

- **A**: Past returns that were high by luck enter as high expected returns, and the optimizer buys more of them. Michaud called optimizers "estimation-error maximizers".
- **C**: Only the mean and the variance count. Skewness and fat tails are left out.
- **D**: The weights are sensitive to the expected returns, which are the hardest inputs to estimate.

**Why not the others:**

- **B**: The correlations enter through the covariance matrix. They are the reason the method can find a mix with less risk than its parts.
- **E**: The method does assume that less variance is better at the same return. That is a reasonable description of a foundation, so it is no objection.

Source: Bai, Liu and Wong, *Making Markowitz's Portfolio Optimization Theory Practically Useful* (https://mpra.ub.uni-muenchen.de/74360/1/MPRA_paper_74360.pdf); Wang, *15.401 Lecture Notes, Chapter 7: Portfolio Theory* (https://www.its.caltech.edu/~rosentha/courses/BEM103/Readings/JWCh07.pdf); Actuarial Notes, *Mean-Variance Optimization*.
