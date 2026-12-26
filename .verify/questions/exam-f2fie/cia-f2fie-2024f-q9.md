---
target: questions/exam-f2fie/cia-f2fie-2024f-q9.md
created: 2026-12-26
---

## [F-001] Model name and its equation run together
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-26T01:09Z/5192
- date: 2026-12-26
- severity: nit
- status: open
- locus: stem, the two interest rate models
- claim: "Vasicek model" and its equation are on one line as plain text.
- evidence: The paper (p.21) prints "Vasicek model" as an underlined heading with the equation on the next line, the way "CIR model" is set here.
- source_rank: 1
- proposed_action: Put the equation on its own line.
- applied: false
- fingerprint: 4481faa0c846

## [C-001] Validation pass — in_review
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-26T01:09Z/5192
- date: 2026-12-26
- status_set: in_review
- checks_run: every word, number, table cell, formula and picture read against the rendered pages; word-by-word diff of the English text; part letters and points; exam objective, topic and concept links; tables compared with the CIA's workbook by script
- sources_checked: CIA FCIA Exam 2-FIE, December 2024, question paper, Question 9, pp.21–22 — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=617050&fid=617051 (sha256 b816daf305d6d05f4f64cb41d11432dffb18fa12a036154e366bac53ae815d17); CIA FCIA Exam 2-FIE, December 2024, Excel files, Question 9 — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=628807&fid=628808 (sha256 4927af6a7f6682175061ad7aabe5476ff02551bf9e5a3960e2494b9d1c4622ca)
- note: The question's words and figures match the paper. The layout issue recorded above is still to be fixed.

## [F-001/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-26T01:19Z/7372
- date: 2026-12-26
- resolves: F-001
- status: resolved
- note: "Vasicek model" now stands on its own line with its equation below, as on p.21.

## [C-002] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-26T01:19Z/7372
- date: 2026-12-26
- status_set: verified
- confidence: high
- checks_run: every word, number, table cell, formula and picture read against the rendered pages; word-by-word diff of the English text; part letters and points; exam objective, topic and concept links; tables compared with the CIA's workbook by script; the changed lines read again against the paper
- sources_checked: CIA FCIA Exam 2-FIE, December 2024, question paper, Question 9, pp.21–22 — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=617050&fid=617051 (sha256 b816daf305d6d05f4f64cb41d11432dffb18fa12a036154e366bac53ae815d17); CIA FCIA Exam 2-FIE, December 2024, Excel files, Question 9 — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=628807&fid=628808 (sha256 4927af6a7f6682175061ad7aabe5476ff02551bf9e5a3960e2494b9d1c4622ca)
- note: Checked again after the layout fix. The question's words and figures are the CIA's, whole and exact.
