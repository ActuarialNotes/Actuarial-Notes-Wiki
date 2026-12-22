---
id: "gh101-ghdpa-2021f-q7"
exam: "Exam GH-101"
originally_exam: "Exam GHDPA"
topic: "Experience Rating"
learning_objective: "Underwriting and Funding"
difficulty: hard
type: multi-part
year: 2021
session: Fall
wiki_link:
  - Concepts/Experience+Rating
  - Concepts/Underwriting
  - Concepts/Actual+vs+Expected+Analysis
points: 7
verification:
  status: unverified
  confidence: null
  last_checked: null
  last_checked_by: null
  content_hash: sha256:592cf2319969f1e96c13f1319db17524b4004800fbd2609a224b6658e72d9975
  sources: []
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-gh-101/gh101-ghdpa-2021f-q7.md
---

## Part a (1 point)

Describe how claims experience is evaluated for the following insurance products:

(i) Group Life

(ii) Medical

### Explanation

(i) Group Life: Group life claim experience tends to be relatively volatile, due to a low frequency and high severity of loss, so looking at several years of data is appropriate in evaluating the experience.

(ii) Medical: For larger groups, typically one year of experience is sufficient to evaluate experience. Adjustments are made for trend.

### Examiner Report

Candidates generally did well on Parts b and c, often earning full credit on the calculation portions of this question. For Parts a and d, candidates' responses often didn't tie to the questions asked. For parts e and f, candidates who performed well on Part e did well on Part f.

On this part, candidates often described types of experience rather than how the claims experience is evaluated.

## Part b (2 points)

Company DEF offers a single medical plan in 2020 but will offer employees a choice between three plans in 2021. You are given:

![Table, as the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/gh101-ghdpa-2021f-q7-1.png)

Calculate the expected 2021 medical claims cost per employee for DEF. Show your work.

### Explanation

Calculation HMO PPO POS

| (a) 2020 Claims per Employee (b) Relative Benefit Level (c) Provider Discount (d) Utilization Savings (e) Annual Trend (f) Selection Factor (g) 2021 claims prior to Mix (h) Projected Enrollment Mix | \$10,000 \$10,000 \$10,000 0.80 0.95 1.05 0.85 0.95 1.10 0.80 0.90 1.15 1.10 1.12 1.15 0.80 0.95 1.20 =(a)\*(b)\*(c)\*(d)\*(e)\*(f) \$4,787 \$8,642 \$18,330 25% 50% 25% |
|---|---|
| (i) 2021 claims per employee | =sumproduct(g,h) \$10,100 |

### Examiner Report

Most candidates earned full credit on this part. Common errors include over-trending and forgetting to apply selection factors.

## Part c (1 point)

At the start of 2021, DEF downsized. You are given the following enrollment distribution:

| | HMO | PPO | POS |
|---|---|---|---|
| Actual Enrollment Mix | 20% | 40% | 40% |

Calculate the revised medical claims cost per employee for DEF based on the actual enrollment. Show your work.

### Explanation

Calculation HMO PPO POS

| (a) 2021 Claims before Enrollment Mix (b) Actual Enrollment Mix | (g) from Part B \$4,787 \$8,642 \$18,330 20% 40% 40% |
|---|---|
| 2021 claims per employee | =sumproduct(a,b) \$11,746 |

### Examiner Report

Like part b, most candidates earned full credit on part c.

## Part d (1 point)

Describe elements of a well-designed risk-sharing agreement.

### Explanation

A well-designed risk-sharing agreement should include a fair formula and reasonable caveats, such as:

- Adjustments for changes in demographics, or similar factors that are beyond the control of the administrator or network manager,
- A symmetric gain/loss sharing formula
- A risk-free corridor around the target claim cost (such as 3%), and
- Some form of pooling of experience

### Examiner Report

Few candidates earned full credit on this part. Many focused on risk transfer between the three products, quality metrics, or funding type. Partial credit was earned by describing a gain/loss formula and a claims benchmark.

## Part e (1 point)

Propose a risk-sharing agreement for 2021.

### Explanation

Benchmark equal to the Projected Claims PMPM in Part B

Minimum shared savings/loss rate of 2% of Benchmark

Shared savings and loss rate of 50%

### Examiner Report

Candidates who performed well on this part incorporated elements from their response to part d, such as a gain/loss percentage and a benchmark. A common mistake was focusing on shifting members from one product to another in order to lower claims cost instead of risk-sharing.

## Part f (1 point)

Calculate the risk-sharing agreement results for 2021 based on your proposal in part (e). Show your work. State your assumptions.

### Explanation

| | |
|---|---|
| Benchmark | \$10,100 |
| Actual Cost | \$11,746 |
| Savings/(Loss) | -\$1,646 Benchmark-Actual |
| Minimum Savings/Loss | -\$202 Benchmark \* 2%, threshold met |
| Shared Savings/Loss % | 50% |
| Shared Losses | -\$823 |

### Examiner Report

Candidates who had an acceptable proposal in part e generally scored full credit on this part, as long as they followed their proposal. Candidates who failed to answer part e didn't do well on part f.
