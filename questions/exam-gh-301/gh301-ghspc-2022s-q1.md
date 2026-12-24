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
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:d4ca96ec4e9d0706967e52566dad1f259be9e436297eabcf4c3995dafad672c7
  sources:
    - "SOA GH 301 Curated Past Exam Questions, pp. 61-62, sha256:61ea7f8d58290f2f280dbd96ab1e0d09425142593615e51b37aa6158fd6d54fc — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-gh-301-questions.pdf"
    - "SOA GH 301 Curated Past Exam Solutions, pp. 96-98, sha256:f8ed5ce5ff882414ca8abd0e350cf3509853d6a6dc9bea62818699d10e9d5ef1 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gh-301-solutions.pdf"
    - "SOA GH 301 curated questions workbook, tabs LO2 Q7 and A7, sha256:55c73e42b342bbceb1f124e2d76bf657dd4a7129d30f169f037e0ee8b1cbcf3f — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gh-301-excel.xlsx"
    - "SOA GH 301 Syllabus, Nov 2026/Mar 2027/Jul 2027, learning outcomes, sha256:2b82384993b1cb676fe74d312b7fcf5fd309d063ae2bd1366085014fe87dcdbd — https://www.soa.org/globalassets/assets/files/edu/2026/gh-301/2026-2027-gh-301-syllabus.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-gh-301/gh301-ghspc-2022s-q1.md
---

You are given the following information on two commercial members from a diabetes self-management education or training (DSME/T) program:

α = 2

$\beta _{\mathrm{age}}$ = -0.06

$\beta _{\mathrm{gender}}$ = 0.3

$\beta _{\mathrm{plan}}$ = -0.2

| Member | Age | Gender | Benefit Plan |
|---|---|---|---|
| 1 | 25 | 0 (male) | 1 (HMO) |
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
