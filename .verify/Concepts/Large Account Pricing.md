---
target: Concepts/Large Account Pricing.md
created: 2026-12-23
---

## [F-001] Credit risk given to self-insured retentions
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T23:22Z/7dbc
- date: 2026-12-23
- severity: major
- status: open
- locus: Consideration 5
- claim: Every risk-sharing arrangement leaves the insurer with credit risk.
- evidence: Fisher et al., answer 1 to Chapter 2: a self-insured retention has none, because the insurer does not pay the retained losses.
- proposed_action: Limited the statement to large deductibles and retrospective rating.
- applied: true
- fingerprint: 065a7c5141d8

## [F-002] Unsupported statements on techniques and underwriters' views
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T23:22Z/7dbc
- date: 2026-12-23
- severity: major
- status: open
- locus: Choosing a technique and its limits
- claim: Statements on fitted severity curves, precision of expected losses and adjusting for underwriters' views had no source.
- evidence: None was found in Werner and Modlin or Fisher et al. Schedule rating, which brings in an underwriter's view, is in Werner and Modlin, p. 297.
- proposed_action: Cut them and described schedule rating instead.
- applied: true
- fingerprint: d613a9ed910f

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-23T23:22Z/7dbc
- date: 2026-12-23
- status_set: verified
- confidence: high
- checks_run: Every statement compared with the sources. Every calculation redone in code.
- sources_checked: Werner and Modlin, Basic Ratemaking (CAS, 5th ed., 2016), pp. 289-304, https://www.casact.org/sites/default/files/2021-03/5_Werner_Modlin.pdf, sha256:6b214d4db52674df2e83343920c06781e491254bd77f27e32ba312faaff3782c; Fisher et al., Individual Risk Rating (CAS study note), Chapters 1 and 2, pp. 5-7, 17-28, 103, https://www.casact.org/sites/default/files/2021-03/8_Fisher_et_al.pdf, sha256:3182cd5d8ebccc92be67a246e61a527acda5b304b823448d99f8a2546ca07b81; CIA Standards of Practice (effective April 1, 2026), section 1620.02, https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=713004&fid=713005, sha256:cc9fedc79c4d758a081d75d157071edef0b26dbcdc7968fe12b7700179344a6c

## [F-001/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T23:22Z/1634
- date: 2026-12-23
- resolves: F-001
- status: resolved
- note: Fixed in the file: Limited the statement to large deductibles and retrospective rating.

## [F-002/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T23:22Z/1634
- date: 2026-12-23
- resolves: F-002
- status: resolved
- note: Fixed in the file: Cut them and described schedule rating instead.
