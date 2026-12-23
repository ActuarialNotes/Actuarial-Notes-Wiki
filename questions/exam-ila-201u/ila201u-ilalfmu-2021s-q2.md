---
id: "ila201u-ilalfmu-2021s-q2"
exam: "Exam ILA-201U"
originally_exam: "Exam ILALFMU"
topic: "Economic Capital"
learning_objective: "Capital Management"
difficulty: medium
type: multi-part
year: 2021
session: Spring
wiki_link:
  - Concepts/Economic+Capital
  - Concepts/Capital+Management
  - Concepts/Capital+Adequacy
points: 9
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:95c462b13e0f3332b5397c46e652634b1fffad65d5e70bd1773e07381052a0fc
  sources:
    - "SOA ILA 201U Curated Past Exam Questions, pp. 146-148, sha256:165de131024afcc426e38b4bb02ff3648f6fd1f34c48efd40dc627ffc35f4657 — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-ila-201u-questions.pdf"
    - "SOA ILA 201U Curated Past Exam Solutions, pp. 220-223, sha256:3f746970ef53565202457b9014c5f0866b92cc02da78922bafecc29f107de27c — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-ila-201u-solutions.pdf"
    - "SOA ILA 201U Syllabus, 2026-2027, learning objectives, sha256:daa04ce74955f3f9410aa18ae501d020420272b16de1fe550a788bf89c1d4e87 — https://www.soa.org/globalassets/assets/files/edu/2026/ila-201u/2026-2027-ila-201u-syllabus.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-ila-201u/ila201u-ilalfmu-2021s-q2.md
---

## Part a (7 points)

A life insurance company is currently developing an Economic Capital model for its life in-force block, which includes UL, term and whole life products, using the Liability Runoff Approach. The intended applications of the model are for establishing the risk management and risk appetite.

Critique each of the following proposed approaches. Recommend improvements where applicable.

A. The liability runoff approach is being performed using a stochastic simulation with 3,000 real world economic scenarios. The scenarios being used were originally developed in the context of Variable Annuity Pricing.

B. The current valuation assumptions consist of best estimate assumptions plus margins for adverse deviations. Risk driver categories are aligned with these margins, covering a variety of economic and non-economic assumption sub-categories.

C. Current inforce data is used to generate projected liability cash flows. Lapse assumptions vary by scenario for UL products. Mortality and expense assumptions for all products and lapse assumptions for non-UL products are on a best estimate basis and do not vary by scenario, with the exception of expense inflation, which is scenario-dependent.

D. Projected asset cash flows are generated for each scenario, such that the level of assets required at the beginning of a given scenario satisfies key obligations including paying policyholder cash flows, debt payments, and dividends.

E. The required assets at the valuation date are ranked to form a distribution. The plan is to use a CTE99 metric applied to the distribution, based upon the segregated fund pricing methodology which uses CTE.

F. The economic capital is defined by applying the CTE99 metric to the total assets required and deducting the current statutory liabilities.

G. It has been suggested that the development team use a correlation matrix approach to calculate the between-risk diversification benefits.

### Explanation

A. Economic Scenario – It is good to use 3,000 scenarios as the paper suggests to use 1000 or more scenarios. The scenario distribution is a realistic assessment of the future risks and returns. Since the scenarios were originally developed for pricing, they represent a "best view" and are appropriate to use.

B. Risk Driver – Company needs to select the risk drivers that represent the key risks. The process involves understanding of risk drivers and their relationship. It may be appropriate for practical reasons to use Valuation PfADs but they should be assessed whether it makes sense to look at things on a more aggregate or more granular level. Example, if mortality PfADs combine base or improvement, should the risk driver look at them separately?

C. Liability Cash flow – If the company is writing significant new business, it is necessary to include new business in the projection. It is good that the approach vary lapse assumptions by scenario for key products. This will help to better understand the tail risk. However, the current approach did not quantify capital for mortality and expense risks. One approach is to develop stress test on these assumptions to determine the associated amount.

In addition, the liability cash flows should consider including realistic management actions.

Company can also develop a fully integrated stochastic model incorporating non-economic assumptions (example mortality, policyholder behavior) to better understand interaction between risks.

D. Asset Cash flow – The cash flow should include investment returns earned on those assets (including investment strategy and re-investment considerations)

E. CTE Metric – CTE is effective for capturing tail risks, especially if there are extreme edge case scenarios. The shortcoming of using CTE metric over VAR is that it is more difficult to communicate the results to senior management, and it may be more difficult to work with from a practical perspective. Risk appetite statements and fundamental corporate philosophies should ultimately drive the decision of selecting a confidence level. It would be good to understand the chosen level of confidence relative to Valuation and Capital calculations.

CTE99 is likely too conservative as compared to Var99.5.

F. Valuation of liabilities – The most important measure is the total assets required. This would be higher than the liabilities. Hence, the split of required assets between liabilities and economic capital is not important from this perspective.

Economic Capital = Total assets required – current value of liabilities (mean of the distribution or best estimate liabilities)

G. Correlation matrix – Under the correlation matrix approach, standalone capital is calculated for individual risk factors and then aggregated by multiplying the capital results through a correlation matrix. The advantage of this approach is its ease of calculation. Another approach is to use scenario aggregation which involves the use of integrated scenarios containing multiple risk factors (example economic assumptions and lapse assumptions). This would implicitly account for correlation.

### Examiner Report

This question tested the candidates' understanding of the Economic Capital Liability Runoff approach.

Candidates generally did not do well on this part of the question, especially with respect to statements A, B, and D. Some candidates critiqued the approach without providing justification or just rephrased the question by rearranging some words. To receive full credit, candidates had to provide valid reasons to support the critique.

Common errors include the following:

Statement A (Economic Scenarios) – Candidates suggested using more scenarios or not appropriate because it is developed in the context of Variable Annuity Pricing.

Statement B (Risk Driver) –The question stated the current valuation assumption includes a Margin for Adverse Deviation. The question did not state economic capital assumptions are padded. Candidates mis-interpreted the question and answered to use best estimate assumptions for economic capital. This was not the focus of the question.

Statement D (Asset cash flow) –Candidates failed to identify the assumptions or types of cash flow missing in the approach.

## Part b (2 points)

Describe ways that Economic Capital can be applied in the following areas:

(i) Capital Adequacy

(ii) Performance Measurement

### Explanation

(i) Capital adequacy is the core use of Economic Capital to provide a measure of capital that captures the risk of the insurer's own portfolio. Effective use of Economic Capital requires the Economic Capital to be integrated into the capital management process. Acceptance of the Economic Capital by regulators and rating agencies is necessary for achieving its business benefits.

(ii) In order to use Economic Capital to measure performance, it needs to be incorporated in some related measure of return. One approach involves using Economic Capital as a denominator to calculate the return on risk-adjusted capital (RORAC). An alternative approach involves the inclusion of Economic Capital as the measure of required capital within a value-based measure, such as embedded value (EV).

### Examiner Report

Candidates generally did well on this part of the question.
