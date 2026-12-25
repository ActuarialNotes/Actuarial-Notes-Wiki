---
id: "capstone-an-344"
exam: "Exam ACIA-CAPSTONE"
topic: "Total Return"
learning_objective: "A3. Business, economics, and finance"
difficulty: easy
type: fill-in
bloom: apply
wiki_link:
  - Concepts/Total+Return
  - Concepts/Volatility
answer: "5.9|9.8"
points: 2
verification:
  status: stale
  confidence: null
  last_checked: 2026-12-25
  last_checked_by: agent:validate-c4check
  content_hash: sha256:b43925282d8e26f26e11bc62a29adfa6135fddabd54044aa87a47fa1ff094b71
  sources:
    - "OpenStax, Introductory Statistics 2e, 4.2 Mean or Expected Value and Standard Deviation, https://openstax.org/books/introductory-statistics-2e/pages/4-2-mean-or-expected-value-and-standard-deviation"
  open_findings: 1
  open_critical: 0
  log: .verify/questions/exam-acia-capstone/capstone-an-344.md
---

An analyst gives these possible total returns on a property fund over the next year:

| Economy | Probability | Return |
| :--- | ---: | ---: |
| Growth | 0.3 | 16% |
| Steady | 0.5 | 7% |
| Recession | 0.2 | -12% |

The expected return is {{1}}% and the standard deviation is {{2}}%. Give each to one decimal place.

## Explanation

**Blank 1: 5.9.** ${}0.3(16\%) + 0.5(7\%) + 0.2(-12\%) = 5.9\%$.

**Blank 2: 9.8.** The variance is

$$0.3(0.101)^2 + 0.5(0.011)^2 + 0.2(-0.179)^2 = 0.009529$$

and its square root is 9.8%.

Taking the simple average of the three returns gives 3.7% and ignores the probabilities. Dividing by $n - 1$ is also a mistake here, because that applies to a sample of past returns and not to a full set of probabilities.

Source: White, *Measures of Investment Risk, Monte Carlo Simulation, and Empirical Evidence on the Efficient Markets Hypothesis* (SOA IFM-21-18) (https://www.soa.org/globalassets/assets/Files/Edu/2018/ifm-21-18-study-note.pdf); Actuarial Notes, *Total Return*.
