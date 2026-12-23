---
id: "cp312-ilalam-2022f-q2"
exam: "Exam CP-312"
originally_exam: "Exam ILALAM"
topic: "Model Governance"
learning_objective: "Model Governance"
difficulty: medium
type: multi-part
year: 2022
session: Fall
wiki_link:
  - Concepts/Model+Governance
  - Concepts/Economic+Scenario+Generator
points: 3
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:d12a05b39f400d6a8406edfffb3352ae0481028c01be5c684c2dcf3b0c186622
  sources:
    - "SOA, CP 312 curated past exam questions, PDF pp. 30–32, sha256:5af15c0e1198fa330fe314bc5c669e54b30dce5aeed74e2e8e138beb7ff139dc — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-cp-312-questions.pdf"
    - "SOA, CP 312 curated past exam solutions, PDF pp. 48–51, sha256:dd6974f1322d3433c20d48deaae9d8aaa57ff926c2c6b727ee7aba707db9fa7c — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-cp-312-solutions.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-cp-312/cp312-ilalam-2022f-q2.md
---

*Part (b) is no longer on this exam and left out.*

## Part a (2 points)

You oversee new product modeling at ABC Life Insurance Company. ABC is looking to develop a cost effective and controlled environment for modeling.

Critique the following two statements:

A. To save time and effort a new product will be developed using a decentralized approach where a copy of an existing model will be created for the new product and maintained separately.

B. To avoid replicating errors in the existing model, new products will always need to be developed from first principles.

### Explanation

Do not recommend this approach

Not cost effective: when starting from copying, there are multiple groups effectively maintaining the same functionality and solving similar problems Not controlled: with multiple models requiring maintenances, it becomes difficult to keep all under control

B. Do not recommend this approach

Not cost effective: starting from scratch is usually risky and very expensive. There is a bias to underestimate time and effort needed.

Not controlled: no matter the good intentions of starting with a clean slate, there is a good chance that reality will set in and the new model will start having all the same blemishes as all the other models in the organization

### Examiner Report

To receive full credit, Candidates need to provide their critique with justification from cost effective and controlled environment point of views. A lot of candidates mentioned the divide and conquer fallacy. Without clearly explanation of the divided and conquer fallacy from the cost effective and controlled environment perspective, only partial credit will be granted. Many candidates recommended alternative approaches to the statements as a better solution rather than noting the issues and challenges with the proposed approach in the statements

## Part c (1 point)

Your manager has suggested to use the interest rate model developed by the American Academy of Actuaries (the Academy model) for the pricing of new products.

Assess if this is reasonable. Justify your response.

### Explanation

It will not be reasonable:

- The academy model is stochastic and can be difficult to use for pricing purpose
- The academy model is designed to replicate the general behavior of interest rates, but not periodically calibrated to reflect the latest market condition
- The academy model is intended to be used to measure the volatility of insurer financial results in the outlier scenarios—the ones at the tails of the distribution.
- However, in pricing, the greatest probability weight is placed on the bulk of scenarios in the middle of the distribution

### Examiner Report

This question is not very well done. Many candidates provided very generic responses to the use of an interest rate model for pricing which was not answering the question. Most candidates did not understand any specifics about the American Academy of Actuaries interest model which was required to answer the question for full credit
