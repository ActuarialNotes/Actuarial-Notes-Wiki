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
  status: unverified
  confidence: null
  last_checked: null
  last_checked_by: null
  content_hash: sha256:3ffa7587b333dbac25f6b50ff97d9f593da4835079ba76489bb0eae925dc988b
  sources: []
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

Source: Actuarial Notes, *Production Choice*. The figures are invented for the question.
