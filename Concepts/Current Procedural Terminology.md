---
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:b2ebf5bfbe07b61d2198c8d9c4e7ed64dac7531ab3bd625be2536f4c01cfc377
  sources:
    - "AMA, CPT overview and code approval, page — https://www.ama-assn.org/practice-management/cpt/cpt-overview-and-code-approval (sha256 82da754bc02a8ace49eef0543e310110c2658df140c3c7b8667caa0aa1f32c90)"
    - "AMA, AMA releases CPT 2027 code set, page — https://www.ama-assn.org/press-center/ama-press-releases/ama-releases-cpt-2027-code-set (sha256 06adcd9aa35cf6963589257248ef65e6298d40e5cf39c2ca23586c7caa27ef95)"
    - "CMS, Healthcare Common Procedure Coding System, page — https://www.cms.gov/medicare/coding-billing/healthcare-common-procedure-system (sha256 4eff98b92bb29e9a6648b0ded6b68608e8c7205047bc8b30e29a23fb8c906874)"
    - "Key Terms, Components of Payer Contracts Providers Should Know, Fee schedule — https://www.healthcaredive.com/news/Key-Terms-Components-of-Payer-Contracts-Providers-Should-Know/885793/ (sha256 5941983f08c92189d8599a7604b46a855b02b92ab8c8d34e3f1367897e13e36d)"
    - "SOA / Milliman, Provider Payment Arrangements, Provider Risk, and Their Relationship with the Cost of Health Care (October 2015), fee-for-service section — https://www.soa.org/globalassets/assets/Files/Research/Projects/research-2015-10-provider-payment-report.pdf (sha256 3e6de22898a202d7a445aeabdcdfcb82697d6c1d5a098c9262290cea1eb695ed)"
    - "CMS/NCHS, ICD-10-PCS Official Guidelines for Coding and Reporting 2027, p.1 — https://www.cms.gov/files/document/2027-official-icd-10-pcs-coding-guidelines.pdf (sha256 5bed1b9979d2de881dbc1f960c335394369c3eed055c758454886e7b7c3a7038)"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Current Procedural Terminology.md
---

The **Current Procedural Terminology** (CPT) is the U.S. code set for the services and procedures that physicians and other qualified health professionals perform. The American Medical Association (AMA) owns and maintains it, and it is a national standard for electronic claims under the federal HIPAA law. A CPT code says what was done, and an [[ICD-10]] diagnosis code on the same claim says why.

Every code has five characters, and the codes fall in groups with different purposes:

| Group | Form | Purpose |
| :--- | :--- | :--- |
| Category I | Five digits, 00100 to 99499 | Established procedures and services, ordered mostly by type of service and part of the body |
| Category II | Alphanumeric | Supplemental tracking codes for performance measurement |
| Category III | Alphanumeric | Temporary codes for new technology and services |
| Proprietary laboratory analyses (PLA) | Five characters | Tests offered by a particular laboratory or manufacturer |

CPT is also Level I of the Healthcare Common Procedure Coding System (HCPCS). Level II is maintained by the Centers for Medicare & Medicaid Services. Its codes have a letter and four digits, and they cover what CPT leaves out, such as ambulance services, medical equipment and supplies.

> [!example]- Which kind of code records each of these items? {Example}
> 1. A surgeon's removal of an appendix.
> 2. A wheelchair supplied for use at home.
> 3. A newly developed procedure that has no established code yet.
> 4. The patient's appendicitis.
>
> > [!answer]-
> > - Item 1 is a CPT Category I code.
> > - Item 2 is a HCPCS Level II code, because it is equipment.
> > - Item 3 is a CPT Category III code, if the AMA has created one for it.
> > - Item 4 is a diagnosis, so it is an ICD-10-CM code.

## Payment and analysis

A fee schedule in a [[Provider Contracting|provider contract]] is a list of amounts by code. Medicare gives each code relative value units and multiplies them by a conversion factor, as set out under [[Provider Reimbursement#Fee-for-service|fee-for-service payment]], and many private payers build on Medicare's figures.

For an actuary the codes sort professional claims into service categories, such as office visits, surgery and imaging. A code's utilization per 1,000 members a year is

> $$\text{Utilization per 1,000} = \frac{\text{Units}}{\text{Member months}} \times 12{,}000$$

## Yearly changes

An independent panel appointed by the AMA meets three times a year to add, revise and delete codes, and anyone may apply for a change. The 2027 edition takes effect on January 1, 2027, with 299 new codes, 74 revised and 80 deleted. It replaces the long-standing global maternity codes, which bundled the care of a pregnancy, with a new structure covering antepartum care, labour, delivery and postpartum care.

> [!example]- How does the 2027 maternity change affect a plan's measured utilization? {Example}
> A plan has 1,200,000 member months and 900 deliveries a year, each billed until now with one global code. Suppose the same care is billed with an average of four codes under the new structure.
>
> > [!answer]-
> > - Before the change, utilization is $900/1{,}200{,}000 \times 12{,}000 = 9$ units per 1,000.
> > - After it, utilization is $3{,}600/1{,}200{,}000 \times 12{,}000 = 36$ units per 1,000.
> > - The number of units is four times as large with no change in care, and the average cost per unit falls.
> > - A trend study should compare the total maternity cost per delivery across the two years, because units before and after are different things.

> [!trap] Using CPT codes to find inpatient hospital procedures
> A hospital reports inpatient procedures with ICD-10-PCS. CPT codes appear on the professional bills and on outpatient claims, so a search of the hospital's inpatient claims for CPT codes misses the procedures.
