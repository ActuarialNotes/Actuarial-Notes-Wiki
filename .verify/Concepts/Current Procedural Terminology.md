---
target: Concepts/Current Procedural Terminology.md
created: 2026-12-23
---

## [F-001] Unsupported reason about new codes
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T22:11Z/f5cf
- date: 2026-12-23
- severity: minor
- status: open
- locus: Payment and analysis
- claim: New and nonspecific codes are harder to monitor because they carry little or no history to price from.
- evidence: The SOA and Milliman report on provider payment says such codes are harder for claims departments to monitor. It doesn't give a lack of pricing history as the reason.
- source_rank: 3
- proposed_action: Remove the sentence.
- applied: true
- fingerprint: dbed088102a6

## [F-002] Category II codes are supplemental
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T22:11Z/f5cf
- date: 2026-12-23
- severity: nit
- status: open
- locus: Table, Category II row
- claim: Category II codes are described as optional tracking codes.
- evidence: The AMA's CPT overview calls them supplemental tracking codes.
- source_rank: 3
- proposed_action: Use the AMA's word.
- applied: true
- fingerprint: 4517c793ad72

## [F-001/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T22:11Z/f5cf
- date: 2026-12-23
- resolves: F-001
- status: resolved
- note: Corrected on the page. Remove the sentence.

## [F-002/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T22:11Z/f5cf
- date: 2026-12-23
- resolves: F-002
- status: resolved
- note: Corrected on the page. Use the AMA's word.

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-23T22:11Z/f5cf
- date: 2026-12-23
- status_set: verified
- confidence: high
- checks_run: Code groups, ranges, panel and 2027 changes read on AMA pages; HCPCS read on CMS's page; inpatient procedure coding read in the ICD-10-PCS guidelines; examples recomputed.
- sources_checked: AMA, CPT overview and code approval, page — https://www.ama-assn.org/practice-management/cpt/cpt-overview-and-code-approval (sha256 82da754bc02a8ace49eef0543e310110c2658df140c3c7b8667caa0aa1f32c90); AMA, AMA releases CPT 2027 code set, page — https://www.ama-assn.org/press-center/ama-press-releases/ama-releases-cpt-2027-code-set (sha256 06adcd9aa35cf6963589257248ef65e6298d40e5cf39c2ca23586c7caa27ef95); CMS, Healthcare Common Procedure Coding System, page — https://www.cms.gov/medicare/coding-billing/healthcare-common-procedure-system (sha256 4eff98b92bb29e9a6648b0ded6b68608e8c7205047bc8b30e29a23fb8c906874); Key Terms, Components of Payer Contracts Providers Should Know, Fee schedule — https://www.healthcaredive.com/news/Key-Terms-Components-of-Payer-Contracts-Providers-Should-Know/885793/ (sha256 5941983f08c92189d8599a7604b46a855b02b92ab8c8d34e3f1367897e13e36d); SOA / Milliman, Provider Payment Arrangements, Provider Risk, and Their Relationship with the Cost of Health Care (October 2015), fee-for-service section — https://www.soa.org/globalassets/assets/Files/Research/Projects/research-2015-10-provider-payment-report.pdf (sha256 3e6de22898a202d7a445aeabdcdfcb82697d6c1d5a098c9262290cea1eb695ed); CMS/NCHS, ICD-10-PCS Official Guidelines for Coding and Reporting 2027, p.1 — https://www.cms.gov/files/document/2027-official-icd-10-pcs-coding-guidelines.pdf (sha256 5bed1b9979d2de881dbc1f960c335394369c3eed055c758454886e7b7c3a7038)

## [F-003] Statements the sources don't support
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T22:11Z/f5cf
- date: 2026-12-23
- severity: minor
- status: open
- locus: Warning on inpatient procedures
- claim: CPT codes appear on outpatient claims.
- evidence: The AMA page says CPT describes the services of physicians and other professionals. No document read for this page describes hospital outpatient claims.
- source_rank: 3
- proposed_action: Limit the statement to what the AMA says.
- applied: true
- fingerprint: 423a2b72ce52

## [F-003/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T22:11Z/f5cf
- date: 2026-12-23
- resolves: F-003
- status: resolved
- note: Corrected on the page. Limit the statement to what the AMA says.

## [C-002] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-23T22:11Z/f5cf
- date: 2026-12-23
- status_set: verified
- confidence: high
- checks_run: Read again sentence by sentence. Each statement outside the examples is supported by a listed source or follows from one by arithmetic or logic. The examples are invented scenarios.
- sources_checked: AMA, CPT overview and code approval, page — https://www.ama-assn.org/practice-management/cpt/cpt-overview-and-code-approval (sha256 82da754bc02a8ace49eef0543e310110c2658df140c3c7b8667caa0aa1f32c90); AMA, AMA releases CPT 2027 code set, page — https://www.ama-assn.org/press-center/ama-press-releases/ama-releases-cpt-2027-code-set (sha256 06adcd9aa35cf6963589257248ef65e6298d40e5cf39c2ca23586c7caa27ef95); CMS, Healthcare Common Procedure Coding System, page — https://www.cms.gov/medicare/coding-billing/healthcare-common-procedure-system (sha256 4eff98b92bb29e9a6648b0ded6b68608e8c7205047bc8b30e29a23fb8c906874); Key Terms, Components of Payer Contracts Providers Should Know, Fee schedule — https://www.healthcaredive.com/news/Key-Terms-Components-of-Payer-Contracts-Providers-Should-Know/885793/ (sha256 5941983f08c92189d8599a7604b46a855b02b92ab8c8d34e3f1367897e13e36d); SOA / Milliman, Provider Payment Arrangements, Provider Risk, and Their Relationship with the Cost of Health Care (October 2015), fee-for-service section — https://www.soa.org/globalassets/assets/Files/Research/Projects/research-2015-10-provider-payment-report.pdf (sha256 3e6de22898a202d7a445aeabdcdfcb82697d6c1d5a098c9262290cea1eb695ed); CMS/NCHS, ICD-10-PCS Official Guidelines for Coding and Reporting 2027, p.1 — https://www.cms.gov/files/document/2027-official-icd-10-pcs-coding-guidelines.pdf (sha256 5bed1b9979d2de881dbc1f960c335394369c3eed055c758454886e7b7c3a7038)
