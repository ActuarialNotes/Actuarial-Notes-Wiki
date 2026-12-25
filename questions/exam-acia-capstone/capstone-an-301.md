---
id: "capstone-an-301"
exam: "Exam ACIA-CAPSTONE"
topic: "Break-Even Analysis"
learning_objective: "A3. Business, economics, and finance"
difficulty: hard
type: multi-part
bloom: evaluate
wiki_link:
  - Concepts/Break-Even+Analysis
  - Concepts/Net+Present+Value
points: 6
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-25
  last_checked_by: agent:validate-c4check
  content_hash: sha256:aa364c1a19ff59c76a74e1c5a2a689d18bf50463b96ca279d87fc2505bd7a915
  sources:
    - "https://www.sba.gov/business-guide/plan-your-business/calculate-your-startup-costs/break-even-point"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-acia-capstone/capstone-an-301.md
---

An insurer is considering a pet insurance product. The system costs \$3.6 million and would last six years with no value at the end. The product has a fixed cash cost of \$450,000 a year and contributes \$75 a year for each policy sold and in force. The plan is for a constant 18,000 policies a year. The cost of capital is 9%. Ignore tax, and treat all yearly amounts as paid at the end of the year.

## Part a (3 points)

Calculate the number of policies at which the product breaks even in accounting profit, with straight-line depreciation, and the number at which its net present value is zero.

### Answer
14,000 policies for accounting profit; about 16,700 policies for net present value

### Explanation

Accounting profit:

- Depreciation is ${}3{,}600{,}000/6 = \$600{,}000$ a year.
- The break-even number is $(450{,}000 + 600{,}000)/75 = 14{,}000$ policies.

Net present value:

- $a_{\overline{6}|9\%} = (1 - 1.09^{-6})/0.09 = 4.4859$.
- The system costs the equivalent of ${}3{,}600{,}000/4.4859 = \$802{,}511$ a year.
- The break-even number is $(450{,}000 + 802{,}511)/75 = 16{,}700$ policies.

Adding depreciation to the present value calculation would charge for the system twice.

## Part b (1 point)

Calculate the margin of safety on the net present value basis.

### Answer
7.2%

### Explanation

$$\frac{18{,}000 - 16{,}700}{18{,}000} = 7.2\%$$

## Part c (2 points)

A manager says: "Sales can fall by more than 20% before this product destroys value, so the plan is safe." Assess the statement.

### Explanation

- The manager is using the accounting break-even. Sales of 14,000 are 22% below the plan.
- At that level the product covers its costs but earns nothing on the \$3.6 million. Value is destroyed once sales fall by more than 7.2%. At 16,000 policies, for example, the net present value is about $-\$236{,}000$.
- The analysis changes only one input. If the contribution for each policy or the life of the system were also worse than planned, the margin would be smaller still.
- Break-even analysis also doesn't say how likely a 7% shortfall is. A forecast range or a simulation is needed for that.

Source: U.S. Small Business Administration, *Break-even point* (https://www.sba.gov/business-guide/plan-your-business/calculate-your-startup-costs/break-even-point); Actuarial Notes, *Break-Even Analysis*.
