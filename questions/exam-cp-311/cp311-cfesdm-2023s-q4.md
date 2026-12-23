---
id: "cp311-cfesdm-2023s-q4"
exam: "Exam CP-311"
originally_exam: "Exam CFESDM"
topic: "Simulation Modeling"
learning_objective: "Decision Modeling and Optimization"
difficulty: hard
type: multi-part
year: 2023
session: Spring
wiki_link:
  - Concepts/Simulation+Modeling
  - Concepts/Decision+Analysis
points: 20
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:70f9d745b3da26b9b21b29d8f4dfc5e07dce5b6f3edecaff836f67274a71355e
  sources:
    - "SOA, CP 311 Curated Past Exam Questions, p. 34, sha256:fea92d911a4f1c5a91865eaf72c9c2a0215a3edbb4c17f7a27f5991e9c116402 — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-cp-311-questions.pdf"
    - "SOA, CP 311 Curated Past Exam Solutions, pp. 59-61 of the file, sha256:b1f5e105659cf4f39462b3320053a1dfb793f932d4b3a2edfbceffe45728308f — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-cp-311-solutions.pdf"
    - "SOA, CP 311 curated past exam workbook, tabs S23 Q4(b) and S23 - Q4(b) Solution, sha256:971627d931c22476a8f4262e3e7c1327f355c87ce5861b4bf84dcf955a975aa2 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-cp-311-excel.xlsx"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-cp-311/cp311-cfesdm-2023s-q4.md
---

2023 Spring Case Study:

[The SOA's case study for this sitting](https://www.soa.org/globalassets/assets/files/edu/2023/spring/exams/spring-2023-exam-cfesdm-case-study.pdf)

Information on Frenz can be found in Section 4 of the Case Study.

Frenz is evaluating the opportunity to enter into an exclusive production agreement with the government of Vietombia in order to optimize the company's supply chain. Robert Kaplan, CFO of Frenz, directs you to the risk assessment provided in Section 4 Exhibit 2b of the case study to understand the risk of losses with and without this agreement.

The SOA's workbook for this question is [here](https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-cp-311-excel.xlsx), tab *S23 Q4(b)*.

## Part a (2 points)

Critique the model in Section 4 Exhibit 2b. Justify your answer.

### Explanation

Among a few positive aspects, the current model is very simple. This makes the model easy to communicate among stakeholders and understand the outcomes. It compares the percentile risk measures between the two scenarios with or without the Vietombia agreement.

However, the current model may be overly simplified. It does not address an expected return on investment, and it fails to provide valuable information such as:

- Expected profit/loss or return on investment
- Loss distributions, variables, or potential outcomes in adverse scenarios events
- Informative tail risk statistics such as VaR or CTE
- Information on upside scenarios
- Consideration of foreign currency risk, especially given Vietombia's political and economic instability
- Details of any non-linearity in the model or the convolution of multiple random variables

The model also fails to incorporate intangible factors such as synergy issues or productivity measures that might be impacted by weather events. Evidently, it does not provide enough information to stakeholders to allow risk-adjusted decision making.

### Examiner Report

Many parts of the question allowed for alternate answers and candidates were not penalized if appropriate justification was provided. Most candidates did well on the excel portion of the question and received most of the allocated points even if there were formula errors but the set up was mostly correct.

Most candidates were able to provide some criticism, however, they only received full marks if their points were justified. The critique needed to be of the model shown in Section 4 Exhibit 2b, and not a critique of the potential agreement itself to receive points.

## Part b (12 points)

You construct a model to simulate Frenz's annual revenue and expenses. In the accompanying Excel spreadsheet, you are given the model parameters and a pre-populated set of 10,000 uniform independent random variables.

Assume:

- Each variable in the model is independent.
- Frenz can order beans instantly based on demand, without holding excess stock of coffee beans.
- Sales are limited to total amount of beans actually supplied.

(i) Calculate the profit (loss) for each of the 10,000 simulations, with and without the Vietombia agreement in place. Show your work.

(ii) Calculate each of the relevant statistics identified in rows 29-40 of the Excel spreadsheet, with and without the Vietombia agreement in place. Show your work.

### Explanation

The SOA's model solution is in [its workbook](https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-cp-311-excel.xlsx), tab *S23 - Q4(b) Solution*.

### Examiner Report

There were common formula errors, but candidates received at least partial marks if the formulas were close to the correct ones. Many candidates were able to set up the formulas correctly to generate scenarios of profit and loss. A majority of candidates were able to formulate the risk measures in part (ii) and they received partial marks even if they failed to generate the correct set of scenarios in the first part.

## Part c (4 points)

(i) Evaluate the Vietombia agreement based solely on the model output and statistics calculated.

(ii) Recommend whether or not Frenz should enter into the Vietombia agreement. Justify your answer.

### Explanation

The Vietombia deal has higher expected value as evidenced by the higher mean and median for similar and slightly lower standard deviation. Additionally, the deal has favorable 1-in-5 year VaR. However, the deal has much more severe VaR at 1-in-10 and beyond, as well as worse CTE from 1-in-5 and beyond, with the key caveat being CTE99 for the no deal case is worse. Additionally, the deal has higher probability of loss given the possibility of supply disruption preventing Frenz from recouping startup costs. Overall, the decision to proceed comes down to the company's risk appetite, and whether the risk of severe tail losses is worth the expected earnings expansion.

### Examiner Report

Many candidates received most of the points if they correctly interpreted the outcome of the model and justified their answers based on their findings in part

(b) even if they did not have the correct values in part (b).

## Part d (2 points)

(i) Identify two limitations of the current model design.

(ii) Recommend how the model can be enhanced to address the limitations identified in part (i). Justify your answer.

### Explanation

- There may be supply chain issues which are not addressed by the model.
  - To address this the model can consider inventory and logistical factors in addition to demand. Another dimension to consider would be the external factors impacting the supply chain. These factors would have significant impact on the quality and quantity of sold product.
- Correlations between risk factors are ignored.
  - The model assumes that each variable is independent. However, there may be some dependencies between risk factors. For instance, political issues in Vietombia may impact the demand or the price of coffee. It could affect the company image and skew the profit and loss in a systemic way. This can be addressed by incorporating interdependencies into the model such as co-variates.

### Examiner Report

Almost all candidates were able to identify at least two limitations. Most candidates were successful in providing recommendations to address these limitations with justification.
