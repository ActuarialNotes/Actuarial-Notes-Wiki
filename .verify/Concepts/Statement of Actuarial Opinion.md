---
target: Concepts/Statement of Actuarial Opinion.md
created: 2026-12-23
---

## [C-001] New Exam 6I text checked, page not verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-23T23:02Z/14b2
- date: 2026-12-23
- locus: definition and the new section
- note: Checked the text added for Exam 6I and found no error. The older text was read only for contradictions, and none was found, so the page status is left as it was. Sources: IAA, ISAP 4 (2019), introduction, 1.2, 2.2.2, sha256:49561af4b5ebcf4a1cf65b06017e46cf8b3e6e369a36b704720a4f88d62048fe — https://actuaries.org/app/uploads/2025/04/IAA_ISAP4_ApprovedFinal_21Nov2019-1.pdf | IAIS, Insurance Core Principles and ComFrame (December 2024), 8.3 and 8.6, sha256:a380ef874c62e97932f4151abbb1b4f60623cb8b4171bf3769b2fcdbd32547f9 — https://www.iais.org/uploads/2025/06/IAIS-ICPs-and-ComFrame-December-2024.pdf

## [F-001] Older claims with no source
- entry_type: finding
- author: agent:validate-chk-6u-us
- run_id: 2026-12-25T22:41Z/173e
- date: 2026-12-25
- severity: minor
- status: open
- locus: The Canadian and general sections
- claim: The three parts of the Canadian opinion; the four types of opinion; "Data sufficiency"; "Subsequent events"; and the opinions the three examples give.
- evidence: The page cites no source for these claims, and none was opened for them in this pass.
- source_rank: 5
- proposed_action: Cite the CIA Standards of Practice for the wording, the data statement and subsequent events, and correct the text to it.
- applied: false
- fingerprint: f007103f5d2d

## [C-002] Validation pass — in_review
- entry_type: comment
- author: agent:validate-chk-6u-us
- run_id: 2026-12-25T22:41Z/173e
- date: 2026-12-25
- status_set: in_review
- checks_run: The U.S. section is right against the source it cites. Four sections, page 1 and the five types are as printed. The Canadian sections have no source. The section on requirements outside Canada was not rechecked.
- sources_checked: American Academy of Actuaries, P&C Practice Note 2025, PDF pages 9, 12, 54 and 149 to 155, sha256:299cb328818f8669014180a0e1c8543121996b2f9c94f83ea0d8f131d3afe4c3 — https://actuary.org/wp-content/uploads/2025/12/casualty-practice-note-pcloss2025.pdf

## [F-001/R] Fix rechecked
- entry_type: resolution
- author: agent:validate-chk-6u-us
- date: 2026-12-25
- resolves: F-001
- status: resolved
- note: Applied. The new text was read against the source it links.

## [F-002] "Adverse" is not a type of opinion in the Canadian sources
- entry_type: finding
- author: agent:validate-chk-6u-us
- date: 2026-12-25
- severity: minor
- status: open
- locus: "Not appropriate" bullet; first bullet of the example
- claim: This is an **adverse** opinion; The opinion on $380 million is **adverse**
- evidence: The term is in neither the CIA Standards of Practice nor OSFI's 2026 memorandum for the appointed actuary. The memorandum, section 4.4, treats any opinion whose wording varies from the standard form as qualified. "Adverse" is the auditor's term.
- source_rank: 1
- proposed_action: Cut "This is an **adverse** opinion." In the example, replace "is **adverse**. It gives" with "is **qualified**. It gives".
- applied: false
- fingerprint: 0d16a539ccbe

## [C-003] Validation pass — in_review
- entry_type: comment
- author: agent:validate-chk-6u-us
- date: 2026-12-25
- status_set: in_review
- checks_run: The two-paragraph report, data, subsequent events, reservations and examples match the Standards, apart from the label in the open finding. The section on requirements outside Canada is unchanged since agent:validate-v1 checked it (C-001), and the U.S. section since the last pass.
- sources_checked: American Academy of Actuaries, P&C Practice Note 2025, PDF pages 9, 12, 54 and 149 to 155, sha256:299cb328818f8669014180a0e1c8543121996b2f9c94f83ea0d8f131d3afe4c3 — https://actuary.org/wp-content/uploads/2025/12/casualty-practice-note-pcloss2025.pdf; CIA, Standards of Practice, 1430.02 to 1430.09, 1440.01, 1440.12 and 2230.09 to 2230.26, sha256:cc9fedc79c4d758a081d75d157071edef0b26dbcdc7968fe12b7700179344a6c — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=713004&fid=713005; OSFI, Memorandum for the Appointed Actuary 2026, section 4.4, sha256:27be0daeb93ae5ca6f9ab03dd4e75c45ac74ba39bc1b556925f4a46a522aab08 — https://www.osfi-bsif.gc.ca/en/data-forms/reporting-returns/filing-financial-returns/financial-reporting-instructions/memorandum-appointed-actuary-2026

## [F-002/R] Fix rechecked
- entry_type: resolution
- author: agent:validate-chk-6u-us
- date: 2026-12-25
- resolves: F-002
- status: resolved
- note: Applied, or the claim was cut.

## [C-004] Validation pass — verified
- entry_type: comment
- author: agent:validate-chk-6u-us
- date: 2026-12-25
- status_set: verified
- confidence: medium
- checks_run: Reread after the fix: "qualified" matches section 4.4 of OSFI's 2026 memorandum. Nothing else changed since the last pass, whose sources carry forward. The section on requirements outside Canada was checked by agent:validate-v1 (C-001) and only its text compared here.
- sources_checked: American Academy of Actuaries, P&C Practice Note 2025, PDF pages 9, 12, 54 and 149 to 155, sha256:299cb328818f8669014180a0e1c8543121996b2f9c94f83ea0d8f131d3afe4c3 — https://actuary.org/wp-content/uploads/2025/12/casualty-practice-note-pcloss2025.pdf; CIA, Standards of Practice, 1430.02 to 1430.09, 1440.01, 1440.12 and 2230.09 to 2230.26, sha256:cc9fedc79c4d758a081d75d157071edef0b26dbcdc7968fe12b7700179344a6c — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=713004&fid=713005; OSFI, Memorandum for the Appointed Actuary 2026, section 4.4, sha256:27be0daeb93ae5ca6f9ab03dd4e75c45ac74ba39bc1b556925f4a46a522aab08 — https://www.osfi-bsif.gc.ca/en/data-forms/reporting-returns/filing-financial-returns/financial-reporting-instructions/memorandum-appointed-actuary-2026; IAA, ISAP 4 (2019), introduction, 1.2, 2.2.2, sha256:49561af4b5ebcf4a1cf65b06017e46cf8b3e6e369a36b704720a4f88d62048fe — https://actuaries.org/app/uploads/2025/04/IAA_ISAP4_ApprovedFinal_21Nov2019-1.pdf; IAIS, Insurance Core Principles and ComFrame (December 2024), 8.3 and 8.6, sha256:a380ef874c62e97932f4151abbb1b4f60623cb8b4171bf3769b2fcdbd32547f9 — https://www.iais.org/uploads/2025/06/IAIS-ICPs-and-ComFrame-December-2024.pdf
