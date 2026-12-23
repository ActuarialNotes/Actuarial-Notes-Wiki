---
id: "cp321-ghfvc-2020f-q2"
exam: "Exam CP-321"
originally_exam: "Exam GHFVC"
topic: "Retiree Group Benefits"
learning_objective: "Retiree Group Benefits"
difficulty: hard
type: multi-part
year: 2020
session: Fall
wiki_link:
  - Concepts/Retiree+Group+Benefits
  - Concepts/Actuarial+Assumptions
  - Concepts/Trend
  - Concepts/Funding
  - Concepts/Financial+Reporting
points: 13
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:f44264961635dd9cb1370cf2414b008ec18b284b9818574fc8f28d2d0b021dda
  sources:
    - "SOA, Course CP 321 Curated Past Exam Questions, p. 97-98, sha256:7ee53cdf85208eb00605fa557fb595b54568aa557f8d4e873acbd0be2ca728e6 — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-cp-321-questions.pdf"
    - "SOA, Course CP 321 Curated Past Exam Solutions, p. 152-155, sha256:80e32dcce088e8308ac3b467aaa16431bcdebfd63bf121d446856ac30f0e8698 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-cp-321-solutions.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-cp-321/cp321-ghfvc-2020f-q2.md
---

You are a consulting actuary for Company X, tasked with the review of its retiree plan accounting.

## Part a (2 points)

Explain how long term assumptions factor into the development of retiree benefit obligations.

### Explanation

1) Discount Rate: The rate used should reference market yields at the valuation date, and reflects the estimated timing of benefit payments.

2) Salary Escalation: Assumption should reflect employee's salary at retirement, accounting for inflation/merit increases over their career.

3) Mortality Decrement: Mortality decrements should be based on age and gender. Factors can be based on standard tables, or adjusted for the plan's own experience if it is credible.

4) Termination and Disability Rates: Adjustments for employees that exit the plan and may not be able to collect benefits. Factors can be based on standard tables, or adjusted for the plan's own experience if it is credible.

5) Retirement Rate: Assumptions should be based on age or service-basis when employees can collect benefits prior to normal retirement age.

### Examiner Report

This question tested the candidates on their knowledge of various aspects of group retiree benefits. Results were generally mixed, with most candidates receiving most of or full credits on some parts of the question, and partial to no credit on others.

Different long term assumptions were required in order to receive full credit. Partial credit was given for any answers given without any additional explanation.

## Part b (2 points)

Explain factors that can increase and/or decrease health care trend rates.

### Explanation

1) General Inflation: Increasing inflation can lead to a general increase in the cost of health care goods and services, and in turn increasing trends.

2) Utilization Changes: New health products and services can lead to higher levels of health care utilization, which will increase trend rates.

3) Behavioral Patterns: Behaviors in the general population and employee group can impact cost of care (ie, healthy lifestyles may reduce trends, while smoking can increase it).

4) The GDP: GDP fluctuations can impact government financing of healthcare, which will directly impact health care spend in the commercial market.

5) Benefit Types: Certain benefits, such as Rx, may have a different trend rate than medical coverage in general, which will have an impact on the overall healthcare trend (ie, faster growth in high cost drugs may result in higher Rx trend rates than medical trends, and result in higher overall healthcare trends).

6) Geographic Location: Health care spending patterns can differ by region.

7) Government Programs: New government programs and legislation can be passed that can lead to added medical costs (ie, mandated coverages) and thus higher trends, or vice versa.

8) Plan Provisions: Benefit designs can affect trend, as richer benefits may lead to higher spending, or less rich benefits, such as a high deductible, can reduce trends.

### Examiner Report

Full credit was only received if an explanation of how the factor impacted trend rates was given.

## Part c (7 points)

The company's controller tells you that the Net Periodic Postretirement Benefit Cost (NPPBC) for 2019 was calculated to be \$1,357,000 using a 5% discount rate, but at year end you're made aware of errors in the assumptions originally used to develop the NPPBC and told the following:

- On average, total active service to retirement eligibility of 20 years was off by 1 year
- The annuity factor applied was off by 0.7%
- Discount rate used in the Interest Cost calculation was 30 basis points off
- There is no return on assets
- The amortization of unrecognized amounts is zero
- The accumulated postretirement benefit obligation is assumed to be correct
- Expected benefit payments are unchanged
- Standard retirement age is 65

(i) (2 point) Describe the components of the NPPBC.

(ii) (5 points) Calculate the maximum impact of all known errors in the restatement of the Company X 2019 NPPBC. Show your work.

### Explanation

(i)

NPPBC = Service Cost + Interest Cost + Return on Assets + Amortizations of Unrecognized Amounts

Service Cost = Active EPBO / (retirement age – current age)

Interest Cost = Discount Rate \* (APBO + Service Cost – EBP/2)

Active EPBO = Number of Actives \* Claims Cost \* Annuity \* Survival Factor \* Trend Factor \* Discount Factor

Active APBO = Active EPBO \* Attribution Factor

(ii)

As we are given that both the return on assets and amortization of unrecognized amounts equal zero, then only the Service Cost and Interest Cost are impacted by the errors:

Service Cost

Original age impact: 1 / (65-45) = .05

Updated age impact: 1 / (65-46) = .05263

Age Adjustment: .05263 / .05 = 1.05263

We can ignore the possibility of age being off in the other direction, as that would reduce the liability

The EPBO is impacted by the annuity factor error, and must be increased by 1.007

The overall impact to Service Cost, therefore, is a product of multiplicative changes:

Age Adjustment \* Annuity Adjustment = 1.05263 \* 1.007 = 1.06

Interest Cost

Original discount rate: .05

Updated discount rate: .053

Interest Cost Adjustment = .053 / .05 = 1.06

As the adjustment is the same for both the Service Cost and the Interest Cost, the overall correction is 6%

Original 2019 NPPBC: \$1,357,000

Maximum Error: 6%

Maximum NPPBC Liability: \$1,357,000 \* .06 = \$81,420

### Examiner Report

Most candidates did well on part (i) of the question, but struggled on part (ii). As the question asked for the maximum liability, points were deducted if candidates assumed the errors in directions that would lessen the liability. Very few candidates received full credit, but most received at least partial credit.

## Part d (1 point)

The company Controller is concerned about the tax implications of its retiree plan funding.

Identify characteristics of an ideal funding vehicle that specifically pertain to the Controller's concerns.

### Explanation

1. Company tax deductions for contributions that adequately fund retiree health benefits

2. A tax-free or tax-deferred savings mechanism for employees

3. Investment earnings that accumulate in a tax-sheltered environment

4. Tax-free benefits paid to employees

### Examiner Report

The Controller was specifically concerned about tax concerns, so points were deducted for characteristics raised that did not address tax concerns specifically.

## Part e (1 point)

Recommend a funding vehicle with the characteristics identified in (d) above. Justify your answer.

### Explanation

I would recommend a VEBA, which would best address the Controller's concerns about tax implications. The money contributed by the employer is tax deductible, the funds grow tax-free, and the money can be taken out tax free as long as it is used for qualified medical expenses.

### Examiner Report

For full credit, the candidate had to correctly identify a retirement vehicle that was tax advantaged, and explain the tax advantages to justify the answer. Several different retirement vehicles were acceptable.
