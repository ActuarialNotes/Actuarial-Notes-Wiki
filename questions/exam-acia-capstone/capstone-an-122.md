---
id: "capstone-an-122"
exam: "Exam ACIA-CAPSTONE"
topic: "Kaplan-Meier Estimator"
learning_objective: "A4. Actuarial mathematics"
difficulty: hard
type: multi-part
bloom: analyze
wiki_link:
  - Concepts/Kaplan-Meier+Estimator
points: 10
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-25
  last_checked_by: agent:validate-v1
  content_hash: sha256:84c5cd5c433171a992b78729f2a49ec25b1ca1b33fde5adcd56741c359d68f39
  sources:
    - "Rodríguez, Non-Parametric Estimation in Survival Models, Greenwood's formula and the Nelson-Aalen estimator, sha256:17a232a02179f7ca5f6720d3c9f6163be0faa3cbf82840caf7ca014f5737aa85 — https://grodri.github.io/survival/NonParametricSurvival.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-acia-capstone/capstone-an-122.md
---

An insurer follows 12 disability claims from the date each began.

| Time (months) | 1 | 2 | 4 | 5 | 6 | 8 | 9 | 10 |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| Terminated | 1 | 0 | 2 | 0 | 1 | 0 | 2 | 0 |
| Left the study (censored) | 0 | 1 | 0 | 1 | 0 | 1 | 0 | 3 |

The Kaplan-Meier estimate of the probability that a claim is open just after month 6 is ${}0.6286$.

## Part a (3 points)

Calculate the standard error of that estimate by Greenwood's formula, to four decimal places.

### Answer

0.1493

### Explanation

$$
\sum \frac{d_j}{n_j(n_j - d_j)} = \frac{1}{12(11)} + \frac{2}{10(8)} + \frac{1}{7(6)} = 0.056385
$$

The variance is ${}0.6286^2 \times 0.056385 = 0.02228$, and its square root is ${}0.1493$.

## Part b (2 points)

Calculate the Nelson-Aalen estimate of the cumulative hazard at month 6, to four decimal places.

### Answer

0.4262

### Explanation

${}\frac{1}{12} + \frac{2}{10} + \frac{1}{7} = 0.4262$.

## Part c (2 points)

Use part b to estimate the probability that a claim is open just after month 6, and explain why it is above the Kaplan-Meier estimate.

### Explanation

**Sample answer**

- The estimate is ${}e^{-0.4262} = 0.6530$.
- Both use the same ratios ${}d_j/n_j$. Kaplan-Meier multiplies ${}1 - d_j/n_j$, and the Nelson-Aalen version multiplies ${}e^{-d_j/n_j}$, which is always a little larger. The gap shrinks when many claims are at risk.

## Part d (3 points)

The claims that left the study early did so because their claimants reached the end of a short benefit period. A manager proposes to count them as terminated. Explain the effect, and state the condition under which treating them as censored is valid.

### Explanation

**Sample answer**

- Counting them as terminated would add terminations that say nothing about recovery or death. The estimated probability of a claim staying open would be too low, and reserves for claims with longer benefit periods would be too low as well.
- Treating them as censored uses the time each was seen to be open and makes no claim about what came next.
- That is valid if the claims that leave would have terminated at the same rate as those that stay, given how long they had been open. If claims with short benefit periods have a different pattern of recovery, study the groups separately.

Source: Rodríguez, [*Non-Parametric Estimation in Survival Models*](https://grodri.github.io/survival/NonParametricSurvival.pdf), sections on Greenwood's formula and the Nelson-Aalen estimator. The data are the solution's own.
