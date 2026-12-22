---
id: "cp321-ghfva-2021s-q3b"
exam: "Exam CP-321"
originally_exam: "Exam GHFVA"
topic: "Claim Reserve"
learning_objective: "Reserving"
difficulty: medium
type: multi-part
year: 2021
session: Spring
wiki_link:
  - Concepts/Claim+Reserve
  - Concepts/Present+Value+of+Amounts+Not+Yet+Due
  - Concepts/Disability+Income+Insurance
points: 3
verification:
  status: unverified
  confidence: null
  last_checked: null
  last_checked_by: null
  content_hash: sha256:1f38410fdb5e3529b2aa5105290907792fd031031d0eaea90ff239c6abff3db7
  sources: []
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-cp-321/cp321-ghfva-2021s-q3b.md
---

You are the reserving actuary for a startup insurer.

The startup insurer is about to make its first offer of short-term disability insurance to a company with two employees, as follows:

- 50-year-old with an annual salary of \$72,000
- 60-year-old with an annual salary of \$96,000

The benefit terms of this sale are as follows:

- 3-month elimination period
- 3-month benefit period
- Benefits are paid at the beginning of the month to disabled individuals.
- Benefit payments will be a fixed percentage of the disabled employee's monthly salary. The percentage will be the same for both employees.

The assumed annual interest rate is 4%.

Reserves are set using the following continuance table:

| Claim Duration (in months) | Number of Disabled Individuals by Claim Duration Age 50 at claim | Age 60 at claim |
|---|---|---|
| 0 | 1,000 | 1,000 |
| 1 | 950 | 980 |
| 2 | 900 | 960 |
| 3 | 850 | 940 |
| 4 | 800 | 920 |
| 5 | 750 | 900 |
| 6 | 700 | 880 |

Your manager has requested that the maximum possible tabular claim reserve for both employees at any point in time equal \$30,000.

## Part b (3 points)

Calculate the fixed percentage of salary that will be offered as a benefit based on your manager's request. Show your work.

### Explanation

**Desc 50 yo 60 yo Total**

![Table, as the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/cp321-ghfva-2021s-q3b-1.png)

V3 \$16 888 \$23 414 \$40 302

![Table, as the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/cp321-ghfva-2021s-q3b-2.png)

Calculation example at t=5 for a 50-year-old:

= \$6,000 x 0.993 x 0.882

= \$5,260

Final answer: 74.4%

### Examiner Report

In general, this question was poorly answered. No candidate was able to achieve full marks on this question.

Part b) contained a mix of answers: either candidates understood the concept and got many points, or they did not and got very few points. Only a handful of candidates understood that maximum reserve would be at time 3, just at the beginning of LTD payments and after they have completed the elimination period.
