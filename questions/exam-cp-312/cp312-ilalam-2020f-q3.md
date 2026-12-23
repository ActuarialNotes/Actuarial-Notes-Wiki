---
id: "cp312-ilalam-2020f-q3"
exam: "Exam CP-312"
originally_exam: "Exam ILALAM"
topic: "Economic Scenario Generator"
learning_objective: "Other types of Models for Financial Business"
difficulty: medium
type: multi-part
year: 2020
session: Fall
wiki_link:
  - Concepts/Economic+Scenario+Generator
  - Concepts/Nested+Stochastic+Model
  - Concepts/Model+Efficiency
points: 7
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:6ab763409b8bebdc5ffedbd9c03e7a351a3b5d415687e3b7a1a3a79e9e406fe2
  sources:
    - "SOA, CP 312 curated past exam questions, PDF pp. 6–8, sha256:5af15c0e1198fa330fe314bc5c669e54b30dce5aeed74e2e8e138beb7ff139dc — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-cp-312-questions.pdf"
    - "SOA, CP 312 curated past exam solutions, PDF pp. 8–10, sha256:dd6974f1322d3433c20d48deaae9d8aaa57ff926c2c6b727ee7aba707db9fa7c — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-cp-312-solutions.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-cp-312/cp312-ilalam-2020f-q3.md
---

*Part (b) and statement D of part (a) are no longer on this exam and left out.*

## Part a (4 points)

Critique the following statements about stochastic modeling:

A. A stochastic model with a Normal distribution is a good option if it is difficult to determine the actual underlying distribution of the process being modeled.

B. Stress testing is always a good alternative to stochastic modeling.

C. When using an Economic Scenario Generator, real-world scenarios will produce a more realistic expected present value of cash flows than risk-neutral scenarios. This is because the real-world scenarios use a discount rate that reflects the risk associated with the cash flows.

E. Risk-neutral scenarios are calibrated using observed market prices and therefore the calibration requires very little judgment.

F. The difference between the risk-neutral and real-world scenario paths is smaller when valuing long-term insurance contracts than when valuing short-term contracts.

### Explanation

A. Using a Normal Distribution should not be the default for uncertain distributions. The Normal distribution does a poor job addressing distributions with fatter tails and other distribution alternatives may need to be considered.

B. Stress testing is not always a good alternative to stochastic modeling. It is a good alternative if a model is sensitive to a particular assumption but stress testing does not address tail concerns adequately.

C. Expected PV of cash flows is identical under real world or risk neutral valuations. Real world scenarios adjust the discount rate for risk while risk neutral scenarios adjust the cash flows.

E. While this is not completely correct, it was important to note that significant judgment is required to determine the choice of the underlying stochastic process, volatility assumptions and the appropriate risk free rate.

F. This is an incorrect statement since the difference is larger as time progresses. Real world interest rates have a term premium, which is a form of a risk premium, which increases by the length of time from the valuation date.

### Examiner Report

The purpose of the question was to test the Candidates knowledge of modeling concepts, random number generators and the application of risk neutral vs real world cash flow scenarios. Candidates performed fairly consistently across all subject areas and sub-questions.

The candidates that offered well defended and focused opinions regarding the statements did the best on this question.

## Part c (3 points)

BNT's business includes Universal Life, Whole Life, and Variable Annuities with Guarantee Minimum Withdrawal Benefit Riders. It does not currently have a hedging program but is considering implementing one.

The Chief Actuary recommends that BNT use Monte Carlo modeling instead of Nested Stochastic modeling because it is more straightforward, and simulations would take less time.

Assess the Chief Actuary's recommendation. Justify your answer.

### Explanation

- For full credit, the candidate must defend either a recommendation for Monte Carlo or Nested Stochastic simulations based on the business case presented.
- Drawback of Monte Carlo simulation is the time required for convergence.
- Recommendation needs to address VA with guarantees issues: if BNT implements hedging, then Nested Stochastic would be best. Nested Stochastic uses an outer path (economic conditions) and inner path (fair market liabilities at select periods). Various shocks to the inner path can be used to determine the "Greeks", which help to improve hedge effectiveness.
- Procedures exist that can be used to make Nested Stochastics perform more efficiently, such as distributed processing. Other techniques BNT could use to increase efficiency without losing much accuracy include reducing the number of model points, or reducing the number of outer paths, inner paths, or nodes. For example, they could only use the "worst case" inner paths.
