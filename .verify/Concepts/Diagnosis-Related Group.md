---
target: Concepts/Diagnosis-Related Group.md
created: 2026-12-23
---

## [F-001] Direction of the error in Medicare's maternity weights isn't settled
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T22:11Z/f5cf
- date: 2026-12-23
- severity: minor
- status: open
- locus: Who bears which risk, weights bullet
- claim: Medicare's weights can be too high for maternity stays.
- evidence: The SOA and Milliman report on provider payment (October 2015) disagrees with itself: the DRG contract section says the weights might be high for maternity, and the grouper section says maternity may be understated. Both give the same cause, that the weights are calculated from Medicare cost reports.
- source_rank: 3
- proposed_action: Say only that the weights may not suit maternity care.
- applied: true
- fingerprint: e2ddb0292dcc

## [F-002] Example overstates what the weights show
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T22:11Z/f5cf
- date: 2026-12-23
- severity: minor
- status: open
- locus: Heart failure example, last line
- claim: Secondary diagnoses drive the payment as much as the main one does.
- evidence: The example's three weights show payment by severity within one condition. They don't compare the effect of secondary diagnoses with the effect of the principal diagnosis.
- source_rank: 3
- proposed_action: Cut the comparison.
- applied: true
- fingerprint: c30bef100b23

## [F-001/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T22:11Z/f5cf
- date: 2026-12-23
- resolves: F-001
- status: resolved
- note: Corrected on the page. Say only that the weights may not suit maternity care.

## [F-002/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T22:11Z/f5cf
- date: 2026-12-23
- resolves: F-002
- status: resolved
- note: Corrected on the page. Cut the comparison.

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-23T22:11Z/f5cf
- date: 2026-12-23
- status_set: verified
- confidence: high
- checks_run: FY 2027 weights read in the Correction Notice's Table 5; Version 44 counts, grouping inputs and payment adjustments read on CMS pages; contract terms read in the SOA report; examples recomputed.
- sources_checked: CMS, MS-DRG Classifications and Software, overview; Version 44 files — https://www.cms.gov/medicare/payment/prospective-payment-systems/acute-inpatient-pps/ms-drg-classifications-and-software (sha256 d5cfe2aab39738a250d447c16f8d8a0d451790e08b0eec799fb42d2456792c0f); CMS, Acute Inpatient PPS, overview — https://www.cms.gov/medicare/payment/prospective-payment-systems/acute-inpatient-pps (sha256 6144e3f3edf731e82b3366f3c70612154f6b2f3852677274ac2a681b1840ffd7); CMS, FY 2027 IPPS Final Rule and Correction Notice, Table 5 (MS-DRG weights), CMS-1849-CN Table 5, MS-DRGs 291-293 — https://www.cms.gov/files/zip/fy2027-ipps-fr-table-5.zip (sha256 3b43654767907b1c3fa64b5ea685c5669e4623ceb2c4a1fa488af640d1dc06d4); CMS, MLN Matters MM14592, Inpatient and Long-Term Care Hospital PPS FY 2027 Changes, grouper section — https://www.cms.gov/files/document/mm14592-inpatient-long-term-care-hospital-prospective-payment-systems-fy-2027-changes.pdf (sha256 dc7117663035c1c29ff8b4be09bc5512b3e704c94a6b32e3f86150e317357f85); CMS, Errata, ICD-10 MS-DRGs Version 44 Effective October 1, 2026 (with ICD-10-PCS FY 2027 update summary), p.1 — https://www.cms.gov/files/document/2027-errata-icd-10-ms-drgs-version-44.pdf (sha256 411bc5c892c8750da929514da3bfeef048a47fa2c0fcbcd1db97c5276a2f3456); SOA / Milliman, Provider Payment Arrangements, Provider Risk, and Their Relationship with the Cost of Health Care (October 2015), pp.19, 40-41 and grouper section — https://www.soa.org/globalassets/assets/Files/Research/Projects/research-2015-10-provider-payment-report.pdf (sha256 3e6de22898a202d7a445aeabdcdfcb82697d6c1d5a098c9262290cea1eb695ed)

## [F-003] Statements the sources don't support
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T22:11Z/f5cf
- date: 2026-12-23
- severity: minor
- status: open
- locus: Commercial contract, stop loss bullet
- claim: A stop loss raises the payment on very costly cases.
- evidence: The SOA and Milliman report says only that a contract may have a stop loss applied on a case level.
- source_rank: 3
- proposed_action: Use the report's wording.
- applied: true
- fingerprint: a8ddefa9c274

## [F-003/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T22:11Z/f5cf
- date: 2026-12-23
- resolves: F-003
- status: resolved
- note: Corrected on the page. Use the report's wording.

## [C-002] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-23T22:11Z/f5cf
- date: 2026-12-23
- status_set: verified
- confidence: high
- checks_run: Read again sentence by sentence. Each statement outside the examples is supported by a listed source or follows from one by arithmetic or logic. The examples are invented scenarios.
- sources_checked: CMS, MS-DRG Classifications and Software, overview; Version 44 files — https://www.cms.gov/medicare/payment/prospective-payment-systems/acute-inpatient-pps/ms-drg-classifications-and-software (sha256 d5cfe2aab39738a250d447c16f8d8a0d451790e08b0eec799fb42d2456792c0f); CMS, Acute Inpatient PPS, overview — https://www.cms.gov/medicare/payment/prospective-payment-systems/acute-inpatient-pps (sha256 6144e3f3edf731e82b3366f3c70612154f6b2f3852677274ac2a681b1840ffd7); CMS, FY 2027 IPPS Final Rule and Correction Notice, Table 5 (MS-DRG weights), CMS-1849-CN Table 5, MS-DRGs 291-293 — https://www.cms.gov/files/zip/fy2027-ipps-fr-table-5.zip (sha256 3b43654767907b1c3fa64b5ea685c5669e4623ceb2c4a1fa488af640d1dc06d4); CMS, MLN Matters MM14592, Inpatient and Long-Term Care Hospital PPS FY 2027 Changes, grouper section — https://www.cms.gov/files/document/mm14592-inpatient-long-term-care-hospital-prospective-payment-systems-fy-2027-changes.pdf (sha256 dc7117663035c1c29ff8b4be09bc5512b3e704c94a6b32e3f86150e317357f85); CMS, Errata, ICD-10 MS-DRGs Version 44 Effective October 1, 2026 (with ICD-10-PCS FY 2027 update summary), p.1 — https://www.cms.gov/files/document/2027-errata-icd-10-ms-drgs-version-44.pdf (sha256 411bc5c892c8750da929514da3bfeef048a47fa2c0fcbcd1db97c5276a2f3456); SOA / Milliman, Provider Payment Arrangements, Provider Risk, and Their Relationship with the Cost of Health Care (October 2015), pp.19, 40-41 and grouper section — https://www.soa.org/globalassets/assets/Files/Research/Projects/research-2015-10-provider-payment-report.pdf (sha256 3e6de22898a202d7a445aeabdcdfcb82697d6c1d5a098c9262290cea1eb695ed); 42 U.S.C. 1395ww, subsection (d)(4)(A)-(C) — https://www.law.cornell.edu/uscode/text/42/1395ww (sha256 d44fa61d540d500a2ad4f4f90c636998e53f6db6860b3684ecf3afdb03007880); CMS, Case Mix Index, definition — https://www.cms.gov/medicare/medicare-fee-for-service-payment/acuteinpatientpps/acute-inpatient-files-for-download-items/cms022630 (sha256 67a8f4e34943cd80dbcf3af31e2b6922d12ca12569f860a43682c2cdbffe1d83)
