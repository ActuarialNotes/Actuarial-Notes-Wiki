---
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:d912c81cd88a20bda3685b6cdb3bcf9b4efd150ceaffbfbabd80b6ef7b0d893c
  sources:
    - "CMS/NCHS, ICD-10-CM Official Guidelines for Coding and Reporting FY 2027, p.1; Section I.A-B pp.7-15 — https://www.cms.gov/files/document/fy-2027-icd-10-cm-coding-guidelines.pdf (sha256 1f0065b609b678e98f85bf047b3b012c6a88ba3222e42be2f2435889e05738ab)"
    - "CMS, 2027 ICD-10-CM Code Descriptions in Tabular Order (icd10cm_codes_2027.txt), icd10cm_codes_2027.txt, 74,879 lines; S72001A, S72001D, S72002A — https://www.cms.gov/files/zip/2027-code-descriptions-tabular-order.zip (sha256 91c6c9d1117764ce72375a0f3a5493b1725dafbc1ab283b55799076c9e194965)"
    - "CMS, Errata, ICD-10 MS-DRGs Version 44 Effective October 1, 2026 (with ICD-10-PCS FY 2027 update summary), p.2 — https://www.cms.gov/files/document/2027-errata-icd-10-ms-drgs-version-44.pdf (sha256 411bc5c892c8750da929514da3bfeef048a47fa2c0fcbcd1db97c5276a2f3456)"
    - "CMS/NCHS, ICD-10-PCS Official Guidelines for Coding and Reporting 2027, p.1; A1-A4 — https://www.cms.gov/files/document/2027-official-icd-10-pcs-coding-guidelines.pdf (sha256 5bed1b9979d2de881dbc1f960c335394369c3eed055c758454886e7b7c3a7038)"
    - "CMS, ICD-10 Codes, page — https://www.cms.gov/medicare/coding-billing/icd-10-codes (sha256 2508a3bc13426ec466c8e2a11a3a94030167a9ed8a21ab0a4a94e4395b5fb535)"
    - "SOA (Duncan, Owen, Dove), Paper 8: Testing Actuarial Methods for Evaluating Disease Management Savings Outcomes (2006), appendix, asthma algorithm — https://www.soa.org/globalassets/assets/files/research/projects/paper_8_testingactuarial-methods.pdf (sha256 de33af8c548d570d91ce30895b230ae0a85afbc273f7306fcb062b616376d3ff)"
    - "SOA (Duncan), Paper 6: An Actuarial Method for Evaluating Disease Management Outcomes (2005), pp.14-16 — https://www.soa.org/globalassets/assets/files/research/projects/paper6-actuarial-methodology-for-evaluating-dm.pdf (sha256 943308be7017615515b160824e6e24f644465dce855b4a88b9572d3ceb99e03a)"
    - "CIHI, Codes, classifications, and terminologies, ICD-10-CA and CCI sections — https://www.cihi.ca/en/submit-data-and-view-standards/codes-classifications-and-terminologies (sha256 9cb0b0bf940dee4f913cd38947967eba37ee06e33a9483c238e8afa07a6830c3)"
    - "CMS, Medicare risk adjustment, model diagnosis codes — https://www.cms.gov/medicare/payment/medicare-advantage-rates-statistics/risk-adjustment (sha256 7cf94fed12fd9badce7f2f467b2d3d04b3808fa7c34d987e536171c09c679086)"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/ICD-10.md
---

The **ICD-10** is the tenth revision of the World Health Organization's International Classification of Diseases, a system of codes for diseases, injuries and causes of death. The United States and Canada each have their own versions. In U.S. claims data the name stands for two code sets: ICD-10-CM for diagnoses and ICD-10-PCS for hospital inpatient procedures.

| | ICD-10-CM | ICD-10-PCS |
| :--- | :--- | :--- |
| Records | Diagnoses and reasons for a visit | Procedures |
| Used in | All care settings | Hospital inpatient care only |
| Length | 3 to 7 characters | Always 7 characters |
| Codes from October 1, 2026 | 74,879 | 79,258 |

Every provider and payer covered by the federal HIPAA law must use them, including those that never deal with Medicare. They replaced ICD-9 on October 1, 2015. Services performed by physicians are reported with [[Current Procedural Terminology|CPT]] codes.

> [!example]- A patient breaks a hip and has it replaced in hospital. Which code set records each item on the claims? {Example}
> - The hospital's claim gives the hip fracture as an ICD-10-CM diagnosis.
> - The hospital reports the replacement with an ICD-10-PCS code, because it is an inpatient procedure.
> - The surgeon's own bill also gives the ICD-10-CM diagnosis, and it reports the operation with a CPT code.
> - A count of hip replacements built from ICD-10-PCS codes alone would miss any done as outpatient surgery.

## Reading a diagnosis code

An ICD-10-CM code adds detail from left to right. The first three characters are the **category**. Later characters add detail, such as the side of the body, and some codes need a seventh character, such as one for the first or a later encounter. The placeholder X fills an empty position. A code is valid only when it is carried to its full length.

> [!example]- What does each part of S72.001A say? {Example}
> - S72 is the category, fracture of the femur.
> - S72.001 narrows it to an unspecified part of the neck of the right femur. S72.002 is the same injury on the left.
> - The seventh character A marks the initial encounter for a closed fracture. D would mark a later encounter with routine healing.
> - Counting every S72 code counts visits, so a study of new fractures keeps only initial encounters and counts each member once.

An ICD-10-PCS code works differently. Each of its seven positions answers a fixed question, such as the body system, the operation, the body part and the approach, and has one of up to 34 values.

## Use in health data

Diagnosis codes identify members with a chronic condition, feed [[Health Risk Adjustment|risk adjustment]] models, and place inpatient stays in a [[Diagnosis-Related Group|DRG]]. One code on one claim can misclassify a member, so studies set rules. A rule for asthma might accept one inpatient or emergency claim, or four outpatient visits, before counting the member as having the condition.

Both sets are updated each October 1, with a smaller update on April 1. A condition is therefore defined by a list of codes kept current for every year of the data, since a new code left off the list looks like a fall in prevalence. [[Medical Coding#How code sets change|The move from ICD-9]] changed every code at once, so a series that crosses October 1, 2015 needs both lists.

## In Canada

Canada uses its own version, ICD-10-CA, maintained by the Canadian Institute for Health Information (CIHI), for morbidity data. Procedures are coded with CIHI's Canadian Classification of Health Interventions (CCI) in place of ICD-10-PCS, so U.S. code lists can't be applied to Canadian data as they stand.
