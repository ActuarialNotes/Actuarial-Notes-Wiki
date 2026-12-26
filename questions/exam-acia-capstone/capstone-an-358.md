---
id: "capstone-an-358"
exam: "Exam ACIA-CAPSTONE"
topic: "Mean-Variance Optimization"
learning_objective: "A3. Business, economics, and finance"
difficulty: medium
type: multiple-choice
bloom: apply
wiki_link:
  - Concepts/Mean-Variance+Optimization
  - Concepts/Efficient+Frontier
answer: "C"
points: 1
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-25
  last_checked_by: agent:validate-chk-cap-c4b
  content_hash: sha256:86b3d3f49f1b56dc2f7f619c043007e45d69d9a9c9b4512f5bc90f4d4df21e3f
  sources:
    - "Wang, 15.401 Lecture Notes, Chapter 7: Portfolio Theory, sha256:d06173af3c5d0765d12bbe41489433dbc79777e10d3ca363a581a393249a1e0a — https://www.its.caltech.edu/~rosentha/courses/BEM103/Readings/JWCh07.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-acia-capstone/capstone-an-358.md
---

An investor can hold cash at 2.5% and any mix of bonds and shares. These are the expected return and standard deviation of five mixes:

| Mix | Shares | Expected return | Standard deviation |
| :--- | ---: | ---: | ---: |
| 1 | 0% | 4.5% | 7.0% |
| 2 | 20% | 5.2% | 7.2% |
| 3 | 30% | 5.6% | 8.0% |
| 4 | 60% | 6.6% | 11.7% |
| 5 | 100% | 8.0% | 18.0% |

The investor wants the highest expected return for a standard deviation of 6%, without borrowing. Which mix should be combined with cash?

- A) Mix 1
- B) Mix 2
- C) Mix 3
- D) Mix 4
- E) Mix 5

## Explanation

**C is correct.** Combining a mix with cash gives a straight line whose slope is the Sharpe ratio. The best line comes from the mix with the highest ratio:

| Mix | Sharpe ratio |
| :--- | ---: |
| 1 | ${}(4.5 - 2.5)/7.0 = 0.29$ |
| 2 | ${}(5.2 - 2.5)/7.2 = 0.38$ |
| 3 | ${}(5.6 - 2.5)/8.0 = 0.39$ |
| 4 | ${}(6.6 - 2.5)/11.7 = 0.35$ |
| 5 | ${}(8.0 - 2.5)/18.0 = 0.31$ |

With 75% in mix 3 and 25% in cash, the standard deviation is 6% and the expected return is about 4.8%.

**Why not the others:**

- **A**: Mix 1 has the lowest risk of the five on its own. The investor can reduce risk with cash instead, and earns only 4.2% this way.
- **B**: This is close, at just under 4.8%, but its ratio is lower than mix 3's.
- **D**: It earns more than mix 3 when held alone. Once it is diluted to a risk of 6%, it earns 4.6%.
- **E**: The highest expected return comes with the most risk. With two thirds in cash it earns 4.3%.

Source: Wang, *15.401 Lecture Notes, Chapter 7: Portfolio Theory* (https://www.its.caltech.edu/~rosentha/courses/BEM103/Readings/JWCh07.pdf); Actuarial Notes, *Mean-Variance Optimization*.
