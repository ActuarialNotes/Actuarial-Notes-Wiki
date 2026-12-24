---
target: questions/exam-f3ret/cia-f3ret-2025s-q7.md
created: 2026-12-24
---

## [C-001] Validation pass — in_review
- entry_type: comment
- author: agent:validate-chk-f3ret
- run_id: 2026-12-24T04:32Z/d8da
- date: 2026-12-24
- status_set: in_review
- checks_run: Every part worked before the answer was read. Stem, published answers and tables compared by script with the PDFs and workbook; French originals read beside the translations. 7b (5.138, 17.800, 6.84, 5.74, 7.18) and 7c's proof and counterexample recomputed and right. 7a is wrong as published and carries no note.
- sources_checked: CIA, April 2025 F3RET exam, sample solutions and workbook (zip), sha256:694e6fc1ebae4ad9914b58ae9a7563b59a6298d5924bd04fe4e452aa3567d43d — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=816706&fid=816707

## [F-001] The published 7a mixes two duration measures
- entry_type: finding
- author: agent:validate-chk-f3ret
- run_id: 2026-12-24T04:32Z/d8da
- date: 2026-12-24
- severity: major
- status: open
- locus: Part a
- claim: A 95.23%, B 4.77%
- evidence: The weights match the liabilities' modified duration, 2.095, with the assets' maturities, 2 and 4. On Macaulay duration throughout, the liabilities are 2.2205, A is 1.9434 and B is 4, so A is 86.53% ($236.1) and B 13.47% ($36.8), as our solution to 7b uses. With the published weights the surplus is -1.004 at 4% and +0.846 at 8%, so the plan isn't immunized.
- proposed_action: Add an error note on 7a that gives the corrected weights and points to 7b's basis. Someone other than its author should check it.
- applied: false
- fingerprint: e4f95b0a6e4a
