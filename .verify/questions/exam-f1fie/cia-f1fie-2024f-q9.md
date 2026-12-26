---
target: questions/exam-f1fie/cia-f1fie-2024f-q9.md
created: 2026-12-26
---

## [F-001] Stray line above the hint
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-26T01:09Z/5192
- date: 2026-12-26
- severity: minor
- status: open
- locus: part d, above the picture
- claim: A line reading "-(YTM )(T )" stands on its own above the hint picture.
- evidence: The paper (p.16) prints -(YTM)(T) only as the exponent of the hint's formula, D0 = Fe^-(YTM)(T), which the picture already shows. Nothing is printed on a line of its own.
- source_rank: 1
- proposed_action: Remove the line.
- applied: false
- fingerprint: b7e1a034054f

## [C-001] Validation pass — in_review
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-26T01:09Z/5192
- date: 2026-12-26
- status_set: in_review
- checks_run: every word, number, table cell, formula and picture read against the rendered pages; word-by-word diff of the English text; part letters and points; exam objective, topic and concept links
- sources_checked: CIA FCIA Exam 1-FIE, October 2024, question paper, Question 9, pp.15–16 — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=617000&fid=617001 (sha256 dfe0d448a7811e409ba23965761defdd9d045772c54b49c396f88f41dc4713c6)
- note: The question's words and figures match the paper. The layout issue recorded above is still to be fixed.

## [F-001/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-26T01:19Z/7372
- date: 2026-12-26
- resolves: F-001
- status: resolved
- note: The stray line is gone; the hint picture still shows the formula as the paper prints it on p.16.

## [C-002] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-26T01:19Z/7372
- date: 2026-12-26
- status_set: verified
- confidence: high
- checks_run: every word, number, table cell, formula and picture read against the rendered pages; word-by-word diff of the English text; part letters and points; exam objective, topic and concept links; the changed lines read again against the paper
- sources_checked: CIA FCIA Exam 1-FIE, October 2024, question paper, Question 9, pp.15–16 — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=617000&fid=617001 (sha256 dfe0d448a7811e409ba23965761defdd9d045772c54b49c396f88f41dc4713c6)
- note: Checked again after the layout fix. The question's words and figures are the CIA's, whole and exact.
