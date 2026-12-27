---
id: "cp312-ilalam-2023s-q1"
exam: "Exam CP-312"
originally_exam: "Exam ILALAM"
topic: "Economic Scenario Generator"
learning_objective: "Other types of Models for Financial Business"
difficulty: medium
type: multi-part
year: 2023
session: Spring
wiki_link:
  - Concepts/Economic+Scenario+Generator
  - Concepts/Model+Governance
points: 5
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:24a28434acc548d0ee49a57ef5763c4abf2e06f44567f5fc43ce98d261f14977
  sources:
    - "SOA, CP 312 curated past exam questions, PDF pp. 35–36, sha256:5af15c0e1198fa330fe314bc5c669e54b30dce5aeed74e2e8e138beb7ff139dc — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-cp-312-questions.pdf"
    - "SOA, CP 312 curated past exam solutions, PDF pp. 56–60, sha256:dd6974f1322d3433c20d48deaae9d8aaa57ff926c2c6b727ee7aba707db9fa7c — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-cp-312-solutions.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-cp-312/cp312-ilalam-2023s-q1.md
---

You have been asked to assess the impact of various economic scenarios on your company's assets or liabilities.

*Part (a) is no longer on this exam and left out.*

## Part b (3 points)

You have been asked to review your company's Economic Scenario Generator (ESG) regarding its suitability to simulate future interest rate paths including inflation.

Critique the following statements:

A. The applications of the ESG are primarily focused on the interaction of interest rate changes and policyholder behavior so its use is limited to liability valuation. It is not suitable for stress testing.

B. To model the relationship between inflation and interest rates your company uses parameters based on historical inflation data from the last 30 years.

C. For calibrating the parameters within an ESG, making use of a cascade structure where interest rates are at the top of the cascade with inflation below would imply that interest rate changes cause inflation.

### Explanation

Statement A

While it's true that applications of ESGs for life insurance liabilities are primarily focused on the interaction of interest rate changes and policyholder behavior regarding lapses and other optionality, this does NOT mean that ESGs are only suitable for valuation. Other uses include effective duration analysis, stress testing, economic capital (EC) and strategic asset allocation (SAA). Statement B

This is incorrect due to Insufficient data - A model of future inflation rates should not be parameterized based solely on the levels of inflation experienced in the last few decades. A longer time horizon including the deflation periods and high inflation periods of the past should be used, as well as consideration of developments in other countries that have faced similar economic conditions, needs to be reflected in any inflation model.

Statement C

Not true. The sequence of the cascade is not intended to reflect any cause-and-effect relationship but rather is designed to ease the calibration process while allowing variables to be appropriately correlated.

In the cascade structure a variable lower in the cascade is only affected by variables above it and its prior values. For example, making use of a cascade structure where interest rates are at the top of the cascade with inflation below would not imply that interest rate changes cause inflation. It would, however, allow the simulation of interest rates and inflation to have an appropriate relationship, so that when interest rates are high, inflation will tend to be high, and vice versa.

### Examiner Report

Commentary listed underneath question component.

Candidates were asked to comment on various aspects of an ESG and respond to statements about the structure and purpose of an ESG. Candidates who got full credit correctly challenged the validity of statements and explained why the statements were inaccurate or only partially true. Most candidates could identify that Statement A was not completely true, but few were able to acknowledge the uses of the ESG for life insurance liabilities correctly. For scenario B, some candidates confused the question as being about real-world vs risk neutral ESGs versus discussing the broader issues arising from the time period selected to calibrate parameters. Scenario C was poorly answered – most candidates were unable to recognize that the cascade structure for calibration was not meant to imply a direct causal relationship of variables.

## Part c (2 points)

Identify four relevant recommended practices from ASOP 56, Modeling, that should be considered when relying on external experts to develop your company's ESG.

### Explanation

In determining the appropriate level of reliance, the actuary may consider the following:

a. whether the individual or individuals upon whom the actuary is relying on are experts in the applicable field;

b. The extent to which the model has been reviewed or validated by experts in the applicable field, including known material differences of opinion among experts concerning aspects of the model that could be material to the actuary's use of the model.

c. whether there are industry or regulatory standards that apply to the model or to the testing or validation of the model, and whether the model has been certified as having met such standards; and

d. whether the science underlying the expertise is likely to produce useful models for the intended purpose.

When relying on experts, the actuary should disclose the extent of such reliance.

### Examiner Report

Candidates were asked to recall the recommended practices when relying on external experts as per ASOP 56. Candidates scored poorly on this question with few being able to comprehensively recall the material. Better candidates could identify the need to document reliance and to establish expertise and relevance
