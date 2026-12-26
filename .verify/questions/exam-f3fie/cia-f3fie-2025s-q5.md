---
target: questions/exam-f3fie/cia-f3fie-2025s-q5.md
created: 2026-12-26
---

## [F-001] Three tables are repeated in part a
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-26T01:09Z/5192
- date: 2026-12-26
- severity: minor
- status: open
- locus: part a, tables from the worksheet
- claim: Part (a) repeats the two term structures and the key rate durations. The first copy has no caption, and the third has its title as the heading row above a second heading row.
- evidence: The paper (p.10) prints the three tables once, in the set-up, where this page already shows them as pictures. The worksheet's copies hold the same figures.
- source_rank: 1
- proposed_action: Remove the three copies from part (a), or use them in place of the pictures with their captions and heading rows restored.
- applied: false
- fingerprint: 1068033b2753

## [F-002] Scenario table repeated without its headings
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-26T01:09Z/5192
- date: 2026-12-26
- severity: minor
- status: open
- locus: part c, table from the worksheet
- claim: The table after the question in part (c) has no heading row, and scenario 1 is set as the heading.
- evidence: The paper (p.11) prints the ten scenarios once, under Scenario and the terms 3 months to 30 years, and this page already shows that table as a picture above the question. The worksheet, tab "F3FIE 5c", has the same heading row.
- source_rank: 1
- proposed_action: Remove the second table, or use it in place of the picture with its heading row restored.
- applied: false
- fingerprint: 46e16345f8b2

## [C-001] Validation pass — in_review
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-26T01:09Z/5192
- date: 2026-12-26
- status_set: in_review
- checks_run: every word, number, table cell, formula and picture read against the rendered pages; word-by-word diff of the English text; part letters and points; exam objective, topic and concept links; tables compared with the CIA's answer sheet by script
- sources_checked: CIA FCIA Exam 3-FIE, May 2025, question paper and Excel answer sheet (zip), Question 5, pp.10–11 — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=819199&fid=819201 (sha256 b4923e8318829e651fdfc1ee3dbbd38cf210053ad1f77aa70206c955ea51ef2c)
- note: The question's words and figures match the paper. The layout issue recorded above is still to be fixed.

## [F-001/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-26T01:19Z/7372
- date: 2026-12-26
- resolves: F-001
- status: resolved
- note: The three copies are gone from part (a); the set-up still shows the tables with their captions, as on p.10.

## [F-002/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-26T01:19Z/7372
- date: 2026-12-26
- resolves: F-002
- status: resolved
- note: The second scenario table is gone; the picture above the question still shows all ten scenarios with their headings, as on p.11.

## [C-002] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-26T01:19Z/7372
- date: 2026-12-26
- status_set: verified
- confidence: high
- checks_run: every word, number, table cell, formula and picture read against the rendered pages; word-by-word diff of the English text; part letters and points; exam objective, topic and concept links; tables compared with the CIA's answer sheet by script; the changed lines read again against the paper
- sources_checked: CIA FCIA Exam 3-FIE, May 2025, question paper and Excel answer sheet (zip), Question 5, pp.10–11 — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=819199&fid=819201 (sha256 b4923e8318829e651fdfc1ee3dbbd38cf210053ad1f77aa70206c955ea51ef2c)
- note: Checked again after the layout fix. The question's words and figures are the CIA's, whole and exact.
