---
id: "cas9-practice-2"
exam: "Exam 9"
topic: "Catastrophe Modelling"
learning_objective: "Catastrophe and Reinsurance"
difficulty: hard
type: multi-part
wiki_link:
  - Concepts/Catastrophe+Modelling
  - Concepts/Catastrophe+Expected+Loss+Cost
  - Concepts/Correlation
  - Concepts/Catastrophe+Exposure+Management
points: 2.5
verification:
  status: unverified
  confidence: null
  last_checked: null
  last_checked_by: null
  content_hash: sha256:0293927c989c60cbe5269c3940f6baf4afc3235c3cf80800c8108010762b601d
  sources: []
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-9/cas9-practice-2.md
---

The table below represents the annual probability of occurrence for each event and the associated loss.

The number of events per year is not limited to 1.

| Event i | Annual probability of occurrence | Event loss |
|---|---|---|
| 1 | 0.0628 | 12,000,000 |
| 2 | 0.0020 | 21,000,000 |
| 3 | 0.0140 | 18,000,000 |
| 4 | 0.0268 | 15,000,000 |
| 5 | 0.04467 | 13,000,000 |
| 6 | 0.0920 | 10,000,000 |
| 7 | 0.0072 | 19,000,000 |
| 8 | 0.0176 | 17,000,000 |
| 9 | 0.0040 | 20,000,000 |
| 10 | 0.2000 | 7,000,000 |
| 11 | 0.0760 | 11,000,000 |
| 12 | 0.1428 | 9,000,000 |
| 13 | 0.2357 | 1,000,000 |

## Part a (0.25 points)

Calculate the average annual loss.

### Explanation

AAL= 7,223,210

## Part b (0.75 points)

Calculate the conditional exceedance probability that the catastrophe event loss will exceed 9,000,000.

### Explanation

| ranked | sorted loss | annual probability of occurrence | occurrence exceedance probability | 1-annual prob of occurrence |
|---|---|---|---|---|
| 1 | 21,000,000 | 0.0020 | 0.0000 | 0.99800 |
| 2 | 20,000,000 | 0.0040 | 0.0020 | 0.99600 |
| 3 | 19,000,000 | 0.0072 | 0.0060 | 0.99280 |
| 4 | 18,000,000 | 0.0140 | 0.0131 | 0.98600 |
| 5 | 17,000,000 | 0.0176 | 0.0270 | 0.98240 |
| 6 | 15,000,000 | 0.0268 | 0.0441 | 0.97320 |
| 7 | 13,000,000 | 0.0447 | 0.0697 | 0.95533 |
| 8 | 12,000,000 | 0.0628 | 0.1113 | 0.93720 |
| 9 | 11,000,000 | 0.0760 | 0.1671 | 0.92400 |
| 10 | 10,000,000 | 0.0920 | 0.2304 | 0.90800 |
| 11 | 9,000,000 | 0.1428 | 0.3012 | 0.85720 |
| 12 | 7,000,000 | 0.2000 |  | 0.80000 |
| 13 | 1,000,000 | 0.2357 |  | 0.76430 |

| Prob (no events) | 0.36627 |
|---|---|
| CEP= | 0.47526 |

## Part c (0.75 points)

Assume only events 4, 5, and 6 are possible to occur in a year. Calculate the aggregate exceedance probability that the aggregate loss will exceed 12,000,000.

### Explanation

| Event #s | aggregate loss | probability | AEP |
|---|---|---|---|
| 4,5,6 | 38,000,000 | 0.0110% | 0.0000% |
| 4,5 | 28,000,000 | 0.1087% | 0.0110% |
| 4,6 | 25,000,000 | 0.2355% | 0.1197% |
| 5,6 | 23,000,000 | 0.4000% | 0.3553% |
| 4 | 15,000,000 | 2.3247% | 0.7552% |
| 5 | 13,000,000 | 3.9473% | 3.0800% |
| 6 | 10,000,000 | 8.5535% | 7.0273% |

AEP(12,000,000)= 4.3957%

> [!warning] Errors in this answer
>
> *Found by Actuarial Notes (not yet checked by a person). The answer above is printed as the CAS published it.*
>
> The only possible aggregate losses above 10,000,000 are 13,000,000 or more, so the probability of exceeding 12,000,000 is the table's figure for exceeding 10,000,000, 7.03%. The CAS's 4.40% comes from interpolating between 10,000,000 and 13,000,000 as if losses in between could occur.

## Part d (0.75 points)

An insurer covers a predefined set of catastrophic events for its current portfolio. Each event is assumed to have the same probability of occurrence. The company plans to expand the business by adding 1 of the 3 portfolios, A, B, or C, that are affected by the same set of catastrophic events as the existing portfolio.

Given the additional losses for each portfolio, identify the one that can keep the mean and variation of the total loss at a minimum for the insurer and justify the selection.

**Additional losses**

| Event | Current portfolio losses | Portfolio A | Portfolio B | Portfolio C |
|---|---|---|---|---|
| 1 | 38,000,000 | 15,000,000 | 2,959,530 | 3,355,440 |
| 2 | 28,000,000 | 14,000,000 | 3,234,528 | 4,049,438 |
| 3 | 25,000,000 | 12,500,000 | 5,348,230 | 6,163,140 |
| 4 | 23,000,000 | 11,300,000 | 7,644,380 | 10,236,231 |
| 5 | 15,000,000 | 10,300,000 | 7,982,405 | 10,086,910 |
| 6 | 13,000,000 | 9,300,000 | 8,357,291 | 9,752,692 |
| 7 | 10,000,000 | 9,000,000 | 8,934,193 | 8,659,290 |

### Explanation

Select portfolio B as it produces the lowest mean and variation

B is more negatively correlated to the current portfolio compared to portfolios A and C and thus offers the most diversification benefits. Hence, it will produce the lowest overall loss variation.

Portfolio B also has the lowest loss amount at every probability level, resulting in the smallest mean loss when losses are aggregated.

> [!warning] Errors in this answer
>
> *Found by Actuarial Notes (not yet checked by a person). The answer above is printed as the CAS published it.*
>
> Portfolio B's loss is not the lowest for every event: for event 7, Portfolio C's is lower. Portfolio B is still the right choice, with the lowest mean total loss and the lowest standard deviation of the three.

### Examiner Report

Reference: Grossi, P., and Kunreuther, H., Editors, Catastrophe Modeling: A New Approach to Managing Risk, 2005, Springer (a-c: Errata 1,d: ch 6)

Selection Criteria: Large spreadsheet question.

Pitfalls/Mistakes: part b: calculating the OEP but not CEP (or mixing them up)

part d: candidates made observations about the variance rather than calculating it
