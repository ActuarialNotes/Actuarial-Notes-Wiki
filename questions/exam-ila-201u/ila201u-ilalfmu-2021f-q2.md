---
id: "ila201u-ilalfmu-2021f-q2"
exam: "Exam ILA-201U"
originally_exam: "Exam ILALFMU"
topic: "Economic Capital"
learning_objective: "Capital Management"
difficulty: hard
type: multi-part
year: 2021
session: Fall
wiki_link:
  - Concepts/Economic+Capital
  - Concepts/Capital+Adequacy
  - Concepts/Regulatory+Capital
  - Concepts/Rating+Agency
points: 9
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:1393f9403756a5c81a474682ba3699c85895c61ad04537fa5fcdde18ad178180
  sources:
    - "SOA ILA 201U Curated Past Exam Questions, pp. 119-121, sha256:165de131024afcc426e38b4bb02ff3648f6fd1f34c48efd40dc627ffc35f4657 — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-ila-201u-questions.pdf"
    - "SOA ILA 201U Curated Past Exam Solutions, pp. 179-182, sha256:3f746970ef53565202457b9014c5f0866b92cc02da78922bafecc29f107de27c — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-ila-201u-solutions.pdf"
    - "SOA ILA 201U curated questions workbook, tab F21 2(a)(b) Solution, sha256:5b600f92bb1da4f2a623efc84c206be71759bd5c7c4ca14529f68bd2afb304c4 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-ila-201u-excel.xlsx"
    - "SOA ILA 201U Syllabus, 2026-2027, learning objectives, sha256:daa04ce74955f3f9410aa18ae501d020420272b16de1fe550a788bf89c1d4e87 — https://www.soa.org/globalassets/assets/files/edu/2026/ila-201u/2026-2027-ila-201u-syllabus.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-ila-201u/ila201u-ilalfmu-2021f-q2.md
---

PCLC Life Insurance Company is currently an A-rated company by S&P. The company has recently implemented economic capital models in order to explore the implications of various capital levels on multiple key business objectives.

The following information is provided:

- Risk threshold by financial variables

| Financial Variable | Risk Threshold-Name | Risk Threshold-Quantity | Company Rating |
|---|---|---|---|
| RBC Ratio | Default | 100% of authorized level | D or Below |
| S&P Capital Adequacy Ratio (CAR) | One-Notch Downgrade | 150% | BB or Below |

- Simulated capital information

| | RBC Default | S&P CAR |
|---|---|---|
| Probability of One-Notch downgrade or default over 1 year | 0.05% | 2% |
| Value at Risk (VaR) of RBC or S&P CAR | 160% | 190% |
| Mean of risk capital | 650,000 | 740,000 |
| Annual Discount Rate | 3% | 4% |

## Part a (2 points)

Calculate the amount of RBC and S&P capital available for release for year 1. Show all work.

### Explanation

From the SOA's solutions workbook, tab *F21 2(a)(b) Solution*:

|  | RBC Default | S&P CAR |
|---|---|---|
| Probability of One-Notch downgrade or default | 0.05% | 2% |
| VaR of RBC or S&P CAR | 160% | 190% |
| Mean of risk capital | 650,000 | \$740,000 |
| Annual Discount Rate | 3% | 4% |

| Financial Variable | Risk Threshold-Name | Risk Threshold-Quantity (%-age of  of authorized level) | Company Rating |
|---|---|---|---|
| RBC Ratio | Default | 100% | D or Below |
| S&P CAR | One-Notch Downgrade | 150% | BB or Below |

| excess capital ratio over threshold | =Simulated capital - risk threshold |  |
|---|---|---|
|  | =160%-100% | =190%-150% |
|  | 60% | 40% |
| Capital Release at end of year 1 | =excessl capital ratio x mean of risk capital |  |
|  | \$390,000.00 | \$296,000.00 |
| Current capital available for release | = capital release at end of year 1 / (1+disc) |  |
|  | 378,640.78 | 284,615.38 |

### Examiner Report

This question tested the candidates' understanding of economic capital and applying the multi-stakeholder, multi-objective approach.

Candidates were generally able to demonstrate knowledge of all the key steps to perform the required calculations. Common errors included using the probability of downgrade or default over 1 year; not apply discounting; and using the ratio of available capital / risk threshold instead of taking the difference.

Please refer to the excel for the model solution

## Part b (2 points)

You are given the following additional capital information:

