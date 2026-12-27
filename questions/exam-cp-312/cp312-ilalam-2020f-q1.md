---
id: "cp312-ilalam-2020f-q1"
exam: "Exam CP-312"
originally_exam: "Exam ILALAM"
topic: "Model Risk"
learning_objective: "Model Governance"
difficulty: medium
type: multi-part
year: 2020
session: Fall
wiki_link:
  - Concepts/Model+Risk
  - Concepts/Model+Governance
  - Concepts/Model+Validation
points: 7
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:78ad2d19e9602715de7cd4b5d4d73767b0d663b67af38998272d01c94a7e17c1
  sources:
    - "SOA, CP 312 curated past exam questions, PDF pp. 4–5, sha256:5af15c0e1198fa330fe314bc5c669e54b30dce5aeed74e2e8e138beb7ff139dc — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-cp-312-questions.pdf"
    - "SOA, CP 312 curated past exam solutions, PDF pp. 4–7, sha256:dd6974f1322d3433c20d48deaae9d8aaa57ff926c2c6b727ee7aba707db9fa7c — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-cp-312-solutions.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-cp-312/cp312-ilalam-2020f-q1.md
---

ABC insurance has licensed actuarial modeling software from a third-party vendor, XYZ Solutions. The software will be stored and used on ABC's infrastructure but the source code is developed and updated periodically by XYZ.

To protect proprietary technology ABC's access will be limited to end-user functionality but the underlying calculation engine and methodology will not be available for review or modification by ABC.

## Part a (5 points)

Critique each statement below in the context of Model Risk Management.

A. There are five elements of model risk defined in "Model Validation for Insurance Enterprise Risk and Capital Models". With respect to the management of this actuarial software, ABC should be concerned with all five risks.

B. To assess and manage model reporting risk, ABC plans to survey business users as to whether they consider the reports to be useful and meaningful for decision support. To avoid asymmetric user feedback, only users that are significantly affected by the model's output are included in the survey.

C. Allowing only in-house data and assumptions is the most effective way to manage vendor risks.

D. An internal review group within XYZ performed a validation of the calculation engine prior to releasing the software to ABC. No further validation of the software is required by ABC.

E. ABC's actuarial model validation framework is deemed satisfactory because ABC periodically reviews the quality and conceptual soundness of the model design and construction, and the methodologies used.

### Explanation

A. This statement is incorrect

Only 3 of the 5 elements are applicable to ABC: Input risk, Output risk, and Reporting risk.

ABC will not have to manage conceptual risk and implementation risk since this is maintained and developed by XYZ.

B. This statement is incorrect

These users might also be motivated to provide asymmetrical feedbacks. These users often mix the report's usefulness with the effect the report's numbers have on the user's business. If the model results are favorable, then these users are inclined to give a more positive review than if the model outputs are putting the manager's unit under pressure

C. This statement is incorrect

This statement assumes non-in-house input data cannot be properly reviewed for reasonableness and relevance.

If the company can develop a framework to properly investigate whether vendor provided input data or assumptions is relevant for the company's situation, the restriction of only using in-house data/assumptions is not the best approach.

D. This statement is incorrect

Independence is not an end in itself but rather helps ensure that incentives are aligned with the goals of model validation.

ABC is required to judge the actions and outcomes to ensure objectivity and prevent any bias in XYZ's process of selecting staffs for the model validation work.

E. This statement is incorrect

Validation does not only include assessment of the conceptual soundness of the model and ongoing monitoring for process verification and benchmarking, but also includes assessing if the model is performing as intended.

This means comparing model outputs to corresponding actual outcomes, such as back-testing.

ABC also needs to evaluate the extent and clarity of the model validation documentations provided, the issues identified and the actions taken by XYZ to address any modeling issues.

### Examiner Report

Commentary listed underneath question component.

To get full credit, candidate must give a critique instead of only stating true or false with critique covering the key points. Most candidates did well on this section by providing correct judgement and reasonable justification.

## Part b (2 points)

ABC has received a user guide for the actuarial software from XYZ. The user guide has detailed instructions on how to operate the software and descriptions of the features available to the end-users. ABC plans to supplement this guide with additional documentation to help mitigate model risk and reduce model-related costs.

Identify the types of model documentation ABC should develop. Justify your answer.

### Explanation

- The user guide alone is not sufficient documentation to manage model risk. Comprehensive documentation includes model development documentation, model implementation documentation and on-going model governance documentation.
- The user guide provided by XYZ is considered model implementation documentation and is only 1 category of model documentation.
- ABC should also enhance the model implementation documentation to include information such as ABC-specific inputs and assumptions, description of ABC's process for the model, and how the model outputs will be used.
- While XYZ may not be able to provide specific detail around the proprietary information on the model development, they should still provide model development documentation.
- This documentation should include developmental tests performed on the model by XYZ, intended use and limitations of the model, and developmental data that can be shared with ABC, such as a data dictionary.
- ABC will also have to create on-going model governance documentation. This documentation will include plans for on-going model performance monitoring and outline the process for implementing and reviewing model changes.

### Examiner Report

To receive full credit, candidate must justify their response and give a reasonable explanation of what additional document is needed.

Most candidates did not perform well on this part. Most candidates did not cover the three types of documentation or only knew the partial contents of model documentation.
