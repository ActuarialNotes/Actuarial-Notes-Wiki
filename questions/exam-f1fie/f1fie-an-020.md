---
id: "f1fie-an-020"
exam: "Exam F1FIE"
topic: "Statistics"
learning_objective: "Mathematics, statistics and stochastic calculus"
difficulty: medium
type: multi-part
bloom: analyze
wiki_link:
  - Concepts/Statistics
  - Concepts/Probability
  - Concepts/Confidence+Interval
points: 9
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-25
  last_checked_by: agent:validate-chk-f1fie-c
  content_hash: sha256:69f0024be8f49fea179775d32df3a72dd76774fcb04662149b201f04a506a8a5
  sources:
    - "1.3.5.2. Confidence Limits for the Mean, definition of the confidence interval, sha256:29730923d203905a9a43748273cf792892562cb0f26fc7ce804f6c008a86b5e9 — https://www.itl.nist.gov/div898/handbook/eda/section3/eda352.htm"
    - "Ahn and Fessler, Standard Errors of Mean, Variance, and Standard Deviation Estimators (2003), sections II.A and II.C, sha256:7fb5078a3d363483831fcd77e56fd000e8802af934e9e5cba9af75e41e848585 — https://web.eecs.umich.edu/~fessler/papers/files/tr/stderr.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-f1fie/f1fie-an-020.md
---

An actuary is setting assumptions for a share index. The last 60 monthly log returns have a mean of 0.60% and a standard deviation of 4.20%. Assume that the returns are independent and normal. For a standard normal $Z$, $P(|Z| < 1.96) = 0.95$ and $P(Z < -0.495) = 0.310$.

## Part a (3 points)

Calculate a 95% confidence interval for the mean monthly return, and convert it to a yearly rate. Use the normal distribution.

### Explanation

The standard error of the mean is ${}4.20\%/\sqrt{60} = 0.542\%$. The interval is

$$0.60\% \pm 1.96(0.542\%) = (-0.46\%,\ 1.66\%)$$

a month. Log returns add up over time, so multiplying by 12 gives **$-5.6\%$ to ${}20.0\%$** a year, around an estimate of 7.2%.

## Part b (2 points)

Taking the estimates as exact, calculate the probability that the index falls over a year.

### Explanation

The yearly log return is normal with a mean of ${}12(0.60\%) = 7.2\%$ and a standard deviation of $\sqrt{12}(4.20\%) = 14.55\%$.

$$P(R < 0) = P\!\left(Z < \frac{0 - 7.2}{14.55}\right) = P(Z < -0.495) = \mathbf{0.31}$$

## Part c (4 points)

The actuary will use the model for two purposes: to value an option on the index, and to project the index over 20 years. Assess how much the uncertainty in part a matters for each. State whether a longer history would solve the problem.

### Explanation

**Option value.** It matters little. An option on a traded index is valued with the risk-free rate in place of the expected return, so the mean isn't used. The volatility is, and it is estimated far more precisely. Its standard error is about ${}4.20\%/\sqrt{2 \times 60} = 0.38\%$, or 9% of the estimate, against 90% for the mean. A volatility implied by current option prices would be better still.

**Projection.** It matters a great deal. The mean compounds for 20 years, and the data can't tell a yearly return of $-5\%$ from one of ${}20\%$. The probability in part b treats the mean as known, so it leaves out the largest source of uncertainty.

**Longer history.** It helps slowly. The width of the interval falls with the square root of the number of months. To estimate the monthly mean within $\pm 0.25\%$ takes $(1.96 \times 4.20/0.25)^2 = 1{,}084$ months, or 90 years. Returns that old may not come from the same distribution. The actuary should use judgment and outside evidence for the mean, and show results for several values of it.

Sources: NIST, *Confidence Limits for the Mean* ([handbook](https://www.itl.nist.gov/div898/handbook/eda/section3/eda352.htm)); Ahn and Fessler, *Standard Errors of Mean, Variance, and Standard Deviation Estimators* ([2003](https://web.eecs.umich.edu/~fessler/papers/files/tr/stderr.pdf)), for the standard error of the standard deviation. The figures are illustrative.