- Capital available for release based on the current economic capital model with VaR 99.5 over 1 year: 400,000
- Capital available for release in year 2

| Financial Variable | Year 2 |
|---|---|
| RBC (Default) | -50,000 |
| S&P CAR (Downgrade) | 500,000 |

Contrast the difference between PCLC's results when using the economic capital method versus the multi-objective approach.

### Explanation

Economic capital model indicates there is an excess capital of 400,000 that can be released. Capital of 379,000 can be released under the RBC model in year 1, but there is a deficit in year 2.

Under S&P, there is excess capital in both year 1 and 2 (284k and 500k).

The different capital models indicate that there is enough capital to be released in year 1 from the different stakeholder viewpoints, but not in year 2 where the challenge is on RBC where capital cannot be released. The company needs to assess their objectives, as well as meeting RBC and S&P requirements by finding the right weightings on each capital requirement and optimize what is best for the company.

### Examiner Report

Candidates who described the capital excess / deficiencies at each time period and how it links to multi-stakeholder generally did well on this question. Full credit was received when discussing the need to balance the objectives of the different capital metrics. Candidates generally identified the capital available for release or shortfall under EC and RBC. Few candidates noted the S&P amount for both year 1 and year 2. Candidates that did well identified that the company would require additional capital of 50K in year 2 under RBC and used that to explain the value of a multi-objective view.

## Part c (5 points)

Critique the following statements:

A. Economic capital is a key measure of risk from a regulatory perspective and used only for capital adequacy.

B. In consideration of all stakeholders' risk and capital adequacy objectives, the economic capital method is an appropriate measure. All current capital approaches apply only to the insurance industry.

C. A similarity in the RBC ratio and S&P CAR is that both have a real consequence if you fall below a certain threshold and both have a solvency focus. Risks in RBC ratio are modeled and calibrated based on industry experience, but S&P CAR is based on company experience.

D. One of the advantages of VaR, relative to CTE, is that it can lead to consistent results when aggregating capital.

### Explanation

A. False. Economic capital is a key measure of risk from a company perspective. It is not only used for capital adequacy, but is also used for performance measurement and management, risk-based decision making, business strategic decision making, M&A etc.

B. Both sentences in the statement are false. The economic capital method is not an appropriate measure as it only considers one view from a company perspective. It does not consider multiple stakeholder view. Instead, a multi-stakeholder approach should be used since it produces capital indications across various key financial measures, time horizons, and risk tolerances.

Economic capital, as well as multi-stakeholder approach can be applied beyond the insurance industry to any industry where there are multiple stakeholders e.g Banking sector.

C. Partially correct. Both RBC and S&P CAR have real consequences under certain threshold. For RBC, this is a solvency requirement where regulatory intervention such as submission of action plans to a regulatory takeover of the management of the company can happen.

S&P CAR impacts the rating of the company. Having a lower level of capital under the threshold can lead to a rating downgrade, which has implications for the company such as the cost of attracting new capital, perception from policyholders' and agents' on the ability of the company to fulfill its obligations.

Both RBC and S&P CAR are based on industry experience rather than company experience. They are based on formula-based, fairly objective and consistently applied across the industry, making the resulting ratios more straightforward to calculate, decompose and compare. Most of the information to calculate these formulas are publicly available.

D. False. VaR does not lead to consistent results when aggregating capital because it not a coherent measure.

### Examiner Report

Candidates generally did well on statements A and D. For statements B and C, candidates generally only critiqued part of the statement. Candidates need to comment on the full statement to receive full credit.

For statement A, candidates who discussed the policyholder or shareholder perspective received full credit. Candidates had to discuss other uses of economic capital to receive full credit.

For statement B, candidates need to critique both sentences to receive full credit. Candidates generally did well critiquing the second sentence, but only received partial credit on the first sentence if they only mentioned that the statement is false without any reasoning related to multi-stakeholder considerations.

For statement C, full credit was received if the candidate critiqued all three parts of the statements. Partial credit was received if a candidate only mentioned both capital metrics have real consequences without substantiating those consequences. Some candidates had difficulty articulating that the RBC and S&P factors are based on industry information applied to company data. There was some confusion that the factors were based on company specific data.

For statement D, candidates generally received full credit. Some candidates gave alternative advantages instead, which received partial credit. Some candidates noted that VAR is not coherent and leads to inconsistent results when aggregating capital. Many candidates responded from the perspective of what CTE is rather than what VAR is not, which received partial credit.
