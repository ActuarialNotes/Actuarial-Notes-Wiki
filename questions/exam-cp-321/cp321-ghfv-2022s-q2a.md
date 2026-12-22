---
id: "cp321-ghfv-2022s-q2a"
exam: "Exam CP-321"
originally_exam: "Exam GHFV"
topic: "In Course of Settlement Reserve"
learning_objective: "Reserving"
difficulty: medium
type: multi-part
year: 2022
session: Spring
wiki_link:
  - Concepts/In+Course+of+Settlement+Reserve
  - Concepts/Claim+Reserve
points: 3
verification:
  status: unverified
  confidence: null
  last_checked: null
  last_checked_by: null
  content_hash: sha256:68cdf08743ddd854b0d16eaff1395a5cbaeb5c689e627f438b6c2aebc465c293
  sources: []
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-cp-321/cp321-ghfv-2022s-q2a.md
---

## Part a (3 points)

You are an actuarial manager at a Long Term Disability (LTD) insurer. You receive the following email from your direct report.

Hi, I was asked to help calculate the pending reserve for one of our members, age

40. We were informed of the claim one month after the end of the three-month elimination period. This member has a \$1000 monthly benefit payable for six months. I used our normal assumptions (interest rate at 4%, pending factor of 60%) and came up with a pending reserve of \$2747.27. Can you help review this to make sure I'm coming up with the correct answer?

(i) Critique the accuracy of your direct report's calculated pending reserve using your own estimate from the continuance table provided. Show your work.

| Claim Duration (months) | Age 40 at Claim |
|---|---|
| 0 | 1000 |
| 1 | 960 |
| 2 | 920 |
| 3 | 880 |
| 4 | 845 |
| 5 | 815 |
| 6 | 790 |
| 7 | 765 |
| 8 | 745 |
| 9 | 725 |
| 10 | 0 |

You receive a follow-up email from your direct report.

Hi, it turns out I had it backwards on when we were informed of the claim. Rather than one month after the end of the elimination period, it's supposed to be one month before the end of the elimination period. Sorry about that!

(ii) Evaluate how the pending reserves may change based on the follow-up email.

### Explanation

See the accompanying Excel file for a full solution.

For pending claims that have completed the elimination period, the claim reserve may be computed

as the product of the pending factor and the sum of (a) the tabular reserve at the current claim distribution, and (b) the accumulated value of past claim payments that have not yet been made since the claim is not yet approved.

For pending claims that are still in the elimination period, the claim reserve may be computed as the

product of the pending factor and the tabular claim reserve at the end of the elimination period.

The correction means that the pending reserve comes down, as there are not yet any accumulated

claims to pay out.

### Examiner Report

Part (i) was very well answered by most candidates. Where most candidates went wrong, they didn't assume payments occurred mid-point. Points were still provided if their assumptions for beginning or end of month were clearly stated. Some candidates forgot to provide critique on the analyst's results after performing the calculations. Some candidates did not properly use the continuance factors at time 4, but rather another time period. Some candidates confused the pending reserve with the tabular reserves.

For Part (ii), most candidates had a good understanding as to the impact this change would have on the pending reserve. Some candidates provided contradictory statements without explicitly stating the impact on the pending reserve.
