---
id: "cp312-ilalam-2021f-q1"
exam: "Exam CP-312"
originally_exam: "Exam ILALAM"
topic: "Model Validation"
learning_objective: "Cash Flow Models for Long-Term Insurance Business"
difficulty: medium
type: multi-part
year: 2021
session: Fall
wiki_link:
  - Concepts/Model+Validation
  - Concepts/Stress+Testing
points: 4
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:2de0d37fd04d8db78f2cd19794ee53e356f689e1aed983d6922a72deeaf49d05
  sources:
    - "SOA, CP 312 curated past exam questions, PDF pp. 12–14, sha256:5af15c0e1198fa330fe314bc5c669e54b30dce5aeed74e2e8e138beb7ff139dc — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-cp-312-questions.pdf"
    - "SOA, CP 312 curated past exam solutions, PDF pp. 16–21, sha256:dd6974f1322d3433c20d48deaae9d8aaa57ff926c2c6b727ee7aba707db9fa7c — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-cp-312-solutions.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-cp-312/cp312-ilalam-2021f-q1.md
---

ABC Life, which sells both life and annuity products, has recently begun developing a stochastic model to address regulatory requirements and their risk analysis needs. ABC has documented the following observations and decisions during development.

*Part (b) is no longer on this exam and left out.*

## Part a (4 points)

Critique the following statements:

A. While the stochastic model will be useful for calculating the average outcome, there is no reliable method for analyzing tail risks given the low probability of them occurring.

B. We will be able to gain a better understanding of our existing single scenario stress test results by comparing with the stochastic distribution of results.

C. We assume a normal distribution for the variables projected by the stochastic model, as the normal distribution is relatively easy to use and therefore less risky than assuming a more complex distribution.

D. 10,000 scenarios should be produced each time the model is run, because having more scenarios always provides additional information about the shape of the distribution.

E. The model's input parameters are calibrated using the past 2 years of historical experience, about 100 data points in total.

F. During model validation, it is normal to see the stochastic mean being more than double the deterministic best estimate.

### Explanation

A. This statement is incorrect. While the stochastic set may be used to help determine the average, one key advantage of stochastic results is enabling tail analysis. Risk metrics such as VaR and CTE can be used to effectively analyze behavior in the tails of the distribution.

B. This is an accurate statement. Deterministic or stress test scenario results can be compared to the stochastic distribution of results to understand where they fall in the broader range of possible outcomes and help determine where they fall between specified percentiles.

C. This statement is incorrect. It is common to assume a simpler or more standard distribution like the normal distribution would closely fit many variables projected, but this often isn't the case. Distributions should be chosen based on what best describes available information, if possible. An inappropriate distribution can generate meaningless results and miss skewed outcomes, resulting in misleading tails.

D. This statement is incorrect. To avoid excessive run requirements, the number of scenarios necessary to reach the point at which additional iterations provide no additional information about the shape of the distribution should be determined. This can be done by testing increasing amounts of scenarios until the full distribution is realized.

E. There is insufficient credibility for the historical data points used. The model cannot be fully calibrated, and the actuary should carefully consider if the use of this model is appropriate.

F. This is a red flag and can possibly mean the model is mis-calibrated.

### Examiner Report

This question tests the candidates understanding of the advantages and risks of stochastic modeling, along with efficient methodologies for performing stochastic modeling. It also tests the candidate's ability to build and use a general Linear Congruential Generator.

Most candidates performed well on this part.

Stronger candidates were able to provide thorough critique to demonstrate their understanding on the topics. No credit was given for simply stating True or False.
