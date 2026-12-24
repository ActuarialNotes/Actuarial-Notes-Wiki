---
target: Concepts/Provider Contracting.md
created: 2026-12-23
---

## [F-001] Balance billing described without its legal limits
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T22:11Z/f5cf
- date: 2026-12-23
- severity: major
- status: open
- locus: First example
- claim: A provider outside the network may bill the patient for the difference, with no exception stated.
- evidence: CMS states that the No Surprises Act, in effect since January 1, 2022, protects insured patients from unexpected out-of-network bills for emergency care, for care by out-of-network providers at in-network hospitals and ambulatory surgical centers, and for air ambulances.
- source_rank: 3
- proposed_action: Add the exception.
- applied: true
- fingerprint: 4ac6a7a88d52

## [F-002] Performance risk left out quality
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T22:11Z/f5cf
- date: 2026-12-23
- severity: minor
- status: open
- locus: Risk in the payment method
- claim: Performance risk is only that care is delivered less efficiently than the price assumes.
- evidence: The SOA and Milliman report on provider payment (October 2015) defines performance risk to include suboptimal quality as well as inefficiency.
- source_rank: 3
- proposed_action: Add quality.
- applied: true
- fingerprint: f0576bc7c343

## [F-001/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T22:11Z/f5cf
- date: 2026-12-23
- resolves: F-001
- status: resolved
- note: Corrected on the page. Add the exception.

## [F-002/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T22:11Z/f5cf
- date: 2026-12-23
- resolves: F-002
- status: resolved
- note: Corrected on the page. Add quality.

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-23T22:11Z/f5cf
- date: 2026-12-23
- status_set: verified
- confidence: high
- checks_run: Contract clauses read in two sources; four risks and access and adequacy standards read in the SOA report; balance billing limits read on CMS's page; examples recomputed.
- sources_checked: HealthCare.gov Glossary, Allowed amount, entry — https://www.healthcare.gov/glossary/allowed-amount/ (sha256 f5a9926459c99f68bb4467fafe0e08d587a6793b27730975a7f64e915d789fc6); HealthCare.gov Glossary, Balance billing, entry — https://www.healthcare.gov/glossary/balance-billing/ (sha256 8e65b739c6ed089e5b2887149053f5af98c1391a4b7001b25769010e9d319234); Key Terms, Components of Payer Contracts Providers Should Know, whole article — https://www.healthcaredive.com/news/Key-Terms-Components-of-Payer-Contracts-Providers-Should-Know/885793/ (sha256 5941983f08c92189d8599a7604b46a855b02b92ab8c8d34e3f1367897e13e36d); APTA, Managed Care Contracting, pp.5-10 — https://www.apta.org/contentassets/4571fe610daf4bf7b434e9e6521ac6ca/managed-care-contracting.pdf (sha256 87fdd4af5d26ff1d2bb8959701d24ffef0d157955e96768aa87edca2b9e20499); SOA / Milliman, Provider Payment Arrangements, Provider Risk, and Their Relationship with the Cost of Health Care (October 2015), pp.14-21, 37-41; Appendix C pp.C-2 to C-3 — https://www.soa.org/globalassets/assets/Files/Research/Projects/research-2015-10-provider-payment-report.pdf (sha256 3e6de22898a202d7a445aeabdcdfcb82697d6c1d5a098c9262290cea1eb695ed); CMS, Know your rights when using insurance, sections The No Surprises Act, Planned care, Exceptions — https://www.cms.gov/initiatives/your-patient-rights/medical-bill-rights/know-your-rights/insurance (sha256 dd4637d2ed855d61eccc9db773302ac9903065a76309e7ade81366f2ef6394d1)

## [F-003] Statements the sources don't support
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T22:11Z/f5cf
- date: 2026-12-23
- severity: minor
- status: open
- locus: Risk in the payment method; evaluating an offer
- claim: Utilization risk is that use differs from expected, and a plan may have to pay more to the only suitable provider in an area.
- evidence: The SOA and Milliman report defines utilization risk as how the payment model is affected by changes in utilization, and puts normal variation in demand under insurance risk. It doesn't make the second statement.
- source_rank: 3
- proposed_action: Use the report's definitions and remove the second statement.
- applied: true
- fingerprint: aa505a6dc365

## [F-003/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T22:11Z/f5cf
- date: 2026-12-23
- resolves: F-003
- status: resolved
- note: Corrected on the page. Use the report's definitions and remove the second statement.

## [C-002] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-23T22:11Z/f5cf
- date: 2026-12-23
- status_set: verified
- confidence: high
- checks_run: Read again sentence by sentence. Each statement outside the examples is supported by a listed source or follows from one by arithmetic or logic. The examples are invented scenarios.
- sources_checked: HealthCare.gov Glossary, Allowed amount, entry — https://www.healthcare.gov/glossary/allowed-amount/ (sha256 f5a9926459c99f68bb4467fafe0e08d587a6793b27730975a7f64e915d789fc6); HealthCare.gov Glossary, Balance billing, entry — https://www.healthcare.gov/glossary/balance-billing/ (sha256 8e65b739c6ed089e5b2887149053f5af98c1391a4b7001b25769010e9d319234); Key Terms, Components of Payer Contracts Providers Should Know, whole article — https://www.healthcaredive.com/news/Key-Terms-Components-of-Payer-Contracts-Providers-Should-Know/885793/ (sha256 5941983f08c92189d8599a7604b46a855b02b92ab8c8d34e3f1367897e13e36d); APTA, Managed Care Contracting, pp.5-10 — https://www.apta.org/contentassets/4571fe610daf4bf7b434e9e6521ac6ca/managed-care-contracting.pdf (sha256 87fdd4af5d26ff1d2bb8959701d24ffef0d157955e96768aa87edca2b9e20499); SOA / Milliman, Provider Payment Arrangements, Provider Risk, and Their Relationship with the Cost of Health Care (October 2015), pp.14-21, 37-41; Appendix C pp.C-2 to C-3 — https://www.soa.org/globalassets/assets/Files/Research/Projects/research-2015-10-provider-payment-report.pdf (sha256 3e6de22898a202d7a445aeabdcdfcb82697d6c1d5a098c9262290cea1eb695ed); CMS, Know your rights when using insurance, sections The No Surprises Act, Planned care, Exceptions — https://www.cms.gov/initiatives/your-patient-rights/medical-bill-rights/know-your-rights/insurance (sha256 dd4637d2ed855d61eccc9db773302ac9903065a76309e7ade81366f2ef6394d1); CMS, Case Mix Index, definition — https://www.cms.gov/medicare/medicare-fee-for-service-payment/acuteinpatientpps/acute-inpatient-files-for-download-items/cms022630 (sha256 67a8f4e34943cd80dbcf3af31e2b6922d12ca12569f860a43682c2cdbffe1d83)
