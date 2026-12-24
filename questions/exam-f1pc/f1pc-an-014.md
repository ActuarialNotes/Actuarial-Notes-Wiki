---
id: "f1pc-an-014"
exam: "Exam F1PC"
topic: "Portfolio Analytics"
learning_objective: "Portfolio analytics"
difficulty: medium
type: multi-part
bloom: analyze
wiki_link:
  - Concepts/Portfolio+Analytics
  - Concepts/Mix+of+Business
points: 4.5
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:c903cbecbe3da13a14ebc91002d3f5770472e76a43545d62cf0f2cf3ea6fb2d7
  sources:
    - "Werner and Modlin, Basic Ratemaking (CAS, 5th ed., 2016), pp. 11, 151, 252-255, https://www.casact.org/sites/default/files/2021-03/5_Werner_Modlin.pdf, sha256:6b214d4db52674df2e83343920c06781e491254bd77f27e32ba312faaff3782c"
    - "AIRB, Filing Guidelines for Change in Rates & Rating Programs, effective January 1, 2027, pp. 1-5, https://www.airbfordrivers.ca/wp-content/uploads/2026/12/Filing-Guidelines-Effective-January-1-2027-Final.pdf, sha256:885b931f1abace7b866b7decd9c3688ba89371f4caf442c5c5ef57e969a54fa9"
    - "Automobile Insurance Rate Stabilization Act, 2003, S.O. 2003, c. 9 (consolidation from June 8, 2019), s. 3, https://www.ontario.ca/laws/docs/03a09_e.doc, sha256:f9c40ed26298a8101f08dee4a270520a13036904d364aebb6b76f5f0730dcc01"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-f1pc/f1pc-an-014.md
---

An insurer reports these results for its automobile portfolio:

| Segment | Earned premium, last year (\$ millions) | Loss ratio, last year | Earned premium, this year (\$ millions) | Loss ratio, this year |
|---|---|---|---|---|
| Broker | 70 | 62% | 60 | 64% |
| Online | 30 | 78% | 60 | 77% |

## Part a (1 point)

Calculate the portfolio's loss ratio for each year.

### Explanation

$$\text{Last year} = 0.70(62) + 0.30(78) = 66.8\%$$

$$\text{This year} = 0.50(64) + 0.50(77) = 70.5\%$$

## Part b (2 points)

Separate the change in the loss ratio into the effect of mix and the effect of changes within the segments.

### Explanation

The mix effect uses last year's loss ratios with the change in each segment's share:

$$(0.50 - 0.70)(62) + (0.50 - 0.30)(78) = 3.2 \text{ points}$$

The rest comes from the segments, weighted by this year's shares:

$$0.50(64 - 62) + 0.50(77 - 78) = 0.5 \text{ points}$$

The total is 3.7 points, which matches the change from 66.8% to 70.5%. A split that measures mix at this year's loss ratios is also acceptable if it is used consistently. It gives 2.6 points for mix and 1.1 points for the segments.

## Part c (1.5 points)

Management proposes an equal rate increase for every customer. Evaluate this proposal.

### Explanation

The proposal does not address the main cause. Most of the change comes from growth in the online segment, which has a higher loss ratio in both years. An equal increase would charge broker customers for it, and some of the better risks among them might leave.

The insurer should review why the online segment has a loss ratio of about 77% and why it doubled. Its rates may be too low for the customers it attracts. A change to the rates or underwriting rules for online business would act on the cause, subject to approval of the automobile rates by the provincial regulator.
