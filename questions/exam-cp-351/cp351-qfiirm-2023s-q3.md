---
id: "cp351-qfiirm-2023s-q3"
exam: "Exam CP-351"
originally_exam: "Exam QFIIRM"
topic: "Stress Testing"
learning_objective: "Tools and Strategies to Manage ALM Risks"
difficulty: medium
type: multi-part
year: 2023
session: Spring
wiki_link:
  - Concepts/Stress+Testing
  - Concepts/Scenario+Analysis
points: 5
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:f3bf2b13b2acfb130fd3d6c83b9ffd662b7ed5ea4c2ceaad7961ed0450d772ae
  sources:
    - "CP 351 curated past exam questions (version 2026-1), p.62-63, sha256:294df5ee4ab8f2a8cdb68535dd84a645de4e972e8f6c870a1bfff1daacc9a51d — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-cp-351-questions.pdf"
    - "CP 351 curated past exam solutions, p.90-91, sha256:9b75259780f5668a525a4feb4ab8f8f6761b26434f521077276f0b626341bb8d — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-cp-351-solutions.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-cp-351/cp351-qfiirm-2023s-q3.md
---

You are a consultant specialized in stress testing for insurance companies.

## Part a (1 point)

Identify four uses of stress testing on investment portfolio.

### Explanation

- Stress tests can explore extreme scenarios
- Stress tests can challenge the models and assumptions used in quantitative analysis
- New products may require it because of insufficient data for statistical modeling
- Can be used to focus effect of extreme scenarios on capital and liquidity
- Should serve to facilitate communication within an institution
- Can be used to establish and communicate a firm's risk appetite
- Integral component of deterministic micro-simulation modeling
- Often required by regulators in assessing capital adequacy

### Examiner Report

Most candidates successfully identified at least four uses of stress testing.

## Part b (2 points)

You begin stress testing for company XYZ and ask for input from employees who design insurance products.

- Employee A recommends stressing the interest rate in isolation by 1-2 basis points, which is a typical movement in the interest rate.
- Employee B recommends stressing the interest rate by 1000-2000 basis points while also stressing the tax rate on bonds.
- Employee C recommends stress testing based on the market conditions during the 2020 pandemic.

Critique each of the employees' recommendations.

### Explanation

Employee A

- The event is given in isolation, which is a scenario, not a stress test
- The event is not extreme

Employee B

- The event is so extreme, it may not be plausible
- Perhaps other factors should also be stressed

Employee C

- Historical scenarios are commonly used
- Constrained by the severity of the 2020 pandemic. Are other extreme but plausible events worthy of testing?

### Examiner Report

Many candidates did not receive full credit on this part because the critique did not include enough information or both positive and negative aspects of the employee's recommendation.

## Part c (2 points)

Now you assess company QRS, which uses stress testing to evaluate risks in their models. You collect the following information on the firm's use of stress testing:

- The objectives of the stress tests were determined by the Chief Risk Officer (CRO) and shared with the Board.
- The stress tests were used to ensure compliance with regulatory frameworks.
- The CRO reviews the results of the stress test and examines the model framework annually.
- Employees seem dismissive of the results, with one commenting "such events would never occur and modeling their impact is a waste of time."

(i) Critique the firm's current use of stress testing.

(ii) Recommend three changes the firm can implement to more effectively utilize stress testing.

### Explanation

- Positive that objectives were shared with the Board.
- The stress tests should inform business decisions as well as be communicated to the Board
- Regular review of the models and results is positive
- Are the events plausible and extreme or implausible? Perhaps the employees' bias is preventing them from seeing the value in the stress testing

(ii)

- Better promote the formally adopted objectives and share results widely.
- Use the stress testing to inform business decisions as well as satisfy regulatory requirements
- Educate employees on value of stress testing and seek input on plausible, yet extreme scenarios to be included
- Be sure that data and IT systems are sufficient for the stress testing
- Continue to regularly review and challenge the results

### Examiner Report

Most candidates performed well on this part, providing a valid critique of the firm's current practices and offering at least three recommendations.
