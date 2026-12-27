---
target: questions/exam-f3fie/cia-f3fie-2025s-q4.md
created: 2026-12-26
---

## [F-001] Ten simulations are shown twice
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-26T01:09Z/5192
- date: 2026-12-26
- severity: nit
- status: open
- locus: part a, table from the worksheet
- claim: Part (a) shows simulations 1 to 10 again, after the question's own table has shown them.
- evidence: The paper (p.8 onward) prints the table once, with rows 1 to 10 and 9,991 to 10,000. The worksheet rows added to part (a) are the same first ten rows and add nothing.
- source_rank: 1
- proposed_action: Remove the second table and keep a line saying the 10,000 simulations are in the CIA's worksheet.
- applied: false
- fingerprint: 4d9c777ec4a4

## [C-001] Full data in the CIA's worksheet
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-26T01:09Z/5192
- date: 2026-12-26
- locus: data
- note: The paper prints 20 of the 10,000 simulations. The rest are in the CIA's Excel answer sheet, tab "F3FIE 4a", and are not on this page.

## [C-002] Validation pass — in_review
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-26T01:09Z/5192
- date: 2026-12-26
- status_set: in_review
- checks_run: every word, number, table cell, formula and picture read against the rendered pages; word-by-word diff of the English text; part letters and points; exam objective, topic and concept links; tables compared with the CIA's answer sheet by script
- sources_checked: CIA FCIA Exam 3-FIE, May 2025, question paper and Excel answer sheet (zip), Question 4, pp.8–9 — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=819199&fid=819201 (sha256 b4923e8318829e651fdfc1ee3dbbd38cf210053ad1f77aa70206c955ea51ef2c)
- note: The question's words and figures match the paper. The layout issue recorded above is still to be fixed.

## [F-001/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-26T01:19Z/7372
- date: 2026-12-26
- resolves: F-001
- status: resolved
- note: The second table is gone. The page says all 10,000 rows are on the CIA's worksheet, which holds simulations 1 to 10,000.

## [C-003] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-26T01:19Z/7372
- date: 2026-12-26
- status_set: verified
- confidence: high
- checks_run: every word, number, table cell, formula and picture read against the rendered pages; word-by-word diff of the English text; part letters and points; exam objective, topic and concept links; tables compared with the CIA's answer sheet by script; the changed lines read again against the paper
- sources_checked: CIA FCIA Exam 3-FIE, May 2025, question paper and Excel answer sheet (zip), Question 4, pp.8–9 — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=819199&fid=819201 (sha256 b4923e8318829e651fdfc1ee3dbbd38cf210053ad1f77aa70206c955ea51ef2c)
- note: Checked again after the layout fix. The question's words and figures are the CIA's, whole and exact.
