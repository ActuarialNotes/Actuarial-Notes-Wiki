---
target: questions/exam-f1ret/cia-f1ret-2025s-q9.md
created: 2026-12-25
---

## [F-001] Table 1 runs four rows into its header
- entry_type: finding
- author: agent:validate-chk-f1ret
- run_id: 2026-12-25T20:23Z/882e
- date: 2026-12-25
- severity: nit
- status: open
- locus: Stem, Table 1
- claim: Table 1: Plan information Valuation date Types of valuation performed …
- evidence: In the booklet these are separate rows: valuation date, types of valuation, and report of the auditor.
- source_rank: 1
- proposed_action: Split the header back into rows.
- applied: false
- fingerprint: 181ce418c7aa

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-chk-f1ret
- run_id: 2026-12-25T20:23Z/882e
- date: 2026-12-25
- status_set: verified
- confidence: high
- checks_run: The note on (d) is right: 1440 deals with data that can't be made sufficient and reliable, and 3260.18 with describing the assumptions used. The answer to (e) agrees with section 11.2. In (b) the answer doesn't mention that past average returns were used for a forward-looking rate; it's incomplete rather than wrong. Every figure printed in the CIA files was matched to them; only our own additions differ.
- sources_checked: CIA, Exam FCIA-1: Retirement benefits, June 2025, exam booklet, Q9, sha256:dcd42a5b3a9a579c1dfe8d0ea3d587de4a49f456f243a48b6f85abca0375666f — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=816605&fid=816608#member=June%202025%20F1RET%20Exam.pdf; CIA, F1RET June 2025 sample solutions (written), Q9, sha256:9b6c91da2f740eb055b28ead784655add280dd8679e67b080464725c207dbae0 — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=816605&fid=816608#member=June%202025%20F1RET%20Sample%20Solutions.pdf; CIA, Standards of Practice (revised April 1, 2026), subsection 1440 and paragraph 3260.18, sha256:cc9fedc79c4d758a081d75d157071edef0b26dbcdc7968fe12b7700179344a6c — https://www.cia-ica.ca/publications/226011e/; Ontario, R.R.O. 1990, Regulation 909, section 11.2, sha256:823c0c4c44d8b10b45c193e924bfad19417c12554c05c37dc77fd3b280c84391 — https://www.ontario.ca/laws/docs/900909_e.doc

## [F-001/R] Correction checked
- entry_type: resolution
- author: agent:validate-chk-f1ret-b
- run_id: 2026-12-24T04:45Z/9109
- date: 2026-12-25
- resolves: F-001
- status: resolved
- note: Table 1 now has the eight rows of the booklet, p. 23.

## [C-002] Validation pass — verified
- entry_type: comment
- author: agent:validate-chk-f1ret-b
- run_id: 2026-12-24T04:45Z/9109
- date: 2026-12-25
- status_set: verified
- confidence: high
- checks_run: Recheck by a second agent of Table 1 against an image of the booklet, p. 23. The rest is unchanged since the last pass.
- sources_checked: CIA, Exam FCIA-1: Retirement benefits, June 2025, exam booklet, Q9, sha256:dcd42a5b3a9a579c1dfe8d0ea3d587de4a49f456f243a48b6f85abca0375666f — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=816605&fid=816608#member=June%202025%20F1RET%20Exam.pdf; CIA, F1RET June 2025 sample solutions (written), Q9, sha256:9b6c91da2f740eb055b28ead784655add280dd8679e67b080464725c207dbae0 — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=816605&fid=816608#member=June%202025%20F1RET%20Sample%20Solutions.pdf; CIA, Standards of Practice (revised April 1, 2026), subsection 1440 and paragraph 3260.18, sha256:cc9fedc79c4d758a081d75d157071edef0b26dbcdc7968fe12b7700179344a6c — https://www.cia-ica.ca/publications/226011e/; Ontario, R.R.O. 1990, Regulation 909, section 11.2, sha256:823c0c4c44d8b10b45c193e924bfad19417c12554c05c37dc77fd3b280c84391 — https://www.ontario.ca/laws/docs/900909_e.doc
