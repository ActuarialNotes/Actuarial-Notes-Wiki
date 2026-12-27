---
target: questions/exam-f2fie/cia-f2fie-2025f-q11.md
created: 2026-12-25
---

## [F-001] The last table in the question has lost its layout
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-25T21:02Z/ff7a
- date: 2026-12-25
- severity: minor
- status: open
- locus: question text, last table
- claim: The row names are printed as loose lines, and the figures stand in separate pieces under them.
- evidence: The paper (p.20) prints one table with a row for each item and a column for each quarter.
- source_rank: 1
- proposed_action: Set it as one table with a first column of row names and one column a quarter, from 2025 Q2 back to 2024 Q1.
- applied: false
- fingerprint: f50bfc935bb8

## [F-002] The answer's table is in pieces
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-25T21:02Z/ff7a
- date: 2026-12-25
- severity: minor
- status: open
- locus: part b, participant's answer
- claim: The calculation is split into three tables, the row Base solvency buffer 31,240 is a line of text, and one label is spread over three rows.
- evidence: The CIA's workbook has one block of cells for the calculation.
- source_rank: 1
- proposed_action: Put the pieces in one table with one heading row, and join the label for participating products into one cell.
- applied: false
- fingerprint: f8501f019308

## [F-003] Part (i) comes after part (ii)
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-25T21:02Z/ff7a
- date: 2026-12-25
- severity: nit
- status: open
- locus: part b, answer
- claim: Our solution to (i) is printed below the participant's answer to (ii).
- evidence: The CIA left (i) unanswered.
- source_rank: 2
- proposed_action: Print (i) first if the converter allows it.
- applied: false
- fingerprint: 578775c0aed2

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-25T21:02Z/ff7a
- date: 2026-12-25
- status_set: verified
- confidence: high
- checks_run: The question and sample answers were compared with the CIA's paper and sample solutions. Every calculation was reworked in code. The solution to part b(i) and the note under part b(ii) were checked and are correct.
- sources_checked: CIA, Exam F2FIE, Fall 2025: exam paper p.20; sample solutions p.16; sample solutions workbook, sha256:f1c3f0c544d147c2e64ca20247bf091aa5833eb51084bac81ec8f069178e2afb — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=837781&fid=837782; Life Insurance Capital Adequacy Test (2025) – Chapter 1 Overview and General Requirements - Office of the Superintendent of Financial Institutions, sections 1.1.1 and 1.2, sha256:901e740a15c357e16cbcd20b6b113bf9b8d74c5f14c5ab4b9174f6f4f454c75f — https://www.osfi-bsif.gc.ca/en/guidance/guidance-library/life-insurance-capital-adequacy-test-2025-chapter-1-overview-general-requirements

## [F-001/R] Correction applied
- entry_type: resolution
- author: agent:validate-chk-f2fie-b
- run_id: 2026-12-25T22:25Z/07b4
- date: 2026-12-25
- resolves: F-001
- status: resolved
- note: The table has its layout back and matches pages 20 and 21.

## [F-002/R] Correction applied
- entry_type: resolution
- author: agent:validate-chk-f2fie-b
- run_id: 2026-12-25T22:25Z/07b4
- date: 2026-12-25
- resolves: F-002
- status: resolved
- note: The answer is one table with row names, and its figures match the workbook.

## [F-003/R] Correction applied
- entry_type: resolution
- author: agent:validate-chk-f2fie-b
- run_id: 2026-12-25T22:25Z/07b4
- date: 2026-12-25
- resolves: F-003
- status: resolved
- note: Part (i) comes before part (ii).

## [C-002] Validation pass — verified
- entry_type: comment
- author: agent:validate-chk-f2fie-b
- run_id: 2026-12-25T22:25Z/07b4
- date: 2026-12-25
- status_set: verified
- confidence: high
- checks_run: Recheck by an agent that had no part in writing the file or in the first check. The question and answers were compared with the paper's pages, the sample solutions and the workbook. The ratios and the $406 million were recalculated.
- sources_checked: CIA, Exam F2FIE, Fall 2025: exam paper p.20; sample solutions p.16; sample solutions workbook, sha256:f1c3f0c544d147c2e64ca20247bf091aa5833eb51084bac81ec8f069178e2afb — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=837781&fid=837782; Life Insurance Capital Adequacy Test (2025) – Chapter 1 Overview and General Requirements - Office of the Superintendent of Financial Institutions, sections 1.1.1 and 1.2, sha256:901e740a15c357e16cbcd20b6b113bf9b8d74c5f14c5ab4b9174f6f4f454c75f — https://www.osfi-bsif.gc.ca/en/guidance/guidance-library/life-insurance-capital-adequacy-test-2025-chapter-1-overview-general-requirements
