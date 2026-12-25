---
id: "capstone-an-342"
exam: "Exam ACIA-CAPSTONE"
topic: "Risk Diversification"
learning_objective: "A3. Business, economics, and finance"
difficulty: medium
type: multiple-choice
bloom: analyze
wiki_link:
  - Concepts/Risk+Diversification
  - Concepts/Correlation
answer: "D"
points: 1
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-25
  last_checked_by: agent:validate-chk-cap-c4b
  content_hash: sha256:8cec2a210032e6fa51522bbe60291f383f4bce635ccece5fe4e8a16eb7d36911
  sources:
    - "Wang, 15.401 Lecture Notes, Chapter 7: Portfolio Theory, sha256:d06173af3c5d0765d12bbe41489433dbc79777e10d3ca363a581a393249a1e0a — https://www.its.caltech.edu/~rosentha/courses/BEM103/Readings/JWCh07.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-acia-capstone/capstone-an-342.md
---

Every share in a market has a standard deviation of 40%, and the correlation between any two is 0.25. An investor holds equal amounts of $n$ shares. What standard deviation does the portfolio approach as $n$ becomes large?

- A) 0%
- B) 8%
- C) 10%
- D) 20%
- E) 40%

## Explanation

**D is correct.** The variance of the portfolio is

$$\frac{0.40^2}{n} + \frac{n-1}{n}(0.25)(0.40^2)$$

The first term goes to zero and the second goes to ${}0.25(0.16) = 0.04$. The standard deviation approaches $\sqrt{0.04} = 20\%$. With 25 shares it is already 21.2%.

**Why not the others:**

- **A**: The risk would vanish only if the shares were uncorrelated. The covariance they share can't be diversified away.
- **B**: This is ${}40\%/\sqrt{25}$, the result for 25 uncorrelated shares.
- **C**: This is ${}0.25 \times 40\%$. The correlation multiplies the variance and not the standard deviation.
- **E**: This is the risk of one share, or of many that move exactly together.

The 20% that is left is market risk. Holding assets from other classes or countries, whose returns have lower correlations with these shares, can reduce it further.

Source: Wang, *15.401 Lecture Notes, Chapter 7: Portfolio Theory* (https://www.its.caltech.edu/~rosentha/courses/BEM103/Readings/JWCh07.pdf); Actuarial Notes, *Efficient Frontier* and *Risk Diversification*.
