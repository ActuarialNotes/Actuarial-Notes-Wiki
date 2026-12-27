---
id: "capstone-an-237"
exam: "Exam ACIA-CAPSTONE"
topic: "Production Choice"
learning_objective: "A3. Business, economics, and finance"
difficulty: medium
type: multi-part
bloom: evaluate
wiki_link:
  - Concepts/Production+Choice
  - Concepts/Capital+Budgeting
points: 7
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-25
  last_checked_by: agent:validate-chk-cap-c3b
  content_hash: sha256:d5e9dd7c1dbf47d99c1117ce6cf299f0556784049b68097912c7570b8bbd53d4
  sources:
    - "MIT OpenCourseWare 14.01 Fall 2023, Lecture 6: Production to Costs, sha256:bde73608805f6a5aaa7d308c7d2a6d9b4122f734cb28bcf98fdb8f26dcf70a41 — https://ocw.mit.edu/courses/14-01-principles-of-microeconomics-fall-2023/mit14_01_f23_lec6.pdf"
    - "CORE Econ, The Economy 2.0: Microeconomics, s. 7.3, sha256:acb6b2948ccab2223c2516b97dd2992032686573c67b247ed2e2005b0192e2c1 — https://books.core-econ.org/the-economy/microeconomics/07-firm-and-customers-03-large-scale-production.html"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-acia-capstone/capstone-an-237.md
---

A bakery must choose between two ovens. The weekly fixed cost includes the cost of the capital tied up.

| | Weekly fixed cost | Cost per batch |
| :--- | ---: | ---: |
| Small oven | \$900 | \$12 |
| Large oven | \$2,400 | \$7 |

It expects to sell either 450 or 200 batches a week for the life of the oven, each with probability 50%.

## Part a (1 point)

Calculate the weekly number of batches at which the two ovens cost the same.

### Answer

300

### Explanation

$$900 + 12Q = 2{,}400 + 7Q \quad\Rightarrow\quad Q = 300$$

## Part b (3 points)

Calculate the cost of each oven at each level of sales, and its expected cost.

### Explanation

| | 450 batches | 200 batches | Expected |
| :--- | ---: | ---: | ---: |
| Small oven | \$6,300 | \$3,300 | \$4,800 |
| Large oven | \$5,550 | \$3,800 | \$4,675 |

## Part c (3 points)

The owner chooses the large oven because its expected cost is lower. Give the case against that choice and state what you would advise.

### Explanation

**Points to make:**

- The advantage is only \$125 a week on average, and it rests on a guess of 50% for the high level of sales. The two ovens have the same expected cost at a probability of 40%.
- The large oven costs more in the case where the bakery can least afford it, when sales are low.
- The oven can't easily be sold once installed. The bakery could start with the small oven, learn what demand is and add a second one later.

**Advice:** start small if a second oven can be added at a similar cost, or if a weak year would threaten the business. Choose the large oven if there is good evidence of high demand, such as signed orders.

Source: MIT OpenCourseWare 14.01 Fall 2023, [Lecture 6: Production to Costs](https://ocw.mit.edu/courses/14-01-principles-of-microeconomics-fall-2023/mit14_01_f23_lec6.pdf); CORE Econ, [The Economy 2.0: Microeconomics, s. 7.3](https://books.core-econ.org/the-economy/microeconomics/07-firm-and-customers-03-large-scale-production.html); Actuarial Notes, *Production Choice*. The figures are invented for the question.
