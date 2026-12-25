---
id: "capstone-an-357"
exam: "Exam ACIA-CAPSTONE"
topic: "Simulation Modeling"
learning_objective: "A3. Business, economics, and finance"
difficulty: medium
type: multi-part
bloom: evaluate
wiki_link:
  - Concepts/Simulation+Modeling
points: 6
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-25
  last_checked_by: agent:validate-chk-cap-c4b
  content_hash: sha256:e0a26fc8d7fdd1b11554807376ea78f345cd4ec0301d44f94fcd91ad59089a65
  sources:
    - "White, SOA IFM-21-18, sha256:73b1e08232bea036a194edc8d09e5d758c99a84fa0c8756e2cc9637ebff9f277 — https://www.soa.org/globalassets/assets/Files/Edu/2018/ifm-21-18-study-note.pdf"
    - "NIST, Confidence Limits for the Mean, sha256:4cc7754962a8559839b1f4f93a7b9059d4080ca678a9a3fe17af432286c20909 — https://www.itl.nist.gov/div898/handbook/eda/section3/eda352.htm"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-acia-capstone/capstone-an-357.md
---

A company used Monte Carlo simulation with 2,500 trials to study a new product. The average net present value was \$2.1 million, and the standard deviation of the trials was \$3.2 million. The net present value was negative in 640 trials.

## Part a (2 points)

Estimate the probability of a negative net present value, and calculate a 95% confidence interval for the expected net present value.

### Answer
25.6%; \$1.97 million to \$2.23 million

### Explanation

- The probability is ${}640/2{,}500 = 25.6\%$.
- The interval is ${}2.1 \pm 1.96(3.2/\sqrt{2{,}500}) = 2.1 \pm 0.125$.

## Part b (1 point)

State how many trials would halve the width of the interval.

### Answer
10,000

### Explanation

The width depends on ${}1/\sqrt{n}$, so half the width takes four times as many trials.

## Part c (3 points)

A manager says: "With 10,000 trials the standard deviation would fall to \$1.6 million, so the product would be half as risky." Correct the manager. Then describe one fault in the model that no number of trials would repair.

### Explanation

- More trials make the estimate of the average more precise. They don't change the spread of the product's results, so the standard deviation would stay near \$3.2 million and about one trial in four would still lose money.
- Any one fault, for example:
  - drawing price and sales volume as if they were independent when they move together
  - using a distribution that can't produce a result that has already been seen
  - setting the average sales too high

Source: White, *Measures of Investment Risk, Monte Carlo Simulation, and Empirical Evidence on the Efficient Markets Hypothesis* (SOA IFM-21-18) (https://www.soa.org/globalassets/assets/Files/Edu/2018/ifm-21-18-study-note.pdf); NIST, *Confidence Limits for the Mean* (https://www.itl.nist.gov/div898/handbook/eda/section3/eda352.htm); Actuarial Notes, *Simulation Modeling*.
