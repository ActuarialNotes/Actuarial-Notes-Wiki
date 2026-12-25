---
id: "capstone-an-024"
exam: "Exam ACIA-CAPSTONE"
topic: "ANOVA"
learning_objective: "A5. Predictive analytics"
difficulty: medium
type: multi-part
bloom: analyze
wiki_link:
  - Concepts/ANOVA
  - Concepts/F-Distribution
points: 5
verification:
  status: unverified
  confidence: null
  last_checked: null
  last_checked_by: null
  content_hash: sha256:6feb607cbe4453967d19ea80b08797214d8feb16c9e337d07e3db32f7e4b59ac
  sources: []
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-acia-capstone/capstone-an-024.md
---

An analyst tests whether average claim severity differs among four repair networks, A, B, C and D. A one-way analysis of variance on 44 claims gives this table, in thousands of dollars squared. Some entries are left out.

| Source | Sum of squares | Degrees of freedom |
| :--- | ---: | ---: |
| Between networks | 846 | |
| Within networks | | |
| Total | 4,926 | 43 |

The 95th percentile of the $F$ distribution is 2.84 with 3 and 40 degrees of freedom, and 3.23 with 2 and 40.

## Part a (2 points)

Calculate the $F$ statistic for the test that the four means are equal. Give your answer to two decimal places.

### Answer
2.76

### Explanation

Four networks use 3 degrees of freedom, which leaves ${}43 - 3 = 40$ within the networks. The sum of squares within the networks is ${}4{,}926 - 846 = 4{,}080$.

$$
\begin{align*}
F &= \frac{846/3}{4{,}080/40} \\
&= \frac{282}{102} \\
&= \mathbf{2.76}
\end{align*}
$$

- An answer of 2.46 divides by the total mean square, ${}4{,}926/43$, instead of the mean square within the networks.
- An answer of 2.07 uses 4 degrees of freedom for the networks, not 3.

## Part b (1 point)

What does the test show at the 5% significance level?

- A) The four mean severities are equal
- B) The data are not strong enough evidence that any of the means differ
- C) At least one of the four mean severities differs from the others
- D) All four mean severities are different from each other

### Answer
B

### Explanation

The statistic, 2.76, is below the critical value of 2.84, so the hypothesis of equal means isn't rejected. The answer is **B**.

- **A** goes too far. Failing to reject a hypothesis doesn't prove it.
- **C** would follow if the statistic were above 2.84.
- **D** wouldn't follow even then. A large $F$ says that some difference exists, not that every pair differs.

## Part c (2 points)

The analyst then fits a smaller model in which networks B, C and D share one mean. Its residual sum of squares is 4,220. Calculate the $F$ statistic that tests this model against the one with four separate means. Give your answer to two decimal places.

### Answer
0.69

### Explanation

The smaller model has 2 means instead of 4, so the test has 2 degrees of freedom in the numerator. The denominator comes from the larger model:

$$
\begin{align*}
F &= \frac{(4{,}220 - 4{,}080)/2}{4{,}080/40} \\
&= \frac{70}{102} \\
&= \mathbf{0.69}
\end{align*}
$$

This is far below 3.23, so one mean for B, C and D fits about as well as three.

- An answer of 0.46 divides by 3. Three networks are combined into one, which removes 2 means.
