---
id: "cfe201-cfefd-2021s-q4"
exam: "Exam CFE-201"
originally_exam: "Exam CFEFD"
topic: "Capital Budgeting"
learning_objective: "Corporate Finance"
difficulty: hard
type: multi-part
year: 2021
session: Spring
wiki_link:
  - Concepts/Capital+Budgeting
  - Concepts/Mergers+and+Acquisitions
points: 5
verification:
  status: unverified
  confidence: null
  last_checked: null
  last_checked_by: null
  content_hash: sha256:4d066d63042f9f872cb52ff4900d080b003b6e8f7b8295754c4c6589c894cfc8
  sources: []
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-cfe-201/cfe201-cfefd-2021s-q4.md
---

**Questions 1 through 9 pertain to the Case Study.**

**Each question should be answered independently.**

[The SOA's case study for this sitting](https://www.soa.org/globalassets/assets/files/edu/2021/spring/exams/spring-2021-exam-cfefd-case-study.pdf)

Blue Jay Tire (BJT) is considering the two options for its product expansion project (Case Study Section 3.4). You are an analyst at BJT.

*Parts (c), (d), (f) are left out: we didn't find them in this exam's learning outcomes.*

## Part a (2 points)

(i) Calculate the Net Present Value (NPV) for each of the two alternatives of the product expansion project. Show your work.

(ii) Recommend which alternative BJT should select based on your calculation in (i). Justify your recommendation.

### Explanation

(i)

Under the option to buy TNT.

First need to calculate the WACC for the project

r(WACC) = [equity/(equity + debt)] x r(equity = [debt/(equity + debt)] x r(debt) x (1 - tax rate)

Since BJT is a member of RPPC, it makes sense to use RPPC's info for the WACC

= 0.6 x 14% + 0.4 x 8% x (1 - 20%)

= 0.1096 or 10.96%

Value of the project is just future cashflows discounted at the WACC

Value = 10.0 / 10.96% = 91.24

NPV = value less the cost of buying TNT

NPV = 91.24 - 100 = -\$8.76 million

Under the option to build its own plant.

We can use the same WACC for the project as calculated in part a)

Value of the project is just future cashflows discounted at the WACC

However, we need to account for the 2-year delay in getting the plant built and running value = 1/(1+ 10.96%)^2 \* 12/10.96%

value = 88.93

NPV = value less the cost of building the plant

NPV = 88.93 - 85 = \$3.93 million

(ii) Generally, we should follow the course of action that leads to the highest NPV

There were a lot of simplifying assumptions that went into the NPV calculations that perhaps should be reviewed

The NPV for the project to buy TNT is negative

The NPV for the project to built their own plant is positive

So, with respect to these calculations BJT should build their own tire plant since that gives the best result.

### Examiner Report

This question test candidates on Section 1 – LOs 1a & 1d the cost of capital to use for some project and how to finance it. The candidates generally struggled in part c) and f). In parts a) and b), most candidates did generally well and were able to calculate the NPV for two alternatives of the expansion project; and made correction financial decision based on the NPV calculation.

In part c), many candidates struggled. This part tests the candidate's knowledge utilization from the learning objectives 4b and 4c. Most candidates only stated the simple statistics without stating concerns/comments about the accuracy of the model/graph/numbers. Quite a few candidates did not state enough observations with respect to the stochastic output. We expected multiple observations with respect to the stochastic output; and comments displaying some concern for the accuracy of the numbers/model/graph.

In part d) and e), the candidates generally did well except e) ii. Several candidates forgot the definition of the profitability index.

In part f), this is a summary of the summary results from prior parts. Most candidates forgot to evaluate the results of prior methodology; or they failed to discuss the limitation or concerns. Several candidates did not provide adequate support for their position in order to justify their recommendations.

Recommendations should be justified for full credit.

## Part b (2 points)

"That's too simplistic," argues the COO. "There is a 1/3rd chance that we will be unsuccessful. That \$10 million average profit is really \$15 million if we succeed and \$0 if we fail. We need some relief if we are not successful."

To address the COO's concern, labor union leaders of TNT have agreed to negotiate future employment levels. If profits prove disappointing after year 2, the labor union will allow BJT to lower its expenses by reducing staff in exchange for a one-time \$6 million buy-out. Whitewall Consulting (WC) estimates that the reduced labor costs would allow BJT's profit to be \$3 million per year.

Calculate the value of the option for BJT to reduce staff. Show your work.

4. Spring 2021 Continued

### Explanation

Redoing our work from part a) ii, if BJT is successful 2/3 of the time it earns \$15M but the other 1/3 it earns 0

Value if successful = 15 / 10.96% = 136.86

Value if unsuccessful = 0 / 10.96% = 0

Applying the probability of success, value = 2/3 x 136.86 + 1/3 x 0 = 91.24

NPV = 91.24 - 100 = -\$8.76 million same answer as part a)

Now to account for the option from the labor union to cut staffing

Value if successful = 15 / 10.96% = 136.86

Value if unsuccessful has cashflows of 0, (0 -6), 3, 3, 3, 3, ...

= 0(10.96)^-1 + -6(1.1096)^-2 + (3 / 0.1096) x (1.1096)^-2 = 17.36

Applying the probability of success, value = 2/3 x 136.86 + 1/3 x 17.36 = 97.03

NPV = 97.03 - 100 = -\$2.97 million

The value of the "option" to reduce the scale of the project is the NPV (with option) - NPV (w/o option)

Option value = -2.97 - -8.76 = \$5.79M

So the option to scale back the plant has value but not enough to make the NPV of buying the TNT plant positive

## Part e (1 point)

"This is all too complicated," states BJT's Head of Sales. "There are so many factors and assumptions that we are just fooling ourselves. We should use a simple rule-of-thumb to compare our alternatives," he suggests.

Using your information from part (a)

(i) Calculate the highest hurdle rate that would allow BJT to accept the expansion project under the alternative to buy TNT. Show your work.

(ii) Calculate the profitability index value for BJT's expansion project under the alternative to build its own plant. Show your work.

(iii) Recommend which alternative Blue Jay Tire should select based on the above rules of thumb. Justify your recommendation.

### Explanation

(i)

Hurdle rate is just the discount rate where the NPV is zero Solving for hurdle rate: value = 100 = 10 / x

Therefore x = 10%

(ii)

Profitability Index = NPV / Initial Investment

From part a) the NPV = \$3.93M

Profitability Index = 3.93 / 85 = 0.046

(iii)

Hurdle rate just changes the discount rate until the NPV becomes zero; then use the hurdle rate to evaluate the project and its financing

Invest if the profitability index is > 0 or higher if you also have the option to delay the investment

Applying these rules-of-thumb validated what we knew by calculating the NPVs.

So, building their own tire plant still gives BJT the best outcome

### Examiner Report

Candidates could receive full credit for other recommendations if that recommendation is supported by their calculations.
