---
target: Concepts/Portfolio Analytics.md
created: 2026-12-23
---

## [F-001] Framework steps without a source
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T23:22Z/7dbc
- date: 2026-12-23
- severity: major
- status: open
- locus: Building a framework
- claim: Six steps, including who sets the questions and the size of difference that triggers a review.
- evidence: Werner and Modlin, pp. 11, 250-256 and 287, support defining measures, recording expected values, summarizing by segment, comparing and investigating.
- proposed_action: Cut the rest.
- applied: true
- fingerprint: bdfafccb2cdb

## [F-002] Effect of a change in mix on a model
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T23:22Z/7dbc
- date: 2026-12-23
- severity: minor
- status: open
- locus: Monitoring a rate change
- claim: A change in mix weakens the model.
- evidence: CAS Monograph 16, section 10.4.3: well-fitted GLMs are generally robust to changes in mix. The risk is a segment the model prices poorly (10.4.4).
- proposed_action: Reworded.
- applied: true
- fingerprint: 88f380fc6c29

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-23T23:22Z/7dbc
- date: 2026-12-23
- status_set: verified
- confidence: high
- checks_run: Every statement compared with the sources. Every calculation redone in code.
- sources_checked: CIA, FCIA Syllabus - Property and casualty track (2025-10-30), Exam F1PC, Portfolio analytics, https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=36231&fid=17019, sha256:0575840476ad793f948c74b31fa387d8c7381fb377295679a9347728644b9a39; Werner and Modlin, Basic Ratemaking (CAS, 5th ed., 2016), pp. 10-11, 151, 250-256, 287, https://www.casact.org/sites/default/files/2021-03/5_Werner_Modlin.pdf, sha256:6b214d4db52674df2e83343920c06781e491254bd77f27e32ba312faaff3782c; Chalk et al., From GLMs to Comprehensive Insurance Pricing (CAS Monograph 16), sections 10.4.3-10.4.4, PDF pp. 179-180, https://www.casact.org/sites/default/files/2026-02/CAS_Monograph-16_From_GLMs.pdf, sha256:0b293634c3d6320eac9aca5d2f8ba4ca7954f20db8a462b24771c60b5e046d74; AIRB, Filing Guidelines for Change in Rates & Rating Programs, effective January 1, 2027, pp. 1-5, https://www.airbfordrivers.ca/wp-content/uploads/2026/12/Filing-Guidelines-Effective-January-1-2027-Final.pdf, sha256:885b931f1abace7b866b7decd9c3688ba89371f4caf442c5c5ef57e969a54fa9; Insurance Act, R.S.O. 1990, c. I.8 (consolidation from November 30, 2026), ss. 227, 238, 410, 412, 417, https://www.ontario.ca/laws/docs/90i08_e.doc, sha256:0c74a6d1b0b16e041b47f39b392759c59df0a1be559a9aed9406d5fbd110663d

## [F-001/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T23:22Z/1634
- date: 2026-12-23
- resolves: F-001
- status: resolved
- note: Fixed in the file: Cut the rest.

## [F-002/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T23:22Z/1634
- date: 2026-12-23
- resolves: F-002
- status: resolved
- note: Fixed in the file: Reworded.
