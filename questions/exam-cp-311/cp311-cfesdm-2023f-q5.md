---
id: "cp311-cfesdm-2023f-q5"
exam: "Exam CP-311"
originally_exam: "Exam CFESDM"
topic: "Linear Optimization"
learning_objective: "Decision Modeling and Optimization"
difficulty: hard
type: multi-part
year: 2023
session: Fall
wiki_link:
  - Concepts/Linear+Optimization
  - Concepts/Management+Science
  - Concepts/Decision+Analysis
points: 18
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:2934b9d6475924458a2234c14411e295f7f4e44c8f2da02557515c10d3e3e14e
  sources:
    - "SOA, CP 311 Curated Past Exam Questions, p. 23, sha256:fea92d911a4f1c5a91865eaf72c9c2a0215a3edbb4c17f7a27f5991e9c116402 — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-cp-311-questions.pdf"
    - "SOA, CP 311 Curated Past Exam Solutions, pp. 36-40 of the file, sha256:b1f5e105659cf4f39462b3320053a1dfb793f932d4b3a2edfbceffe45728308f — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-cp-311-solutions.pdf"
  open_findings: 1
  open_critical: 0
  log: .verify/questions/exam-cp-311/cp311-cfesdm-2023f-q5.md
---

2023 Fall Case Study:

[The SOA's case study for this sitting](https://www.soa.org/globalassets/assets/files/edu/2023/fall/exams/fall-2023-cfesdm-exam-case-study.pdf)

Information on Blue Jay Air (BJA) can be found in Section 2 of the Case Study.

The government of New Peabody has proposed a revenue guarantee program for airlines operating routes to the destination. They are proposing a \$100 reimbursement per arriving passenger, up to a maximum of 100 passengers per flight, for airlines meeting the following criteria:

- Profit Margin must be at most 10%, where Profit Margin = (Revenue – Expenses) / Revenue
- The price for a Business class seat must be at most five times the price for an Economy class seat

BJA wants to explore this new potential destination. You are given the following assumptions:

- Aircraft seat configuration:
  - 50 Business class seats
  - 230 Economy class seats
- Fuel cost is \$200,000 per flight
- Total operating expenses are \$150,000 per flight
- Seat occupancy is 70% for Business and 80% for Economy per flight

BJA seeks to maximize profits while maintaining eligibility for the revenue guarantee program.

## Part a (2 points)

State the objective function.

### Explanation

B = Price for Business seat

E = Price for Economy Seat

Revenue = (50 \* 70% \* B) + (230 \* 80% \* E) +10,000

Expense = 200,000 + 150,000

Income = Revenue - E\*pense

Max Income = (50 \* 70% \* B) + (230 \* 80% \* E) +10,000 – (200,000 + 150,000)

Given the model is set up with fixed demand (i.e. 70% occupancy for business and 80% occupancy for economy), the flight load is always greater than 100 passengers, hence the revenue reimbursement of \$10,000 is maxed out.

### Examiner Report

This question tests candidates' knowledge of linear and non-linear optimization models. Successful candidates demonstrated ability to set up objective functions and constraints based on business context. Generally, candidates performed well in the first half of the question, related to linear optimization model. Performance varied in the second half, related to non-linear optimization model.

Candidates generally did well for this part of the question. To receive full marks, candidates needed to include the \$10,000 reimbursement as revenue. Partial marks were awarded for otherwise setting up the revenue and expense structure correctly.

## Part b (2 points)

State the constraints.

### Explanation

Profit Margin = (Revenue – Expenses) / Revenue &lt;=10%

(35B + 184E + 340,000) / (35B + 184E + 10,000) &lt;= 10%

B/E&lt;=5

Non-negativity B, E > 0

> [!note] Editor's note
> The numerator should have -340,000, not +340,000, because 10,000 - 350,000 = -340,000. Part d uses the right sign.

### Examiner Report

Most candidates were able to successfully state the constraints. A large portion of candidates failed to include the \$10,000 reimbursement as revenue.

## Part c (2 points)

Sketch the feasibility region.

### Explanation

ANSWER:

![Exhibit, as the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/cp311-cfesdm-2023f-q5-1.png)

Non-negativity constraints are considered by not plotting past x- and y-axis.

### Examiner Report

Candidates generally did well for this part of the question. Marks were awarded for graphing constraints from part b) and correctly identifying the feasibility region.

## Part d (2 points)

Determine the optimal prices for each Business and Economy class seat.

### Explanation

The optimal solution is where constraints cross, hence solving for the system of linear equations:

(35B + 184E +10,000 – 350,000)/ (35B + 184E +10,000) &lt; 10% B &lt;= 5E

35B + 184E – 34,0000 &lt; 3.5B + 18.4E + 1,000

31.5B + 165.6E &lt;341,000

(plug in B = 5E)

31.5 \* 5E + 165.6E &lt; 341,000

E=1,055

B= 5,277

### Examiner Report

Candidates generally did well for this part of the question. Successful candidates were able to identify that optimal solution is where the constraint functions cross and solve the system of linear equations. To receive full marks, the profitability margin constraint must include the \$10,000 reimbursement as revenue.

