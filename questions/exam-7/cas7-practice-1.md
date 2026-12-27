---
id: "cas7-practice-1"
exam: "Exam 7"
topic: "Model Output"
learning_objective: "Estimation of Claims Liabilities"
difficulty: medium
type: multi-part
wiki_link:
  - Concepts/Model+Output
  - Concepts/Unpaid+Claim+Distribution
  - Concepts/Percentile
  - Concepts/Reasonableness+Testing
points: 1.5
verification:
  status: unverified
  confidence: null
  last_checked: null
  last_checked_by: null
  content_hash: sha256:377ad6e7b2f1173401eb5131daa211f58a42eaa1aa3c51db159f61c65485f3ac
  sources: []
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-7/cas7-practice-1.md
---

A stochastic loss reserving model estimates that ultimate losses have an expected value of \$70 million with a 90% confidence interval from \$60 million to \$84 million.

Describe what is implied by each exhibit below about the accuracy of the expected value and the size of the confidence interval if the exhibit were produced during model validation:

i. Histogram A

![Histogram A: frequency by percentile from 10 to 100, highest by far at the 10th percentile (about 25), then between about 5 and 10 everywhere else](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/cas7-practice-1-1.png)

ii. Histogram B

![Histogram B: frequency by percentile from 10 to 100, low at both ends (about 1 to 2) and peaking near the 50th and 60th percentiles (about 28 to 32)](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/cas7-practice-1-2.png)

iii. P-P Plot A

![P-P Plot A: predicted against expected percentiles, above the diagonal at the low end, crossing it near the middle and below it at the high end, reaching the bounds on both sides](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/cas7-practice-1-3.png)

### Explanation

i. the model expected value is biased high because of the high frequency in the lower percentiles. the rest of the bars are pretty uniform so the confidence interval is likely appropriate

ii. The symetric nature of the Histogram B suggests that the EV estimate is accurate at 70M. size of CI - the small buckets of freq. at both tails suggests the model is heavy tailed ie its CI is too large/wide.

iii. The symetric nature of the pp-plot suggests that the EV estimate is accurate at 70M. size of CI - the inverse slanted s shape of the pp-plot suggests the model is heavy tailed ie the CI is too large/wide

### Examiner Report

Reference: Meyers, G., "Stochastic Loss Reserving Using Bayesian MCMC Models (2nd edition-2015)", CAS Monograph #8. Including errata. page 9

Selection Criteria: Candidates generally performed well on this question, but often lost points due to an insufficent response. Candidates are reminded to pay attention to the adverbs used in question prompts - in this case "Describe".

Full Credit Narrative:

Candidates received full credit if they commented on the implications of the expected value and confidence interval stated in the prompt in relation to each histogram and p-p plot given in the prompt.

The candidate needed to identify the appropriateness of the expected value and confidence interval while providing some form of support/justification for their identification.

Candidates who failed to do all of these things did not receive full credit.

Pitfalls/Mistakes:

1. Insufficent support. Candidates need to explain why a confidence interval or expected value "appears reasonable", not just state that it is reasonable with no justification.

2. Candidates often would justify the confidence interval or the expected value, but not both. Both were required for full credit.
