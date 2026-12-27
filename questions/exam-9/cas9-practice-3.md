---
id: "cas9-practice-3"
exam: "Exam 9"
topic: "Risk Loads"
learning_objective: "Risk and Return"
difficulty: hard
type: multi-part
wiki_link:
  - Concepts/Risk+Loads
  - Concepts/Risk+Measure
  - Concepts/Cost+of+Capital
  - Concepts/Risk-Adjusted+Pricing
points: 2
verification:
  status: unverified
  confidence: null
  last_checked: null
  last_checked_by: null
  content_hash: sha256:8cdcdcf0c7ed345af8b07b86a14b9155bb39f055baf071308e5924fd270bcc4d
  sources: []
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-9/cas9-practice-3.md
---

The following information is given about an insurer:

| Their target cost of capital is | 0.100 |  |
|---|---|---|
| They are interested in calibrating to the level of loss corresponding to the | 0.900 | percentile. |

They are exploring possible distortion functions for use in pricing.

## Part a (0.5 points)

Identify the loss ratio corresponding to the insurer's target cost of capital.

### Explanation

We are given i = 0.100 and 1-s = 0.900

s = 0.100

Cost of capital i = margin/capital = [g(s) - s]/[1 - g(s)]

So i(1-g(s)) = g(s) - s --> i - i\*g(s) = g(s) - s --> s+i = g(s)(1+i) --> g(s) = (s+i)/(1+i)

g(s) = (s + i)/(1+i)

g(s) = 0.182

LR = s/g(s)

LR = 0.550

## Part b (1.5 points)

After evaluating the results of Part a, the insurer has changed their goal metrics. Instead of targeting a specific cost of capital, they have decided to calibrate the following distortion functions to achieve a loss ratio of 0.400

They are considering the following distortion functions to price their book of business:

- Proportional Hazard Transform with parameter α
- TVaR with parameter p
- Dual Moment Transform with parameter m

i. Identify the distortion function which will be most expensive for tail risk and calibrate the parameter.

ii. Identify the distortion function which will be most expensive for body risk and calibrate the parameter.

### Explanation

Of these options, the candidate should recognize that the Proportional Hazard Transform is most expensive for tail risk while the TVaR Transform is most expensive for body risk.

**i. For the Proportional Hazard (PH) Transform,**

g(s) = s^a

LR = s/g(s)

0.400 = 0.100 / 0.100 ^a

0.250 0.100 ^a

-1.386 = -2.303 \*a

a = 0.602

**ii. For TVaR,**

g(s) = min(1, s/(1-p))

0.400 = s/min(1,s/(1-p))

min(1,s/(1-p) = 0.250

Since min(1, s/(1-p)) \< 1, g(s) = s/(1-p)

s/(1-p) = 0.250

0.400 = 1-p

p = 0.600

The Dual Moment Transform is not the most expensive for tail risk or body risk.

g(s) = 1 - (1-s)^m = s/LR

0.250 = 1.000 - 0.900 ^m

0.750 = 0.900 ^m

-0.288 = -0.105 \*m

m = 2.730

Award points for correct g(s) or LR formula and final answer if accurate, but no points for identifying the distribution.

### Examiner Report

Reference: Mildenhall, S. and Major, J., Pricing Insurance Risk: Theory and Practice. John Wiley & Sons, 2022 (ch 11.3)

Selection Criteria: Took candidates a long time to answer and performed below average.

Pitfalls/Mistakes: part b: candidates didn't know how to calculate the dual moment transform
