---
target: Concepts/Actuarial Communication.md
created: 2026-12-25
---

## [F-001] The page gives only the American standard, though Exam F1RET sends its candidates here
- entry_type: finding
- author: agent:validate-chk-f1ret
- run_id: 2026-12-25T20:23Z/882e
- date: 2026-12-25
- severity: minor
- status: open
- locus: Whole page
- claim: In the U.S. it is governed by ASOP No. 41 … A report is required when findings are meant to be relied on
- evidence: The Canadian syllabus line asks for the standards on communications to plan sponsors. Those are CIA Standards of Practice 1700 (external, internal and oral reports, summary reports) and 3260 (pension funding reports). The page names neither.
- source_rank: 1
- proposed_action: Add a short Canadian section built from 1710 to 1740 and 3260, or link the syllabus line to a page that has it.
- applied: false
- fingerprint: 123b7fc3b0ca

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-chk-f1ret
- run_id: 2026-12-25T20:23Z/882e
- date: 2026-12-25
- status_set: verified
- confidence: high
- checks_run: The American text is right. The Canadian standard is missing: see the finding. Every worked figure was recomputed in code and agrees.
- sources_checked: ASOP No. 41, Actuarial Communications (December 2010), 2.1, 2.2, 3.2 to 3.4, sha256:7b3cb1144736290c1a53075f869c8b6514af8c5c24008798e1449a6d9dce1999 — https://www.actuarialstandardsboard.org/wp-content/uploads/2014/02/asop041_120.pdf; CIA, Standards of Practice (revised April 1, 2026), 1700, sha256:cc9fedc79c4d758a081d75d157071edef0b26dbcdc7968fe12b7700179344a6c — https://www.cia-ica.ca/publications/226011e/

## [F-001/R] Correction checked
- entry_type: resolution
- author: agent:validate-chk-f1ret-b
- run_id: 2026-12-24T04:45Z/9109
- date: 2026-12-25
- resolves: F-001
- status: resolved
- note: "Reports in Canada" read in full against 1120.26, 1710.01, 1720.02 to 1720.04, 3260.01, 3260.02, 3260.07 and 3260.15. Every item is in the paragraph it cites. The discount rate line says "most registered plans", which covers the exceptions in 3260.07.

## [F-002] The four opinions need not close the report
- entry_type: finding
- author: agent:validate-chk-f1ret-b
- run_id: 2026-12-24T04:45Z/9109
- date: 2026-12-25
- severity: nit
- status: open
- locus: Reports in Canada, last paragraph
- claim: It ends with four statements of opinion
- evidence: Paragraph 3260.15 asks for the four statements in one section and in that order. It does not say where in the report the section goes.
- source_rank: 1
- proposed_action: Write "It also gives four statements of opinion, together and in a set order".
- applied: false
- fingerprint: 6b9c8fd12eac

## [C-002] Validation pass — verified
- entry_type: comment
- author: agent:validate-chk-f1ret-b
- run_id: 2026-12-24T04:45Z/9109
- date: 2026-12-25
- status_set: verified
- confidence: high
- checks_run: Recheck by a second agent of the new section, "Reports in Canada", against the CIA Standards of Practice. The rest is unchanged since the last pass.
- sources_checked: ASOP No. 41, Actuarial Communications (December 2010), 2.1, 2.2, 3.2 to 3.4, sha256:7b3cb1144736290c1a53075f869c8b6514af8c5c24008798e1449a6d9dce1999 — https://www.actuarialstandardsboard.org/wp-content/uploads/2014/02/asop041_120.pdf; CIA, Standards of Practice (revised April 1, 2026), 1120.26, 1700 and 3260, sha256:cc9fedc79c4d758a081d75d157071edef0b26dbcdc7968fe12b7700179344a6c — https://www.cia-ica.ca/publications/226011e/
