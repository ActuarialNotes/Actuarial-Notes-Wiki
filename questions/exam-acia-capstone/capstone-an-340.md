---
id: "capstone-an-340"
exam: "Exam ACIA-CAPSTONE"
topic: "Efficient Frontier"
learning_objective: "A3. Business, economics, and finance"
difficulty: medium
type: multi-part
bloom: analyze
wiki_link:
  - Concepts/Efficient+Frontier
  - Concepts/Correlation
  - Concepts/Risk+Diversification
points: 8
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-25
  last_checked_by: agent:validate-c4check
  content_hash: sha256:f5d465fadb3c29f983cee6f3114a6cdc97e5c3819ae2f4b9b64e0a3d5d0f536f
  sources:
    - "https://www.nobelprize.org/prizes/economic-sciences/1990/press-release/"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-acia-capstone/capstone-an-340.md
---

A fund can invest in shares, with an expected return of 8.0% and a standard deviation of 16%, and bonds, with an expected return of 4.5% and a standard deviation of 10%.

## Part a (3 points)

Calculate the standard deviation of a fund with half in each if the correlation is (i) 1, (ii) 0.25 and (iii) -1.

### Answer
(i) 13.0%; (ii) 10.4%; (iii) 3.0%

### Explanation

$$\sigma_p^2 = (0.08)^2 + (0.05)^2 + 2(0.08)(0.05)\rho = 0.0089 + 0.008\rho$$

- (i) $\sqrt{0.0169} = 13.0\%$, the weighted average of the two.
- (ii) $\sqrt{0.0109} = 10.4\%$.
- (iii) $\sqrt{0.0009} = 3.0\%$.

The expected return is 6.25% in each case. Only the risk depends on the correlation.

## Part b (3 points)

With a correlation of 0.25, find the mix with the least risk, its standard deviation and its expected return.

### Answer
21.7% in shares; standard deviation 9.3%; expected return 5.3%

### Explanation

- The covariance is ${}0.25(0.16)(0.10) = 0.004$.
- The weight on shares is $\dfrac{0.01 - 0.004}{0.0256 + 0.01 - 0.008} = 0.217$.
- The standard deviation is $\sqrt{0.217^2(0.0256) + 0.783^2(0.01) + 2(0.217)(0.783)(0.004)} = 9.3\%$.
- The expected return is ${}0.217(8.0\%) + 0.783(4.5\%) = 5.3\%$.

## Part c (2 points)

A trustee wants to hold only bonds "because they are the safest asset". Respond, using the efficient frontier.

### Explanation

- A fund with only bonds has a standard deviation of 10.0% and an expected return of 4.5%. The mix in part b has less risk and a higher expected return.
- Bonds alone therefore lie below the efficient frontier. No investor who judges portfolios by mean and variance should choose them.
- The trustee is looking at each asset on its own. What matters is how an asset's return moves with the rest of the portfolio.

Source: The Nobel Prize, *Press release, Economic Sciences 1990* (https://www.nobelprize.org/prizes/economic-sciences/1990/press-release/); Actuarial Notes, *Efficient Frontier*.
