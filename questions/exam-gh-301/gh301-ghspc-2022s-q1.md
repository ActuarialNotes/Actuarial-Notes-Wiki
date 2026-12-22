---
id: "gh301-ghspc-2022s-q1"
exam: "Exam GH-301"
originally_exam: "Exam GHSPC"
topic: "Study Design"
learning_objective: "Disease Management"
difficulty: medium
type: multi-part
year: 2022
session: Spring
wiki_link:
  - Concepts/Study+Design
  - Concepts/Logistic+Regression
points: 4
verification:
  status: unverified
  confidence: null
  last_checked: null
  last_checked_by: null
  content_hash: sha256:27dfb132b6154d023c1437c88388354c317c4b251b647c0fbdcdf46ce4767e01
  sources: []
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-gh-301/gh301-ghspc-2022s-q1.md
---

You are given the following information on two commercial members from a diabetes self-management education or training (DSME/T) program:

α = 2

$\beta _{\mathrm{age}}$ = -0.06

$\beta _{\mathrm{gender}}$ = 0.3

$\beta _{\mathrm{plan}}$ = -0.2

Benefit

![Equation, as the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/gh301-ghspc-2022s-q1-1.png)

| 1 | 25 | 0 (male) | 1 (HMO) |
|---|---|---|---|
| 2 | 35 | 1 (female) | 0 (PPO) |

## Part a (2 points)

Calculate the propensity score for each member. Show your work.

### Explanation

p = exp [α + $\beta _{\mathrm{age}}$\*$X_{\mathrm{age}}$ + $\beta _{\mathrm{gender}}$\*$X_{\mathrm{gender}}$ + $\beta _{\mathrm{plan}}$\*$X_{\mathrm{plan}}$] / {1 + exp [a + $\beta _{\mathrm{age}}$\*$X_{\mathrm{age}}$ + $\beta _{\mathrm{gender}}$\*$X_{\mathrm{gender}}$ + $\beta _{\mathrm{plan}}$\*$X_{\mathrm{plan}}$]}

Member 1:

p = exp [2 -0.06 \*25 + 0.3\*0 -0.2\*1] / {1 + exp [2 -0.06 \*25 + 0.3\*0 -0.2\*1]}

p = exp [0.3] / {1 + exp [0.3]}

p = 1.3499 / {1 + 1.3499}

p = 0.5744

Member 2:

p = exp [2 -0.06 \*35 + 0.3\*1 -0.2\*0] / {1 + exp [2 -0.06 \*35 + 0.3\*1 -0.2\*0]}

p = exp [0.2] / {1 + exp [0.2]}

p = 1.2214 / {1 + 1.2214}

p = 0.5498

### Examiner Report

Most candidates performed well on this part of the question.

## Part b (1 point)

Interpret each member's propensity score.

### Explanation

A 25 year-old male in an HMO benefit plan has a 57.44% probability of being in the treatment group.

A 35 year-old female in a PPO benefit plan has a 54.98% (55%) probability of being in the treatment group.

### Examiner Report

Most candidates received partial or full credit on this part of the question. Candidates who specified that the propensity score applies to a member of the same age, gender, and who has a similar benefit plan as stated in the problem received full credit.

## Part c (1 point)

Describe the limitations of applying the propensity score matching results from the DSME/T program to other populations.

### Explanation

Analysis limited to commercial payers/members, that is, it does not include Medicare and Medicaid populations.

Medicare and Medicaid have a lot of diabetic members, and they benefit from DSME/T services

By including these diabetic members, reduction in DSME/T services cost-sharing could result in higher compliance of recommended services, and lower hospitalizations.

Possible that non-users of DSME/T service used these services in prior years

PSM doesn't control for unobservable characteristics

Small sample size, i.e. low credibility

### Examiner Report

Most candidates were able to identify that PSM does not control for unobservable characteristics. Some candidates mentioned that the analysis was limited to commercial payers/members. Fewer candidates identified additional limitations.
