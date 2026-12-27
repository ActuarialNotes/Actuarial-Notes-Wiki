---
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:413686b23fb99756d9ccc944ea2b08b84fc7d95cc838ddbd970b43661086c2fd
  sources:
    - "CMS, MS-DRG Classifications and Software, overview; Version 44 files — https://www.cms.gov/medicare/payment/prospective-payment-systems/acute-inpatient-pps/ms-drg-classifications-and-software (sha256 d5cfe2aab39738a250d447c16f8d8a0d451790e08b0eec799fb42d2456792c0f)"
    - "CMS, Acute Inpatient PPS, overview — https://www.cms.gov/medicare/payment/prospective-payment-systems/acute-inpatient-pps (sha256 6144e3f3edf731e82b3366f3c70612154f6b2f3852677274ac2a681b1840ffd7)"
    - "CMS, FY 2027 IPPS Final Rule and Correction Notice, Table 5 (MS-DRG weights), CMS-1849-CN Table 5, MS-DRGs 291-293 — https://www.cms.gov/files/zip/fy2027-ipps-fr-table-5.zip (sha256 3b43654767907b1c3fa64b5ea685c5669e4623ceb2c4a1fa488af640d1dc06d4)"
    - "CMS, MLN Matters MM14592, Inpatient and Long-Term Care Hospital PPS FY 2027 Changes, grouper section — https://www.cms.gov/files/document/mm14592-inpatient-long-term-care-hospital-prospective-payment-systems-fy-2027-changes.pdf (sha256 dc7117663035c1c29ff8b4be09bc5512b3e704c94a6b32e3f86150e317357f85)"
    - "CMS, Errata, ICD-10 MS-DRGs Version 44 Effective October 1, 2026 (with ICD-10-PCS FY 2027 update summary), p.1 — https://www.cms.gov/files/document/2027-errata-icd-10-ms-drgs-version-44.pdf (sha256 411bc5c892c8750da929514da3bfeef048a47fa2c0fcbcd1db97c5276a2f3456)"
    - "SOA / Milliman, Provider Payment Arrangements, Provider Risk, and Their Relationship with the Cost of Health Care (October 2015), pp.19, 40-41 and grouper section — https://www.soa.org/globalassets/assets/Files/Research/Projects/research-2015-10-provider-payment-report.pdf (sha256 3e6de22898a202d7a445aeabdcdfcb82697d6c1d5a098c9262290cea1eb695ed)"
    - "42 U.S.C. 1395ww, subsection (d)(4)(A)-(C) — https://www.law.cornell.edu/uscode/text/42/1395ww (sha256 d44fa61d540d500a2ad4f4f90c636998e53f6db6860b3684ecf3afdb03007880)"
    - "CMS, Case Mix Index, definition — https://www.cms.gov/medicare/medicare-fee-for-service-payment/acuteinpatientpps/acute-inpatient-files-for-download-items/cms022630 (sha256 67a8f4e34943cd80dbcf3af31e2b6922d12ca12569f860a43682c2cdbffe1d83)"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Diagnosis-Related Group.md
---

A **Diagnosis-Related Group** (DRG) is a class of hospital inpatient stays, defined by diagnosis, procedures and severity, for which a payer pays one amount per stay whatever services are used. Medicare's version in the United States is the Medicare Severity DRG (MS-DRG), and commercial payers and many state [[Medicaid]] programs also pay by DRG.

Each group has a **relative weight**, the average resources its cases use compared with the average over all cases. The payment for a stay is

> $$\text{Payment} = W_d \times B$$

- $W_d$ is the relative weight of DRG $d$.
- $B$ is the hospital's base rate per case. Medicare adjusts it for local wages and adds amounts for teaching hospitals, for hospitals with many low-income patients and for outlier cases.

A stay is assigned to one group by grouper software, which reads the principal diagnosis, up to 24 other diagnoses and up to 25 procedures, all in [[ICD-10]] codes. A few groups also depend on age, sex or discharge status. Many conditions have separate groups for a stay with a major complication or comorbidity (MCC), with a complication or comorbidity (CC), and with neither.

> [!example]- How much more does Medicare's heart failure payment come to when a major complication is recorded? {Example}
> In federal fiscal year 2027, which began on October 1, 2026, heart failure and shock has a weight of 1.2685 with an MCC (MS-DRG 291), 0.8616 with a CC (292) and 0.5462 with neither (293). Take a base rate of $\$7{,}000$ and ignore the other adjustments.
>
> > [!answer]-
> > - With neither, the payment is $0.5462 \times 7{,}000 = \$3{,}823.40$.
> > - With a CC it is $0.8616 \times 7{,}000 = \$6{,}031.20$.
> > - With an MCC it is $1.2685 \times 7{,}000 = \$8{,}879.50$.
> > - Moving from CC to MCC adds $\$2{,}848.30$, or 47%, with the same principal diagnosis.

## Who bears which risk

The hospital is paid the same amount however long the patient stays, so the risk of a long stay moves to the hospital. The payer keeps the risk of how many admissions there are. [[Provider Reimbursement#Case rates and DRGs|Case-rate payment]] rewards a shorter stay, and it can also reward discharging a patient too early, so contracts deal with readmissions.

A commercial DRG contract settles several points beyond the base rate:

- A maximum number of days per case, with a per diem for each day beyond it.
- Carve-outs for specialty drugs and implants, which are paid separately.
- A stop loss that applies case by case.
- Which weights apply. Medicare's are calculated from Medicare cost reports and may not suit services such as maternity care, so a payer may recalibrate them.

> [!example]- A contract pays a per diem beyond day 6. What happens to the outlier payment when an 8-day stay is cut to 7 days? {Example}
> - The 8-day stay has 2 outlier days, and the 7-day stay has 1.
> - The outlier payment falls by $1/2 = 50\%$, although the stay is only $1/8 = 12.5\%$ shorter.
> - The DRG payment itself doesn't change.

## Versions

Medicare must revise the groups and weights at least once a year. Version 44 took effect on October 1, 2026. It added 14 groups and removed 18, leaving 768. A second widely used system, the APR-DRG, has its own groups, so weights from one can't be applied to stays grouped by the other. A study over several years should regroup every stay with one version, because a change in the groups would otherwise look like a change in case mix. The average weight of a hospital's stays is its [[Medical Coding#Coding and reimbursement|case mix index]].

> [!trap] Treating a DRG as a diagnosis
> Two patients with the same principal diagnosis can fall in different DRGs because of a procedure or a complication. A condition is counted from diagnosis codes, and a DRG only says how the stay was classified for payment.
