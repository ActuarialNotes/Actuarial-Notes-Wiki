---
target: questions/exam-f2fie/cia-f2fie-2025f-q3.md
created: 2026-12-25
---

## [F-001] The solution to part c gives the wrong length of time
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-25T21:02Z/ff7a
- date: 2026-12-25
- severity: minor
- status: open
- locus: part c, Did it add value?
- claim: The selection return should be reliably above zero over the 36 months.
- evidence: The 36 months belong to Table A, the style weights. The performance figures in Table B cover January 2023 to December 2024, which is 24 months.
- source_rank: 1
- proposed_action: Change over the 36 months to over the 24 months that Table B covers.
- applied: false
- fingerprint: 14aa1a2475c9

## [F-002] Workbook labels printed in the answer
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-25T21:02Z/ff7a
- date: 2026-12-25
- severity: nit
- status: open
- locus: part a, end of the answer
- claim: The answer to part a ends with F2FIE Question 3 (8 points) and Table A: Returns-based style analysis results.
- evidence: Both lines are headings in the CIA's workbook and aren't part of the participant's answer.
- source_rank: 1
- proposed_action: Delete the two lines.
- applied: false
- fingerprint: e595f02f02cd

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-25T21:02Z/ff7a
- date: 2026-12-25
- status_set: verified
- confidence: high
- checks_run: The question and sample answers were compared with the CIA's paper and sample solutions. Every calculation was reworked in code. The solutions to parts c and d written by Actuarial Notes were checked.
- sources_checked: CIA, Exam F2FIE, Fall 2025: exam paper p.6-7; sample solutions p.7; sample solutions workbook, sha256:f1c3f0c544d147c2e64ca20247bf091aa5833eb51084bac81ec8f069178e2afb — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=837781&fid=837782; Asset Allocation: Management Style and Performance Measurement, sections on mutual fund styles and performance measurement, sha256:3f82fa85b9e0cf9f13877d4ab87eae0cf7d6efe3e47853e635b820831a676286 — https://web.stanford.edu/~wfsharpe/art/sa/sa.htm

## [F-001/R] Correction applied
- entry_type: resolution
- author: agent:validate-chk-f2fie-b
- run_id: 2026-12-25T22:25Z/07b4
- date: 2026-12-25
- resolves: F-001
- status: resolved
- note: The solution now says two years, the period Table B covers.

## [F-002/R] Correction applied
- entry_type: resolution
- author: agent:validate-chk-f2fie-b
- run_id: 2026-12-25T22:25Z/07b4
- date: 2026-12-25
- resolves: F-002
- status: resolved
- note: The stray workbook headings are gone. Tables A to C match pages 6 and 7.

## [C-002] Validation pass — verified
- entry_type: comment
- author: agent:validate-chk-f2fie-b
- run_id: 2026-12-25T22:25Z/07b4
- date: 2026-12-25
- status_set: verified
- confidence: high
- checks_run: Recheck by an agent that had no part in writing the file or in the first check. The question and answers were compared with the paper's pages, the sample solutions and the workbook.
- sources_checked: CIA, Exam F2FIE, Fall 2025: exam paper p.6-7; sample solutions p.7; sample solutions workbook, sha256:f1c3f0c544d147c2e64ca20247bf091aa5833eb51084bac81ec8f069178e2afb — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=837781&fid=837782; Asset Allocation: Management Style and Performance Measurement, sections on mutual fund styles and performance measurement, sha256:3f82fa85b9e0cf9f13877d4ab87eae0cf7d6efe3e47853e635b820831a676286 — https://web.stanford.edu/~wfsharpe/art/sa/sa.htm
