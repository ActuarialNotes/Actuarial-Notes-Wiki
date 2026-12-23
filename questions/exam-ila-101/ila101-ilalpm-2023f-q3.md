---
id: "ila101-ilalpm-2023f-q3"
exam: "Exam ILA-101"
originally_exam: "Exam ILALPM"
topic: "Underwriting"
learning_objective: "Product Management"
difficulty: medium
type: multi-part
year: 2023
session: Fall
wiki_link:
  - Concepts/Underwriting
points: 8
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:e6ee109015fc0aa893471b915eb4cc9467aeca400e65640e62a54bb8c13a7962
  sources:
    - "ILA101 Questions, Fall 2023 LPM Question 3, p.121-124, sha256:a4cbb482ac8977402fee93e814bf956be9ae1fff399f2c84907eceae761c9f1b — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-ila-101-questions.pdf"
    - "ILA101 Solutions, Fall 2023 LPM Question 3, p.226-230, sha256:c4d45189e71a1478fc7b9872e9aba111f3ddec65abd5d5389aacaf9081ea0081 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-ila-101-solutions.pdf"
  open_findings: 1
  open_critical: 0
  log: .verify/questions/exam-ila-101/ila101-ilalpm-2023f-q3.md
---

## Part a (1 point)

Describe considerations for use of data that is subject to FCRA (Fair Credit Reporting Act).

### Explanation

FCRA data is readily available and is updated regularly. Not all FCRA data is relevant to LI U/W. In other words, significantly more data may be collected than is needed to determine risk. If there is a dispute about FCRA data accuracy, the consumer has to obtain additional information and dispute findings.

FCRA data is extensive and accessing such data may result in access to non-usable credit attributes. As additional rating factors are introduced via insurance scores or with specific data elements, unfair discrimination, including disparate impact, may be introduced or amplified.

It is already used by Life and P&C lines of business. There is existing regulation and oversight by the FTC and CFPB.

### Examiner Report

The question tested the candidate's knowledge of accelerated underwriting concepts. Candidates generally did well in part b and poorly on parts a and c.

Candidates did poorly on this question. Maximum credit was received by demonstrating knowledge of FCRA data.

## Part b (5 points)

DEF Life sells whole life. You are given the following information with respect to the end-to-end accelerated underwriting process for purchasing DEF Life's whole life insurance product.

![Exhibit, as the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/ila101-ilalpm-2023f-q3-1.png)

- Data providers offer information for prescription history, motor vehicle records, electronic medical records, public data for background check and criminal history, income and employment history, and credit score on applicants.
- The nonmedical application includes a question on tobacco use status.
- The nonmedical application includes questions regarding family history and risky avocations. The responses to these questions feed into the external rules engine.
- The traditional underwriting process uses underwriters to assess final risk classification.
- The traditional underwriting process uses paramedical examination and collecting fluids including blood, urine, and saliva tests.
- If the RAS equals or exceeds 300, then the case automatically is declined for coverage.

You are given the following information with respect to four applicants for the whole life insurance product:

| Applicant | Risk Assessment Scores (RAS) | Days To Underwrite | Adverse Underwriting Decision Disclosure For Applicant |
|---|---|---|---|
| A | 75 | 1 | - |
| B | 110 | 55 | Hypertension |
| C | 50 | 1 | Participate in risky avocations |
| D | 305 | 1 | RAS Algorithm |

For all applicants:

- answered no tobacco use on application
- no criminal history and clean driving record for the last 5 years.

The risk classes include:

- best nonsmoker (NS)
- second best NS
- standard NS
- standard smoker

The best nonsmoker risk class was assigned to applicant A.

You are reviewing the company's underwriting results.

For each of the applicants B, C and D:

(i) (2 points) Determine the applicant's risk class. Justify your answers.

(ii) (2 points) Critique the appropriateness of the underwriting decision disclosures.

(iii) (1 point) Describe how predictive analytics can improve the mortality assumptions for this block of whole life business using end-to-end accelerated underwriting process.

### Explanation

(i)

Applicant B: RAS score is 110 >= 100. According to the triage process, this applicant moved to full underwriting where a paramed exam was conducted and high blood pressure was determined. They should be assigned to standard NS.

Applicant C: RAS score is 50 &lt; 100 which is even better than applicant A who was assigned best NS. However, external rules engine for family history and avocations came back with an adverse decision based on participating in risky avocations. They should be assigned to second best NS.

Applicant D: RAS score is 300 > 100. Due to the triage process, this applicant should be declined. No risk class is assigned.

(ii) Applicant B: Traditional data source was used to determine the risk class and the disclosure reason of hypertension was appropriate.

Applicant C: External rules engine was used to determine the risk class of second best NS which overruled the RAS-based risk class. The disclosure reason of participating in high risk avocations was appropriate.

Applicant D: Applicant is not given information as to why the case was declined and what in the underwriting would have caused the decline. Since data provider elements from MIB, Rx, MVR, EMRs, and public and financial info and credit score was used, the applicant has the right to be told the information use to deny insurance and review the accuracy of the information. The disclosure was inappropriate.

(iii) Predictive analytics allows DEF to leverage the increased availability of individual policy data collected from accelerated underwriting to develop a more robust mortality study. It can provide better insight into the interactions of various factors and allows for better use of available data to refine the mortality assumption. It also allows DEF to introduce new factors based on the collected data and evaluate their impacts without having to rely on traditional A/E results.

### Examiner Report

Most candidates did well on part (i) and (ii) but struggled with part (iii). This question required candidates to answer parts (i) and (ii) for each applicant. For part (i), most candidates were able to determine the correct risk class providing correct reasoning. For part (ii), most candidates assess were able to assess whether the disclosures were appropriate or inappropriate. For part (iii), most candidates failed to address how predictive analytics can improve the mortality assumption.

## Part c (2 points)

Recommend additional analyses and data elements from external providers that can be used to reduce mortality anti-selection in DEF Life's accelerated underwriting program.

### Explanation

Additional Analyses:

- Develop a smoker propensity prediction model to identify smokers. Population-level open data such as county/state tobacco taxes and regulations can be useful for smoker propensity prediction.
- Digital imaging via facial image analysis can be used to access the individual's age group, BMI, and smoking status.
- Verify identity, hobbies, smoker status, and use of alcohol or drugs through social data public ally available such as Facebook.

Additional data:

- Health and wellness information from vital statistics, heart rate, and physical activity data collected from wearables can be used.
- Food preferences and psychological and emotional health data from wellness websites and programs can be used.

### Examiner Report

Candidates did poorly on this question. Candidates needed to both provide additional analysis or data elements from specific external data sources and explain how they can be used to reduce mortality anti-selection. Any reasonable analysis/data and external data source received credit (examples below).
