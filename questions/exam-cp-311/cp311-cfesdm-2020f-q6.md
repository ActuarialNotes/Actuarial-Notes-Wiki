---
id: "cp311-cfesdm-2020f-q6"
exam: "Exam CP-311"
originally_exam: "Exam CFESDM"
topic: "Linear Optimization"
learning_objective: "Decision Modeling and Optimization"
difficulty: hard
type: multi-part
year: 2020
session: Fall
wiki_link:
  - Concepts/Linear+Optimization
  - Concepts/Decision-Making
  - Concepts/Management+Science
points: 17
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:17c15665ce3ff06873bbf63e3fd10a97ffd4519c4f80465cdc544de74c68e1b1
  sources:
    - "SOA, CP 311 Curated Past Exam Questions, p. 72, sha256:fea92d911a4f1c5a91865eaf72c9c2a0215a3edbb4c17f7a27f5991e9c116402 — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-cp-311-questions.pdf"
    - "SOA, CP 311 Curated Past Exam Solutions, pp. 114-119 of the file, sha256:b1f5e105659cf4f39462b3320053a1dfb793f932d4b3a2edfbceffe45728308f — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-cp-311-solutions.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-cp-311/cp311-cfesdm-2020f-q6.md
---

Case Study Fall 2020

The SOA has taken this sitting's case study off its site. Its [current one](https://www.soa.org/globalassets/assets/files/edu/2026/cp-311/2026-fall-cp-311-case-study.pdf) covers the same companies, but its figures may differ.

## Part a (1 point)

(i) Define discrete optimization.

(ii) Explain how linear optimization can be used to approximate solutions to discrete optimization problems.

### Explanation

(i) An optimization model is said to be a discrete optimization model if all of the constraints and the objective function are linear functions, and all of the decision variables are required to be whole numbers.

(ii) The usual linear optimization method can be used to find an 'approximate' solution without consideration for the discrete requirement that the solution be a whole number. This solution is certain to be close to the discrete solution. The solution can then be rounded and the nearest possible discrete solutions tested to determine the optimal solution with this additional constraint.

### Examiner Report

Candidates were intended to demonstrate knowledge of linear and discrete optimization via the set-up of a relatively straight-forward discrete optimization. Candidates that interpreted the ask to maximize revenue generally received full or nearly-full credit throughout the question. Partial credit was given to those that attempted to maximize profit or set up their original constraints incorrectly, as long as future optimization was correct for their given set-up. However, many candidates that attempted to maximize profit rather than revenue struggled to adequately describe how they accounted for the cost of a voucher opposed to the cash refund and construct appropriate constraints for each scenario.

Part (a) was generally well answered with those receiving full credit adequately describing discrete optimization as requiring a whole number solution.

## Part b (2 points)

Information on Blue Jay Air (BJA) can be found in Section 2 of the Case Study.

Analysis on BJA flight attendance shows that, on average for any given flight, 5% of customers do not show up. BJA does not issue refunds to customers who do not show up for flights.

BJA is considering implementing an intentional overbooking strategy in an effort to maximize revenue. Customers are considered overbooked when they are asked to give up their seat. As part of this strategy, overbooked customers will be given a \$1200 voucher.

Under this strategy, senior management would like to ensure that the total expected value of vouchers issued is no more than 2% of total revenue.

Additionally, because BJA is mindful of its reputation, senior management would like to expect no more than 1% of customers are overbooked on any given flight.

BJA flight tickets cost \$900 per person and plane capacity is 300 customers per flight.

You are asked to build a linear optimization model to analyze this strategy.

(i) State the objective function.

(ii) State the constraint functions.

### Explanation

Objective – maximize revenue from ticket sales

Let x be the number of tickets sold

Let y be the number of "overbooked" passengers who arrive, but are not given a seat on a flight

(i) The objective function is: Max 900 \* x

(ii) The constraint functions are:

0.02 \* 900 \* x – 1200 \* y >= 0 ; vouchers issued are no more than 2% of final ticket sale revenue

0.01 \* x – y >= 0 ; no more than 1% of customers issued vouchers for overbooking

x has a positive integer value

### Examiner Report

Candidates that did well on Part (b) recognized the question requested revenue to be optimized and recognized that vouchers do not impact revenue. Partial credit was given to those that attempted to optimize profit with adequate explanation of how they handled the cost of the voucher. Candidates that approached this route should have recognized the cost of the voucher is less than the face amount.

## Part c (4 points)

For the optimization problem defined in part (b):

(i) Calculate the optimal solution. Show your work.

(ii) Critique the inclusion of both constraint functions in the model.

### Explanation

(i) the expectation of y can be expressed as a function of x, namely:

**y = max( 0.95\*x – 300, 0)**

if x &lt;= 315 then y = 0

if x > 315 then y > 0

when x > 315,

**0.02\*900\*x – 1,200\*(0.95\*x – 300) >= 0**

**= 18\*x >= 1,140\*x – 360,000**

= x &lt;= 360,000/1,122 = 320.86

since x must be discrete, x &lt;= 320

**0.01\*x – (0.95\*x – 300) >= 0**

**= -0.94\*x >= -300**

= x &lt;= 300/0.94 = 319.15

since x must be discrete, x &lt;= 319

Therefore, the optimal solution subject to all the constraints occurs when x = 319. The optimal solution is 900\*319 = 287,100.

(ii) Since the expectation of y can be expressed as a function of x (as they are defined in part b)), this problem can be simplified into a one-dimensional linear optimization problem. As such, one constraint will always dominate the other. In this case, the requirement to have issued voucher value be no greater than 2% of total revenue is dominated by the requirement to have no more than 1% of customers subject to overbooking.

