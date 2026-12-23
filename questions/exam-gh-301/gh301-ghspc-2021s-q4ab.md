---
id: "gh301-ghspc-2021s-q4ab"
exam: "Exam GH-301"
originally_exam: "Exam GHSPC"
topic: "Study Design"
learning_objective: "Disease Management"
difficulty: medium
type: multi-part
year: 2021
session: Spring
wiki_link:
  - Concepts/Study+Design
  - Concepts/Health+Risk+Adjustment
points: 2
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:d2dc3d214b62f11aa2e9959bdca8553881cf3e35eb57e2629a1dd167ff7e90cc
  sources:
    - "SOA GH 301 Curated Past Exam Questions, p. 58, sha256:61ea7f8d58290f2f280dbd96ab1e0d09425142593615e51b37aa6158fd6d54fc — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-gh-301-questions.pdf"
    - "SOA GH 301 Curated Past Exam Solutions, p. 91, sha256:f8ed5ce5ff882414ca8abd0e350cf3509853d6a6dc9bea62818699d10e9d5ef1 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gh-301-solutions.pdf"
    - "SOA GH 301 Syllabus, Nov 2026/Mar 2027/Jul 2027, learning outcomes, sha256:2b82384993b1cb676fe74d312b7fcf5fd309d063ae2bd1366085014fe87dcdbd — https://www.soa.org/globalassets/assets/files/edu/2026/gh-301/2026-2027-gh-301-syllabus.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-gh-301/gh301-ghspc-2021s-q4ab.md
---

## Part a (1 point)

Describe advantages and disadvantages of propensity score matching.

### Explanation

Pro 1: Allows matching on composite score instead of directly on individual characteristics

Pro 2: Allows individuals to be grouped, because members with similar propensity scores will have similar values of the characteristics

Con 1: Sometimes close matching is difficult, so the number of matched treatment members becomes small relative to the total treatment group

Con 2: Only controls for observable, and not unobservable variables

Con 3: Score should not be used as the standalone criterion (matched individuals should still be "close" on other variables)

Con 4: There will always exist a trade-off between number of matches and "closeness" of the score

### Examiner Report

Most candidates performed well on this part of the question.

## Part b (1 point)

Compare and contrast propensity score and risk adjustment.

### Explanation

1. Risk adjustment and propensity score both calculate a composite score based on several characteristics.

2. Propensity score is usually based on a wider range of independent variables than risk score.

3. Risk score will almost always take into account more detailed diagnosis variables than the propensity score.

4. Risk adjustment uses the entire population, while propensity score matching can result in many members of the population being discarded when there is incomplete overlap between populations.

5. Risk adjustment is a well-known technique among actuaries and increasingly among insurers and government officials, while propensity score is less well-known.

### Examiner Report

Most candidates performed well on this part of the question.
