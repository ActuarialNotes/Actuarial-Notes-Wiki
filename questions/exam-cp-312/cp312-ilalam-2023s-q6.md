---
id: "cp312-ilalam-2023s-q6"
exam: "Exam CP-312"
originally_exam: "Exam ILALAM"
topic: "Model Risk"
learning_objective: "Model Governance"
difficulty: medium
type: multi-part
year: 2023
session: Spring
wiki_link:
  - Concepts/Model+Risk
  - Concepts/Model+Governance
points: 6
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:93589c6127c5171285f727e235b8d67e6fafec75af54de9645144833b0769bd5
  sources:
    - "SOA, CP 312 curated past exam questions, PDF pp. 39–40, sha256:5af15c0e1198fa330fe314bc5c669e54b30dce5aeed74e2e8e138beb7ff139dc — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-cp-312-questions.pdf"
    - "SOA, CP 312 curated past exam solutions, PDF pp. 65–67, sha256:dd6974f1322d3433c20d48deaae9d8aaa57ff926c2c6b727ee7aba707db9fa7c — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-cp-312-solutions.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-cp-312/cp312-ilalam-2023s-q6.md
---

Your company has contracted with MYB Solutions to provide actuarial modeling software. MYB is responsible for periodic updates to core calculation functionality. Your company is considered an end-user and has access to input, output, and reporting functions.

## Part a (4 points)

Critique each statement in the context of Model Risk Management and ASOP 56, Modeling.

A. Your management team suggests to fully rely on MYB for modeling expertise as they control the functionality and are responsible for updating the calculation engines.

B. To assess usefulness of the report you decide to survey a group of actuaries who use the report for their feedback.

C. To mitigate third party risk your company has applied a margin of conservatism to the mortality table

D. MYB failed to deliver your stress testing model on time. As a result, your risk department is repurposing a pricing model to conduct their regulatory reporting

### Explanation

A. This statement is incorrect. The company should review and understand the model to correctly use it and interpret the output. The modeling team should attempt to determine limitations of the model, which can be difficult due to vendors not wanting to disclose this information. Also, the extent to which the company relies on MYB should be disclosed.

B. This statement is incorrect. Obtaining feedback from the users of the report will likely result in asymmetric feedback and bias. Users are likely to recommend the report if the report is favorable to their work and vice versa. Individuals who don't use the report directly should also be surveyed.

C. This statement is incorrect. Adding conservatism to the mortality table will not address third-party risk. The company should instead review the model and mortality assumption to address third-party risk. Additionally, adding conservatism at the input parameter level is not advisable, as this contributes to opacity in the model.

D. This statement is likely incorrect. It is important for the intended purpose of the model to match the use of the model. Pricing models are not intended to be used for regulatory reporting, as they usually include market consistent assumptions while regulatory reporting models contain more conservatism.

### Examiner Report

This question tested candidates understanding of ASOP 56, model validation, and model documentation. In Part a candidates needed to critique, with justification, each statement to receive full credit, while in Part b just listing the types of documentation was sufficient for full credit. The majority of answers in part a were partially correct but needed more detail to receive full credit. In part b, most candidates received at least partial credit.

Candidates generally did well critiquing statements a and d of this question. For statement a, candidates generally did well highlighting the need for the company to review/understand the model—but did not mention the need to disclose reliance on MYB, resulting in partial credit. In part b, some candidates accurately identified the potential for bias and the need for additional individuals to be surveyed. A significant number of candidates did identify the problem with this approach and said the practice was appropriate, receiving no credit. Candidates struggled to earn full credit on part c, with few mentioning the inadvisability of adding conservatism at the input parameter level. Many candidates received partial credit for mentioning that mortality conservatism will not reduce third-party risk. In part d, most candidates highlighted the need to consider the intended use of the model and received full credit in doing so.

## Part b (2 points)

MYB provides a user guide for the software that has detailed instructions on how the model functions and descriptions of the features available to the end-users.

Identify additional documentation required from MYB and your company to ensure effective model risk control.

### Explanation

The user guide alone is not sufficient documentation to manage model risk. Comprehensive documentation includes model development documentation, model implementation documentation and on-going model governance documentation.

Examples of each include:

Model development documentation: User Guide, How model outputs will be used, company specific assumptions

Model implementation documentation: Development tests performed by MYB, Data Dictionary, Intended Use and Limitations

Model governance documentation: Model monitoring, model and assumption change management, implement changes, reviewing changes

### Examiner Report

Most candidates received at least partial credit on this section. Many did not name the three categories of documentation explicitly. Listing the types of documentation was sufficient for full credit, though some candidates also described the documentation. Full credit was given if detailed examples of the types of underlying documentation were described. Most candidates only highlighted one or two of the three areas, resulting in partial credit.
