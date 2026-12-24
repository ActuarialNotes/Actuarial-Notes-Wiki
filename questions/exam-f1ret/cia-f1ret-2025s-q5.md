---
id: "cia-f1ret-2025s-q5"
exam: "Exam F1RET"
topic: "Plan Amendment"
learning_objective: "Retirement benefits and pension mathematics"
difficulty: hard
type: multi-part
year: 2025
session: Spring
wiki_link:
  - Concepts/Plan+Amendment
  - Concepts/Indexation
  - Concepts/Ancillary+Benefit
  - Concepts/Actuarial+Gain+and+Loss
points: 7
verification:
  status: unverified
  confidence: null
  last_checked: null
  last_checked_by: null
  content_hash: sha256:0039744759ab419331db02c299ac6885dc626a73dd0b8c52fa5dec1a02922f49
  sources: []
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-f1ret/cia-f1ret-2025s-q5.md
---

Consider the following information regarding a retirement program:

| Table 1: Plan information Normal retirement benefits | \$10,000 per year, payable annually for life at age 65 at the beginning of each year |
|---|---|
| Assumed discount rate | 7% |
| Assumed retirement age | 65 |
| Pre-retirement decrements | Death |

Consider the following three active participants in the plan:

| Table 2: Participant data Participant | Age as of valuation date |
|---|---|
| Participant 1 | 50 |
| Participant 2 | 55 |
| Participant 3 | 60 |

The valuation date is December 31, 2024.

Effective on the valuation date, the plan is amended to provide automatic post-retirement adjustments that will increase each annual payment by 2.88% of the preceding payment. You are also given the following information:

| Annual discount rate | ä${}_{65}$ |
|---|---|
| 3.0% | 11.70 |
| 4.0% | 10.82 |
| 5.0% | 10.04 |
| 7.0% | 8.74 |

and

| Age x | $l_{x}$ |
|---|---|
| 50 | 8537.478 |
| 55 | 4607.234 |
| 60 | 2485.171 |
| 65 | 1337.091 |

## Part a (2 points)

Calculate the increase in the present value of future benefits (PVFB) pursuant to the plan amendment. Please use the "F1RET Q5a" tab in the Excel sheet to provide your answer.

### Explanation

*Answers are provided as submitted by participants, unedited and in their original language. Some answers may contain inaccurate calculations or content.* (CIA, sample solutions)

| Prior to Amendment |  |  |  |  |  | 51382.58757 |
|---|---|---|---|---|---|---|
| Member 1 | Age | Benefit (payable at 65) | v | l65/ lx | Annuity | PVFB |
| 2 | 50 | 10000 | 0.3624460196 | 0.1566142835 | 8.74 | 4961.19315 |
| 3 | 55 | 10000 | 0.5083492921 | 0.290215561 | 8.74 | 12894.19848 |
|  | 60 | 10000 | 0.7129861795 | 0.5380277655 | 8.74 | 33527.19595 |

Post Amendment

|  |  |  | using 7 as pre retirement no indexing |  | 0.0400466563 | 63610.93794 |
|---|---|---|---|---|---|---|
| Member 1 | Age | Benefit (payable at 65) | v | l65/ lx | Indexed Annuity | PVFB |
| 2 | 50 | 10000 | 0.3624460196 | 0.1566142835 | 10.82 | 6141.889002 |
| 3 | 55 | 10000 | 0.5083492921 | 0.290215561 | 10.82 | 15962.84068 |
|  | 60 | 10000 | 0.7129861795 | 0.5380277655 | 10.82 | 41506.20826 |

Increase due to Amendment: 12228.35036

## Part b (2 points)

You have gathered the relevant actuarial quantities to perform the valuation of an ancillary benefit for a retiree aged over 65, (x):

**Table 4: Relevant actuarial quantities**

| Variables | Actuarial notation | Value |
|---|---|---|
| Interest rate | i | 5.50% |
| Age of the retiree | x | x |
| Age of the spouse | y | y |
| Individual life annuity due | | 6.96 |

payable to the life aged (x)

Individual life annuity due 6.85 payable to the life aged (x+1)

Individual life annuity due 8.85 payable to the life aged (y)

Individual life annuity due 8.65 payable to the life aged (y+1)

Joint life annuity due payable 6.25 to the life aged (x) and (y)

The benefit provided by the plan is described below:

| Annual pension benefit | \$10,000 per year paid at the beginning of each year |
|---|---|
| Form of benefit | Life annuity for the retiree with 50% continuing for the life of the spouse |

Complete the table below by calculating values i., ii., iii. and iv. Please use the "F1RET Q5b" tab in the Excel sheet to provide your answer.

| Actuarial quantities | Actuarial notation | Values |
|---|---|---|
| Probability that life age (x) survives to age (x+1) | | i. |
| Probability that life age (y) survives to age (y+1) | | ii. |
| Joint life annuity due payable to the life aged (x+1) and (y+1) | | iii. |
| Present value of the future benefits (PVFB) at time t=0 | $\mathrm{PVFB}_{0}$ | iv. |

### Explanation

No solutions deemed sufficient were available.

## Part c (1 point)

Assume that both lives, retiree (x) and their spouse (y), are still alive after a year (t=1).

Calculate the PVFB and the mortality gain or loss at time t=1. Please use the "F1RET Q5c" tab in the Excel sheet to provide your answer.

| Actuarial quantity | Actuarial notation | Values |
|---|---|---|
|  |  | i. |
|  |  | ii. |
|  |  | iii. |
|  | PVFB0 | iv. |

### Explanation

No solutions deemed sufficient were available.

## Part d (2 points)

The participants of a defined contribution pension plan approached the sponsors to request that the plan introduce a minimum benefit on early withdrawal that is equal to the return of the contributions (both participant and employer contributions) adjusted for the cost of inflation. The sponsors have approached you to request your advice.

Explain how the above guarantee functions and how you would value the cost of this guarantee by outlining the model and any relevant assumptions. Please use the textbox in Brightspace to provide your answer.

### Explanation

No solutions deemed sufficient were available.
