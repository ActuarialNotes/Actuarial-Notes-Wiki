---
id: "gi301-giadv-2024f-q9"
exam: "Exam GI-301"
originally_exam: "Exam GIADV"
topic: "Risk Transfer Testing"
learning_objective: "Reinsurance"
difficulty: hard
type: multi-part
year: 2024
session: Fall
wiki_link:
  - Concepts/Risk+Transfer+Testing
  - Concepts/Reinsurance
points: 5
verification:
  status: unverified
  confidence: null
  last_checked: null
  last_checked_by: null
  content_hash: sha256:2cde4940696f61fb3c2cf4630d09b5565d5b9f18aad8b876dec38907c890e0d6
  sources: []
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-gi-301/gi301-giadv-2024f-q9.md
---

Quantitative tests are generally required to determine if a reinsurance contract transfers sufficient insurance risk when it is not reasonably self-evident that sufficient insurance risk is transferred.

The following is a list of attributes that may be applied to certain quantitative tests of risk transfer:

I. Uses net economic outcomes

| | |
|---|---|
| II. | Relatively simple to determine given a loss distribution |
| III. | Has a single-point focus |
| IV. | Provides the average frequency of the worst outcomes |

V. Requires a subjective threshold selection

| | |
|---|---|
| VI. | Measures risk relative to expected return |
| VII. | Based on a fixed percentile |
| VIII. | Fails to recognize catastrophe cover as transferring sufficient insurance |

risk

IX. Provides the average severity of the worst outcomes events

## Part a (2 points)

Complete the following table with the attributes listed above. Note that an attribute may be included in more than one cell and a cell may include more than one attribute.

| Quantitative Test | Advantage(s) | Disadvantage(s) |
|---|---|---|
| Value-at-Risk (VaR) | | |
| Tail Value-at-Risk (TVaR) | | |
| Expected Reinsurer Deficit (ERD) | | |

### Explanation

| Quantitative Test | Advantage(s) | Disadvantage(s) |
|---|---|---|
| Value-at-Risk (VaR) | | |
| Tail Value-at-Risk (TVaR) | | |
| Expected Reinsurer Deficit (ERD) | | |

| Quantitative Test | Advantage(s) | Disadvantage(s) |
|---|---|---|
| Value-at-Risk (VaR) | II | III, V, VII, VIII |
| Tail Value-at-Risk (TVaR) | IX | V, VII |
| Expected Reinsurer Deficit (ERD) | I, VI | V |

### Examiner Report

This question tested a candidate's understanding of testing for risk transfer in reinsurance contracts.

The model solution is an example of a full credit solution. Note that some attributes are subjective and could be included in different cells from what is included in the model solution. For example, it was also acceptable to include II as an advantage for TVaR. Also, while VI applies to ERD, arguments may be made for it either being an advantage or a disadvantage. However, some of the attributes could only be correctly placed in one cell. For example, I is an advantage for ERD only and III is a disadvantage for VaR only.

## Part b (0.5 points)

State the following:

(i) The accounting treatment for a reinsurance contract that is categorized as not transferring sufficient insurance risk.

(ii) A type of reinsurance coverage deemed to transfer sufficient risk transfer despite being not "reasonably self-evident" and not fulfilling quantitative risk transfer tests.

(i)

(ii)

### Explanation

(i) Deposit accounting (or accounted for as a financial instrument)

(ii) A reinsurance coverage that assumes substantially all the risks from the primary contract (e.g., straight quota share).

## Part c (1 point)

Compare the risk measurement in the ERD test with that in the Risk Coverage Ratio (RCR) test.

### Explanation

Both measure tail risk. However, ERD is a risk/premium measure, while RCR is the corresponding risk/return measure.

### Examiner Report

The model solution is an example of a full credit solution.

## Part d (1.5 points)

Show the formula for RCR (in percent form) that includes ERD as a term in the formula. Define all terms in the formula, excluding ERD.

### Explanation

RCR (% form) = ERD / (E[G]/P)

- E[G] = expected economic gain across all possibilities
- P = reinsurance premium