## Part e (1 point)

Management has identified additional uncertainty driven by both travel demand and fuel costs, which are assumed to be independent. The following scenarios have been developed and are assumed to occur with equal likelihood:

| Demand Scenario | Reimbursement per passenger | Total passenger cap for reimbursement |
|---|---|---|
| High | \$50 | 150 |
| Low | \$200 | 50 |

| Fuel Cost Scenario | Fuel cost per flight |
|---|---|
| High | \$500,000 |
| Low | \$50,000 |

State three areas of flexibility when using the two-stage linear optimization modeling paradigm.

### Explanation

1. Modeling different number of states of the world

2. Modeling different probabilities of states of the world

3. Modeling different number of stages

### Examiner Report

Performance varied for this part of the question. To receive full marks, candidates need to state all three areas of flexibility related to two-stage linear optimization model.

## Part f (1 point)

List the possible states arising from the Demand and Fuel Cost Scenarios.

### Explanation

| State | Fuel Cost | Reimbursement | Probability |
|---|---|---|---|
| 1 | 50,000 | 50/passenger up to 7500 | 0.25 |
| 2 | 50,000 | 50/passenger up to 7500 | 0.25 |
| 3 | 500,000 | 200/passenger up to 10000 | 0.25 |
| 4 | 500,000 | 200/passenger up to 10000 | 0.25 |

> [!note] Editor's note
> The table repeats two states and leaves out the other two. The four states are each fuel cost (50,000 or 500,000) with each reimbursement (\$50 a passenger up to 7,500, or \$200 a passenger up to 10,000), at 0.25 each. Part g uses these four.

### Examiner Report

Candidates performed well for this part of the question. Most candidates received full marks, which required listing out the four combinations of demand and fuel cost scenarios.

## Part g (2 points)

State the objective function for the new two-stage model.

### Explanation

Max Income

= 0.25 \* [(50 \* 70% \* B) + (230 \* 80% \* E) + 7,500 – (500,000 + 150,000)] + 0.25 \* [(50 \* 70% \* B) + (230 \* 80% \* E) + 7,500 – (50,000 + 150,000)] + 0.25 \* [(50 \* 70% \* B) + (230 \* 80% \* E) + 10,000 – (500,000 + 150,000)] + 0.25 \* [(50 \* 70% \* B) + (230 \* 80% \* E) + 10,000 – (50,000 + 150,000)]

### Examiner Report

Performance varied for this part of the question. Successful candidates were able to list out the four states, assign equal probability, and recognize the different reimbursement payments and fuel costs.

## Part h (3 points)

Management has identified that the expected seat occupancy assumption is not realistic, because demand should be a function of price. They note that demand continuously and linearly decreases proportional to price.

- Full demand for business class tickets is achieved at \$1000.
- There is no demand for business tickets at \$4000.
- Full demand for economy tickets is achieved at \$500.
- There is no demand for economy tickets at \$2000.

They request the model developed in parts (a) and (b) to be updated to reflect this relationship between price and demand.

State the updated objective function.

### Explanation

B = Price for Business seat

D\_b = Demand for Business seat

E = Price for Economy Seat

D\_e = Demand for Economy seat

D\_b = (4,000 – B) / (4,000 – 1,000) => (4,000 – B) / 3,000

D\_e = (2,000 – E) / (2,000 – 500) => (2,000 – E) / 1,500

Revenue = (50 \* D\_b \* B) + (230 \* D\_e \* E) + min(10,000, 100 \* [50 \* D\_b + 230 \* D\_e])

Expense = 200,000 + 150,000

Objective function = Revenue - Expense

### Examiner Report

Most candidates were unable to incorporate the demand functions into the ticket sales. Very few candidates incorporated the demand functions into the reimbursement.

## Part i (1 point)

State the updated constraints.

### Explanation

Updated constraints:

Profit Margin = (Revenue – Expenses) / Revenue &lt;=10%

Revenue = (50 \* (4,000 – B) / 3,000 \* B) + (230 \* (2,000 – E) / 1,500 \* E) + min(10,000, 100 \* [50 \* (4,000 – B) / 3,000 + 230 \* (2,000 – E) / 1,500])

Expense = 200,000 + 150,000

1,000 &lt;= B &lt;= 4,000 500 &lt;= E &lt;=2,000

Old constraints carried forward:

B/E &lt;= 5

Non-negativity B, E > 0

### Examiner Report

Candidates that did well on (h) were generally able to update the constraints correctly. Most candidates carried forward the constraints that did not change and were awarded partial marks.

## Part j (2 points)

Recommend two additional enhancements to make the model more realistic. Justify your answer.

### Explanation

Sample responses:

Demand can be enhanced with a seasonality component; this can be modeled based on the months in a year and historical business and leisure travel levels. Fuel price can be enhanced with a variable component that depends on the load of the plane, such as the number of seats sold.

### Examiner Report

Most candidates were able to suggest reasonable enhancements to the model. Full marks were only awarded for both describing the enhancement and proposing how the model should be updated.