### Examiner Report

Candidates who correctly identified the objective function and constraint functions in part (b) performed well on part (c) as well. Full credit was given for correct optimization of alternate answers to part (b); however, many candidates constructed answers to part (b) that were more difficult to optimize and achieve credit on part (c)

## Part d (0.5 points)

Recent legislation was passed that requires airlines to offer overbooked customers a voucher valued at a minimum of \$600 plus twice the value of the original ticket price.

State the new constraint functions.

### Explanation

Due to the recent legislation, the refund voucher must be at least a value of: \$600 + \$900\*2 = \$2,400

Therefore, the objective function remains unchanged as follows: max 900\*x

The new constraint functions are as follows:

0.02 \* 900 \* x – 2400 \* y >= 0 ; vouchers issued are no more than 2% of final ticket sale revenue

0.01 \* x – y >= 0 ; no more than 1% of customers issued vouchers for overbooking

x has a positive integer value

### Examiner Report

To obtain full credit, candidates only needed to restate the value of the voucher in the constraint function. Those candidates that attempted to optimize revenue or include the cost of vouchers as a revenue item struggled with part (f) as their set up complicated this constraint.

## Part e (1.5 points)

(i) Calculate the optimal solution for the optimization model defined in part (d). Show your work.

(ii) Explain how the relationship between the constraint functions has changed compared to how they were defined in part (b).

### Explanation

(i) when x > 315,

**0.02\*900\*x – 2,400\*(0.95\*x – 300) >= 0**

**= 18\*x >= 2,280\*x – 720,000**

= x &lt;= 720,000/2,262 = 318.30

since x must be discrete, x &lt;= 318

Therefore, the new optimal solution subject to all the constraints occurs when x = 318. The optimal solution is 900\*318 = 286,200.

(ii) Due to the more severe penalty imposed on BJA when overbooking, the requirement to have issued voucher value be no greater than 2% of total revenue becomes more stringent than the requirement to have no more than 1% of customers subject to overbooking (which as a result is no longer the dominant constraint).

### Examiner Report

Candidates that correctly solved their stated optimization and constraint functions received full credit for part (i). Partial credit was given for correct optimization of constraints that set up incorrectly.

## Part f (2 points)

Further legislation requires airlines to offer overbooked customers the option to receive the value of the voucher in the form of a full cash refund.

Assuming all overbooked customers elect to take the cash refund option:

(i) Explain how this new legislation changes the model.

(ii) Calculate the new optimal solution. Show your work.

### Explanation

(i) This latest legislation will impact BJA's revenue, as BJA can no longer rely on providing reimbursements in the form of vouchers to overbooked customers. BJA must now provide cash refunds to customers who are overbooked, which will directly impact revenue and consequently the objective function.

Therefore, the objective function must be redefined as follows: max 900\*x – 2,400\*y

(ii) The consequence of this change is that y must now be minimized in order to maximize the objective function, while keeping x as large as possible.

**y = 0.95\*x – 300**

set y = 0 and solve for x,

**0 = 0.95\*x – 300**

**300/0.95 = x = 315.79**

since x must be discrete, either x = 315 or x = 316

when x = 315, y = max(0.95\*315 – 300, 0) = 0

objective function: 900\*315 – 2,400\*0 = 283,500

when x = 316, y = max(0.95\*316 – 300, 0) = 0.2

objective function: 900\*316 – 2,400\*0.2 = 283,920

Therefore, the new optimal solution is 283,920 and occurs when x = 316

### Examiner Report

Candidates that recognized the original vouchers did not cost BJA the full cash amount did well on part (f). No credit was given for answers that assumed cash and vouchers were of equivalent value.

## Part g (4 points)

Critique the optimization model's representation of:

(i) The overbooking strategy. Justify your answer.

(ii) BJA's business strategy. Justify your answer.

### Explanation

(i) The model is too simple. The current version of the model is deterministic and does not consider that there is variability in the number of people who do/do not show up for a flight (i.e., will be higher or lower than 5%, even 0%, for each flight).

(ii) The strategy of optimizing revenue via allowing for overbooking does not consider BJA's overall business strategy. It may be inconsistent with a strategy and marketing an emphasis on safety and commitment to quality. The potential of overbooking may be unacceptable to business travelers and could cause BJA to ultimately lose revenue from that segment.

### Examiner Report

Candidates generally provided adequate answers critiquing the model in light of BJA's corporate strategy. Full credit answers should recognize the model for overbooking was too simplistic and didn't account for a number of variables that would impact the number of overbooked passengers nor longer term revenue impacts of overbooking. A full credit answer would also recognize BJA's strategy of emphasizing safety and/or their target business travel customer.

## Part h (2 points)

Design a solution to incentivize overbooked customers to choose the voucher over the full cash refund equivalent to the voucher value. Justify using decision architecture.

### Explanation

BJA may incentivize customers to choose a voucher by instantly issuing digital vouchers and attaching pictures of locations that could be reached with a voucher of their amount. This leverage system 1 thinking by both simplifying the process for obtaining a voucher vs. requesting cash and arousing a passenger's emotion by illustrating the locations they could visit.

### Examiner Report

Candidates were intended to answer part (h) within the context of system 1 and 2 thinking about how each could be used or bypassed to incentivize passengers to choose a travel voucher. Partial credit was given for sound strategies to influence a passenger's decision without reference to rational based on choice architecture.
