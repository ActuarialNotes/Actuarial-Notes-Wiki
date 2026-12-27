---
target: questions/exam-f3fie/cia-f3fie-2025s-q1.md
created: 2026-12-26
---

## [F-001] A note is set as a table column
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-26T01:09Z/5192
- date: 2026-12-26
- severity: minor
- status: open
- locus: part b, table from the worksheet
- claim: "The positive numbers are losses." is the heading of a third column with nothing in it.
- evidence: In the CIA's Excel answer sheet, tab "F3FIE 1b", the sentence is a note beside the two-column table (Scenario, Portfolio Loss). The ten rows shown match the worksheet.
- source_rank: 1
- proposed_action: Print the sentence as a note under a two-column table.
- applied: false
- fingerprint: f265c76e1a33

## [C-001] Full data in the CIA's worksheet
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-26T01:09Z/5192
- date: 2026-12-26
- locus: data
- note: The 10,000 scenarios are in the CIA's Excel answer sheet, tab "F3FIE 1b"; this page shows the first ten.

## [C-002] Validation pass — in_review
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-26T01:09Z/5192
- date: 2026-12-26
- status_set: in_review
- checks_run: every word, number, table cell, formula and picture read against the rendered pages; word-by-word diff of the English text; part letters and points; exam objective, topic and concept links; tables compared with the CIA's answer sheet by script
- sources_checked: CIA FCIA Exam 3-FIE, May 2025, question paper and Excel answer sheet (zip), Question 1, pp.2–3 — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=819199&fid=819201 (sha256 b4923e8318829e651fdfc1ee3dbbd38cf210053ad1f77aa70206c955ea51ef2c)
- note: The question's words and figures match the paper. The layout issue recorded above is still to be fixed.

## [F-001/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-26T01:19Z/7372
- date: 2026-12-26
- resolves: F-001
- status: resolved
- note: The sentence is now a note under a two-column table, and the ten rows still match the worksheet.

## [C-003] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-26T01:19Z/7372
- date: 2026-12-26
- status_set: verified
- confidence: high
- checks_run: every word, number, table cell, formula and picture read against the rendered pages; word-by-word diff of the English text; part letters and points; exam objective, topic and concept links; tables compared with the CIA's answer sheet by script; the changed lines read again against the paper
- sources_checked: CIA FCIA Exam 3-FIE, May 2025, question paper and Excel answer sheet (zip), Question 1, pp.2–3 — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=819199&fid=819201 (sha256 b4923e8318829e651fdfc1ee3dbbd38cf210053ad1f77aa70206c955ea51ef2c)
- note: Checked again after the layout fix. The question's words and figures are the CIA's, whole and exact.
