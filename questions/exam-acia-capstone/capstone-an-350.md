---
id: "capstone-an-350"
exam: "Exam ACIA-CAPSTONE"
topic: "Lognormal Distribution"
learning_objective: "A3. Business, economics, and finance"
difficulty: hard
type: multi-part
bloom: apply
wiki_link:
  - Concepts/Lognormal+Distribution
  - Concepts/Percentile
  - Concepts/Expected+Value
points: 8
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-25
  last_checked_by: agent:validate-chk-cap-c4b
  content_hash: sha256:48d5a6dbd118167ece33f68687963d069f001b93ae056ada248890f47a07c3f6
  sources:
    - "Cudina, solutions to McDonald chapter 18, question 18.9, sha256:d0465ee8e7abef496fa192ce15281bc5dc670a790dee0947ff79438eb31d576a — https://web.ma.utexas.edu/users/mcudina/Solns/Chapter18.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-acia-capstone/capstone-an-350.md
---

A share trades at \$40 and pays no dividends. Its price in two years, $S_2$, is lognormal. The continuously compounded expected return is $\alpha = 10\%$ and the volatility is $\sigma = 30\%$, so $\ln(S_2/40)$ is normal with mean $(\alpha - \tfrac{1}{2}\sigma^2)(2)$ and standard deviation $\sigma\sqrt{2}$.

You are given $N(-0.267) = 0.3949$, $N(0.158) = 0.5626$ and $N(-1.645) = 0.05$.

## Part a (3 points)

Calculate the probability that the share is worth more than \$50 in two years, and the 5th percentile of its price.

### Answer
39.5%; \$22.22

### Explanation

- The mean of $\ln S_2$ is $\ln 40 + (0.10 - 0.045)(2) = 3.7989$ and the standard deviation is ${}0.30\sqrt{2} = 0.4243$.
- The probability is $N\!\left(\dfrac{3.7989 - \ln 50}{0.4243}\right) = N(-0.267) = 39.5\%$.
- The 5th percentile is $e^{3.7989 - 1.645(0.4243)} = \$22.22$.

## Part b (2 points)

Calculate the expected value of the share price in two years. Explain why the probability in part a is less than 50% although the expected value is close to \$50.

### Answer
\$48.86

### Explanation

- The expected value is ${}40e^{0.10(2)} = \$48.86$.
- The lognormal distribution is skewed to the right. A few very high prices pull the mean above the median, which is $e^{3.7989} = \$44.65$. More than half of the outcomes lie below the mean, and more still lie below \$50.

## Part c (3 points)

Calculate the expected share price given that a two-year call with a strike of \$50 ends in the money, and the expected payoff of the call.

### Answer
\$69.61; \$7.74

### Explanation

- The conditional expectation is

$$E(S_2 \mid S_2 > 50) = 40e^{0.20}\,\frac{N(\hat d_1)}{N(\hat d_2)} = 48.86 \times \frac{0.5626}{0.3949} = \$69.61$$

- Here $\hat d_2 = -0.267$ and $\hat d_1 = \hat d_2 + 0.4243 = 0.158$. They use $\alpha$, not the risk-free rate, because these are real probabilities.
- The expected payoff is $(69.61 - 50)(0.3949) = \$7.74$.
- This isn't the price of the call. The price uses the risk-free rate in place of $\alpha$ and is discounted.

Source: Cudina, solutions to McDonald, *Derivatives Markets*, chapter 18, question 18.9 (https://web.ma.utexas.edu/users/mcudina/Solns/Chapter18.pdf); Actuarial Notes, *Lognormal Distribution* and *Black-Scholes Model*.
