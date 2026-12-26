---
target: questions/exam-f1fie/cia-f1fie-2024f-q10.md
created: 2026-12-26
---

## [F-001] Rows of both option tables have lost their label
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-26T01:09Z/5192
- date: 2026-12-26
- severity: minor
- status: open
- locus: stem, call and put price tables
- claim: The rows 620 to 580 of both tables carry no label; only the columns are named, as "Stock price (S)".
- evidence: The paper (p.17) prints "Exercise price (K)" down the left side of both tables, beside the rows 620, 610, 600, 590 and 580. All 50 prices match the paper.
- source_rank: 1
- proposed_action: Add the label "Exercise price (K)" to the rows of both tables.
- applied: false
- fingerprint: 6b15a3af63ab

## [C-001] Figure confirmed as printed
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-26T01:09Z/5192
- date: 2026-12-26
- locus: put price table
- note: The put price of 56.23 at a stock price of 600 and an exercise price of 590 is as the CIA printed it.

## [C-002] Validation pass — in_review
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-26T01:09Z/5192
- date: 2026-12-26
- status_set: in_review
- checks_run: every word, number, table cell, formula and picture read against the rendered pages; word-by-word diff of the English text; part letters and points; exam objective, topic and concept links
- sources_checked: CIA FCIA Exam 1-FIE, October 2024, question paper, Question 10, pp.17–18 — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=617000&fid=617001 (sha256 dfe0d448a7811e409ba23965761defdd9d045772c54b49c396f88f41dc4713c6)
- note: The question's words and figures match the paper. The layout issue recorded above is still to be fixed.

## [F-001/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-26T01:19Z/7372
- date: 2026-12-26
- resolves: F-001
- status: resolved
- note: Both tables now carry "Exercise price (K)" beside the rows, as on p.17, and all 50 prices still match.

## [C-003] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-26T01:19Z/7372
- date: 2026-12-26
- status_set: verified
- confidence: high
- checks_run: every word, number, table cell, formula and picture read against the rendered pages; word-by-word diff of the English text; part letters and points; exam objective, topic and concept links; the changed lines read again against the paper
- sources_checked: CIA FCIA Exam 1-FIE, October 2024, question paper, Question 10, pp.17–18 — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=617000&fid=617001 (sha256 dfe0d448a7811e409ba23965761defdd9d045772c54b49c396f88f41dc4713c6)
- note: Checked again after the layout fix. The question's words and figures are the CIA's, whole and exact.
