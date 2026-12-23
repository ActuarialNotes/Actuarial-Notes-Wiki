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
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:c3297691db43ddaf62c9edce88c6d36d51d8c2075f5ad4eb3655a8836e46cca6
  sources:
    - "SOA CFE 201 Curated Past Exam Questions, pp. 131-135, sha256:82fee32e3ff088cfc5053d33020f3147f44939c795d9732d70de9f16d21d3b5d — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-cfe-201-questions.pdf"
    - "SOA CFE 201 Curated Past Exam Solutions, pp. 193-200, sha256:5bb1d846568b7f28727d9e0d669ee61fc320417e03f5438e4ff0b7b77e989ebc — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-cfe-201-solutions.pdf"
    - "SOA CFE 201 Syllabus, Mar 2027/Jul 2027, learning outcomes and readings, pp. 1-6, sha256:512a1a8de09701c25003379b05cc0ee60ed483cfa0f5fae20edf1fac53d637dd — https://www.soa.org/globalassets/assets/files/edu/2026/cfe-201/2026-2027-cfe-201-syllabus.pdf"
  open_findings: 1
  open_critical: 0
  log: .verify/questions/exam-cfe-201/cfe201-cfefd-2021s-q4.md
---

**Questions 1 through 9 pertain to the Case Study.**

**Each question should be answered independently.**

The SOA has taken this sitting's case study off its site. Its [current one](https://www.soa.org/globalassets/assets/files/edu/2026/cfe-201/2026-fall-cfe-201-case-study.pdf) covers the same companies, but its figures may differ.

Blue Jay Tire (BJT) is considering the two options for its product expansion project (Case Study Section 3.4). You are an analyst at BJT.

*Parts (c), (d) and (f) are no longer on this exam and left out.*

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

Recommendations should be justified for full credit.

## Part b (2 points)

"That's too simplistic," argues the COO. "There is a 1/3rd chance that we will be unsuccessful. That \$10 million average profit is really \$15 million if we succeed and \$0 if we fail. We need some relief if we are not successful."

To address the COO's concern, labor union leaders of TNT have agreed to negotiate future employment levels. If profits prove disappointing after year 2, the labor union will allow BJT to lower its expenses by reducing staff in exchange for a one-time \$6 million buy-out. Whitewall Consulting (WC) estimates that the reduced labor costs would allow BJT's profit to be \$3 million per year.

Calculate the value of the option for BJT to reduce staff. Show your work.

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

Using your information from part (a), calculate the highest hurdle rate that would allow BJT to accept the expansion project under the alternative to buy TNT. Show your work.

### Explanation

Hurdle rate is just the discount rate where the NPV is zero

Solving for hurdle rate: value = 100 = 10 / x

Therefore x = 10%

### Examiner Report

Candidates could receive full credit for other recommendations if that recommendation is supported by their calculations.
