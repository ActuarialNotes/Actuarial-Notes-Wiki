---
id: "cfe201-cfefd-2024s-q2"
exam: "Exam CFE-201"
originally_exam: "Exam CFEFD"
topic: "Capital Budgeting"
learning_objective: "Corporate Finance"
difficulty: medium
type: multi-part
year: 2024
session: Spring
wiki_link:
  - Concepts/Capital+Budgeting
points: 9
verification:
  status: unverified
  confidence: null
  last_checked: null
  last_checked_by: null
  content_hash: sha256:bb2f02e7d7a9a1ecd7f0e2e078e8ce341fdffd77cdde7f1c00df69119b8e11ac
  sources: []
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-cfe-201/cfe201-cfefd-2024s-q2.md
---

Company XYZ has a team of sales professionals who travel to various customers. XYZ is considering the following two business travel options for its sales professionals:

I. Purchase cars for \$35,000 each

II. Reimburse the sales professionals \$0.85 per mile for use of their personal

vehicles

The company has made the following assumptions:

- The annual interest rate is fixed at 5%.
- Gasoline costs are \$0.10 per mile.
- A car is expected to last 100,000 miles or 5 years, whichever comes first. Assume that this car has no salvage value.
- Cars are purchased at the beginning of the year. Reimbursements and gasoline costs are paid at the end of the year.

2. Spring 2024 Continued

## Part a (2 points)

Calculate the cost of business travel for one sales professional using the equivalent annual benefit discounted cash flow method under each of options I and II, assuming a sales professional averages 20,000 miles annually. Show your work.

### Explanation

| | Buy | Reimburse |
|---|---|---|
| Car purchase (one time) | 35,000.00 | - |
| Reimbursement per year | - | 17,000.00 |
| Gasoline | 2,000.00 | - |

| Standalone NPV | 43,658.95 | 73,601.10 |
|---|---|---|
| Equivalent Annual Benefit | 10,084.12 | 17,000.00 |

The Standalone NPV is the present value of each scenario, with the car purchase at time zero and the reimbursements and gasoline at the end of each year.

The Equivalent Annual Benefit was determined by dividing the Standalone NPV by the present value factor, which is determined as: ((1/.05)\*(1-(1/(1.05))^5))

### Examiner Report

Candidates generally did very well on this question.

The goal of this question is to test candidates' understanding of real options and how they might arise in a business setting. Candidates were expected to calculate the value and implications of deciding which projects to pursue when the projects have different lifetimes.

## Part b (1 point)

At the end of 1 year:

- If XYZ has purchased the cars, it can sell the cars for an unknown price.
- If XYZ has provided mileage reimbursements, it can choose to purchase a fleet of cars.

Describe the types of real options that XYZ owns if they initially purchase the cars.

### Explanation

The SOA's model solution is in [its workbook](https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-cfe-201-excel.xlsx), tab *S24 Sol Q2a*.

### Examiner Report

Many candidates answered "option to wait," which is not a real option in this scenario.

XYZ has the option to abandon by selling the cars if the sales professionals aren't driving enough miles to make it worthwhile to keep owning the cars.

XYZ has the option to expand (aka growth option) and buy more cars if they hire more sales professionals.

## Part c (5 points)

XYZ has an option to wait by reimbursing mileage for the first year. Assume the following:

- There is a 50% chance the sales professional drives 5,000 miles per year, and a 50% chance the sales professional drives 25,000 miles per year.
- At the end of the first year, you will know with certainty whether the sales professional will drive 5,000 or 25,000 miles per year each subsequent year. It will match the number of miles driven in the first year.
- At the end of the first year, a new car will cost \$38,000.

Calculate the value of the real option to wait by reimbursing mileage for the first year, assuming a time horizon of 5 years from today (i.e., 4 years from the potential future purchase date). Show your work.

### Explanation

5 Year NPVs:

Wait-Reimburse (5,000 miles): \$18,400.28

Wait-Buy (25,000 miles): \$64,871.31

Reimburse Now (5,000 miles): \$18,400.28

Reimburse Now (25,000 miles): \$92,001.38

Buy Now (5,000 miles): \$37,164.74

Buy Now (25,000 miles): \$45,823.69

| | 5-year NPV |
|---|---|
| Wait | 41,635.79 |
| Buy Now | 41,494.22 |
| Reimburse Now | 55,200.83 |

Value of real option (141.58)

The 5-year NPV of each option is calculated as the weighted probability of each decision (50% probability of 5,000 miles, 50% probability of 25,000 miles).

The value of real option is the difference between the minimum of the Buy Now and the Reimburse Now values, and the value of the option to Wait.

### Examiner Report

Candidates generally did well on the calculations of each of the NPVs, although many candidates did not recognize that the value of the real option is the difference between the lesser of the value of the options to Buy Now and Reimburse Now, and Wait. Many candidates calculated the value as the difference between the average of the Buy Now and Reimburse Now values, and Wait.

## Part d (1 point)

Describe two shortcomings associated with the calculations you performed in part (c).

### Explanation

1. The calculations assume a single time horizon (EAB would have a different value of the option)

2. There is uncertainty in the assumptions (e.g., there is uncertainty in the price of cars and gasoline in the future, or mileage driven by the sales professionals might continue to be unknown at the end of the year or might vary over time)

### Examiner Report

Two examples are listed below, but other examples were accepted for full credit.
