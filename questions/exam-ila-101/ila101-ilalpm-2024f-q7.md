---
id: "ila101-ilalpm-2024f-q7"
exam: "Exam ILA-101"
originally_exam: "Exam ILALPM"
topic: "Underwriting"
learning_objective: "Product Management"
difficulty: hard
type: multi-part
year: 2024
session: Fall
wiki_link:
  - Concepts/Underwriting
  - Concepts/Experience+Study
points: 8
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:3ed6af6e64a6a05f3cc481fb8ce92952a9e937ce42e36d5f0924c179a19962c8
  sources:
    - "ILA101 Questions, Fall 2024 LPM Question 7, p.166-170, sha256:a4cbb482ac8977402fee93e814bf956be9ae1fff399f2c84907eceae761c9f1b — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-ila-101-questions.pdf"
    - "ILA101 Solutions, Fall 2024 LPM Question 7, p.299-301, sha256:c4d45189e71a1478fc7b9872e9aba111f3ddec65abd5d5389aacaf9081ea0081 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-ila-101-solutions.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-ila-101/ila101-ilalpm-2024f-q7.md
---

**Questions 6 and 7 pertain to the Case Study.**

**Information in the shaded region comes directly from the Case Study.**

**Each question should be answered independently.**

You are given the following information with respect to the new end-to-end accelerated underwriting process:

![Exhibit, as the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/ila101-ilalpm-2024f-q7-1.png)

You are given the following additional information:

- The Risk Assessment Score (RAS) algorithm uses a model to predict the expected mortality of the applicant based on the nonmedical application and, where available, input from various data providers as follows:

| Nonmedical Application Questions | RAS Predictive Model's Reliance on Data Providers |
|---|---|
| Tobacco in the last twenty-four months | Uses population-level open data to validate tobacco use responses and predicts smoker propensity. |
| Hospitalized in the last 45 days | None; model will automatically decline |
| Hospitalized between 2020-22 due to Covid-19 | Predicts comorbidities and associated mortality based on population-level open data from 7 major urban centers |
| Alcohol and drug use | Uses social media to verify |

## Part a (2 points)

(i) List three non-traditional data sources used in the life insurance underwriting process.

(ii) Describe considerations for use of these non-traditional data sources according to the NAIC Life Accelerated Underwriting in Life Insurance Educational Report.

### Explanation

(i) Three examples of non traditional sources include public records, marketing and social media, and wearable device data

(ii) Considerations for the use of non-traditional data sources include the following:

- Risk characteristics should lead to an expected outcome
- Rating factors may not have a disparate impact on demographic groups
- Consumers may not have access to how data may have impacted their application.
- Some data may not be required to be disclosed to consumer
- Privacy concerns with non-traditional data

### Examiner Report

The question attempted to test the candidate's knowledge of the strengths and weaknesses of an accelerated underwriting approach. A well prepared candidate was able to discuss not only the actuarial considerations but also regulatory and data integrity issues when using an non-traditional underwriting approach.

In this section most candidates performed well. They did a good job identifying non-traditional data sources but struggled to recall how the Educational Report should be applied. No credit was given for traditional data sources.

## Part b (4 points)

With respect to the new end-to-end accelerated underwriting process:

(i) Explain how risk classes are determined by the triage process vs. the historical traditional underwriting process.

(ii) Explain how regulatory considerations may impact the use of data inputs and predictive models/algorithms.

(iii) Critique the triage process of using only RAS scores to sort applicants into preferred risks or to be routed to the traditional underwriting process. Justify your response.

(iv) Critique the triage process of routing only applicants assessed as standard and below risk classes to the traditional underwriting process. Justify your response.

### Explanation

(i) There are two ways to predict mortality risk using RAS tool:

1) use it to predict the risk class or

2) use it to predict mortality and the associated risk class.

Using the RAS tool, the predicted risk class can be different than what a traditional underwriter would have determined.

(ii) Regulatory considerations may have an impact in the following ways:

1) Ensure data is transparent, accurate, reliable and without bias.

2) External data sources, algorithms and predictive models must be based on sound actuarial principles.

3) Ensure models or machine learning algorithm forecasts its intended outcome accurately.

4) Confirm that models and algorithms are not unfairly discriminatory.

5) Have a correction mechanism in place, if needed.

(iii) One possible shortcoming of the RAS system is that it does not use any external rules engines, which would complement a predictive model. The RAS system only addresses a few non-medical questions. The external rules engine would calculate a risk factor that would be used to determine a risk class.

(iv) There are times where algorithmic based underwriting has difficulties with the fast-track process, such as when an applicant has a poor RAS score. Other carriers may have a different algorithm that may accept qualified applicants that were rejected from TTPD systems. To minimize this problem, TTPD must have a means to direct these unique applicants to traditional underwriting.

### Examiner Report

Candidates had a more difficult time with this section. The main issue was that candidates did not provide additional insights beyond what was described in the case study. No credit was given for restating information from the case study.

## Part c (2 points)

Sales under the new program have been 20% less than expected. This is mainly due to fewer preferred risk class placements than expected. Early A/E studies reveal preferred classes overall are 110% of A/E mortality whereas the standard and substandard classes are exhibiting 99% A/E. A higher percentage of accidental deaths, anti-selective cancer claims and cardiovascular deaths has occurred than was experienced with the fully underwritten process.

Recommend changes to the accelerated underwriting process to improve preferred risk class placements and improve the mortality A/Es. Justify your answer.

### Explanation

The following changes could improve preferred risk class placements and/or improve mortality:

1. Include an external rules engine to add experienced-based rules for non-medical questions, which could include family history questions related to early mortality due to cancer, heart attack, stroke and diabetes.

2. Try to determine if applicant has any risky avocations (e.g. skydiving) by adding a question to the application or relying on other data sources. This will help decrease the risk of anti-selection.

### Examiner Report

Candidates performed well on this section and provided a wide variety of good quality recommendations which were awarded credit. Such an example is provided below but is not the only solution eligible for full credit.
