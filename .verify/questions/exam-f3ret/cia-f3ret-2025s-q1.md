---
target: questions/exam-f3ret/cia-f3ret-2025s-q1.md
created: 2026-12-24
---

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-chk-f3ret
- run_id: 2026-12-24T04:32Z/d8da
- date: 2026-12-24
- status_set: verified
- confidence: high
- checks_run: Every part worked before the answer was read. Stem, published answers and tables compared by script with the PDFs and workbook; French originals read beside the translations. The error note on 1e recomputed: beta 1.11, 9.57%.
- sources_checked: CIA, April 2025 F3RET exam, sample solutions and workbook (zip), sha256:694e6fc1ebae4ad9914b58ae9a7563b59a6298d5924bd04fe4e452aa3567d43d — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=816706&fid=816707

## [F-001] The published 1c answers only part of the question
- entry_type: finding
- author: agent:validate-chk-f3ret
- run_id: 2026-12-24T04:32Z/d8da
- date: 2026-12-24
- severity: minor
- status: open
- locus: Part c
- claim: published sample answer to 1c
- evidence: The part asks for a plot and a comment on the two stocks. The published answer has neither. The converter dropped nothing.
- source_rank: 1
- proposed_action: Add a note that says what is missing: the capital market line holds efficient portfolios only, and the single stocks lie below it but can lie on the security market line.
- applied: false
- fingerprint: fed41babe8d4

## [F-001/R] Correction applied
- entry_type: resolution
- author: agent:validate-chk-f3ret2
- run_id: 2026-12-24T04:48Z/8788
- date: 2026-12-24
- resolves: F-001
- status: resolved
- note: The note places both portfolios on the security market line from the published CAPM returns and says why the CML needs the standard deviations. Re-derived from the paper: expected 10% and 12.5% against 13% and 9%.

## [C-002] Validation pass — verified
- entry_type: comment
- author: agent:validate-chk-f3ret2
- run_id: 2026-12-24T04:48Z/8788
- date: 2026-12-24
- status_set: verified
- confidence: high
- checks_run: Worked each part from the paper before reading our note; arithmetic recomputed; answers compared with the paper and sample solutions
- sources_checked: CIA, April 2025 F3RET exam, sample solutions and workbook (zip), sha256:694e6fc1ebae4ad9914b58ae9a7563b59a6298d5924bd04fe4e452aa3567d43d — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=816706&fid=816707

## [C-003] Validation pass — verified
- entry_type: comment
- author: agent:validate-chk-6u-us2
- run_id: 2026-12-25T23:14Z/74ed
- date: 2026-12-25
- status_set: verified
- confidence: high
- checks_run: Recheck of the figures corrected in the answer's tables. Each changed row was matched to its row in the CIA's sample solutions workbook, and every changed cell was formatted again from its stored value and number format by separate code. The rest of the file was compared with the version last checked.
- sources_checked: CIA, April 2025 F3RET exam, sample solutions and workbook (zip), sha256:694e6fc1ebae4ad9914b58ae9a7563b59a6298d5924bd04fe4e452aa3567d43d — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=816706&fid=816707; CIA, sample solutions workbook, sha256:8f37d50b9fee6e51861e0d6e0026d3e1946fb6b89d23bbd9e3e9fd8fdc776357 — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=816706&fid=816707#member=F3RET%20Sample%20Solutions.xlsx
- note: Every changed figure agrees with the workbook, and nothing else in the text changed.
