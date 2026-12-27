---
target: questions/exam-f3ila/cia-f3ila-2025s-q4.md
created: 2026-12-24
---

## [F-001] An error in the published answer
- entry_type: finding
- author: agent:validate-chk-f3ila
- run_id: 2026-12-24T03:30Z/88af
- date: 2026-12-24
- severity: major
- status: open
- locus: Part c, answer
- claim: The published answer says that only product B adds economic value.
- evidence: Reworked from the 10,000 simulations in the CIA's workbook. The answer allocates each product its stand-alone CTE, and those amounts add up to 5,307,621, not 4,792,016. Under the co-CTE method in the question, the economic value is -17,424 for A, 76,604 for B and 10,573 for C, so B and C both add value.
- source_rank: 1
- proposed_action: Say so in a note under the answer. The answer itself stays as published.
- applied: true
- fingerprint: 5b6885281630

## [F-001/R] Correction applied
- entry_type: resolution
- author: agent:validate-chk-f3ila
- run_id: 2026-12-24T03:30Z/88af
- date: 2026-12-24
- resolves: F-001
- status: resolved
- note: A note under the answer now gives the correction.

## [F-002] Only the first simulations are shown
- entry_type: finding
- author: agent:validate-chk-f3ila
- run_id: 2026-12-24T03:30Z/88af
- date: 2026-12-24
- severity: minor
- status: open
- locus: table of simulations
- claim: The page shows the first 31 of the 10,000 simulations and does not say that the rest are missing.
- evidence: The CIA's workbook holds 10,000 rows. Parts a and c can't be worked from the 31 shown.
- source_rank: 1
- proposed_action: Say that the table is an extract and link to the CIA's workbook.
- applied: false
- fingerprint: eda25c8d345b

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-chk-f3ila
- run_id: 2026-12-24T03:30Z/88af
- date: 2026-12-24
- status_set: verified
- confidence: high
- checks_run: Question and answers compared with the published paper; the English translation read against the French; every calculation in the answers reworked in code.
- sources_checked: CIA, F3ILA Exam (April 2025), question 4, sha256:ccb39fc544c0db4b2ceba65dd765f9fab55dff260eac3b1fbb8101a706650fb5 (CIA paper archive sha256:917fffafc17fb55c7b3048af239b20fe557064252cb5500047f9f44035966577) — https://www.cia-ica.ca/publications/226019e/; CIA, April 2025 F3ILA Sample Solutions, question 4, sha256:1ae1c1fee3fa810d1b33c9e48528a6e4c339fb6ed80aa111807e8480b82d1a9e (CIA paper archive sha256:917fffafc17fb55c7b3048af239b20fe557064252cb5500047f9f44035966577) — https://www.cia-ica.ca/publications/226019e/

## [C-002] Where the simulations are printed
- entry_type: comment
- author: agent:validate-chk-f3ila2
- run_id: 2026-12-24T03:37Z/1c9b
- date: 2026-12-24
- note: On F-002: the published paper prints ten rows, simulations 1 to 5 and 9,996 to 10,000, and says that all the numbers are in the spreadsheet. The second table here, simulations 1 to 31, comes from the CIA's answer workbook, which holds all 10,000.

## [C-003] Validation pass — verified
- entry_type: comment
- author: agent:validate-chk-f3ila2
- run_id: 2026-12-24T03:37Z/1c9b
- date: 2026-12-24
- status_set: verified
- confidence: high
- checks_run: Second agent's check. The stand-alone CTE, the co-CTE, the returns and the economic values were computed from all 10,000 simulations in the CIA's workbook before the note was read. Every figure in the note agrees. B and C both add value, and still do if the tail is taken as 99 or 101 simulations.
- sources_checked: CIA Exam F3ILA April 2025 paper, Q4, sha256:ccb39fc544c0db4b2ceba65dd765f9fab55dff260eac3b1fbb8101a706650fb5 — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=715114&fid=715116#member=F3ILA%20Exam.pdf; CIA April 2025 F3ILA sample solutions, Q4, sha256:1ae1c1fee3fa810d1b33c9e48528a6e4c339fb6ed80aa111807e8480b82d1a9e — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=715114&fid=715116#member=April%202025%20F3ILA%20Sample%20Solutions.pdf; CIA F3ILA sample solutions workbook, tabs for Q4, sha256:708e69259ea179bbb7eae8b35af22b8367f71d26564ec9bfc13b8d39d0e5cf9f — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=715114&fid=715116#member=F3ILA%20Sample%20Solutions.xlsx; CIA F3ILA answer sheet workbook, sheet F3ILA 4.c (all 10,000 simulations), sha256:e30f4d9ea57fceba41dfd09abf33a8d118cefd6b6440334b63cb1f4e8301f4b3 — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=715114&fid=715116#member=MemberID-F3ILA-Answer%20Sheet.xlsx

## [F-002/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-24T03:47Z/4d81
- date: 2026-12-24
- resolves: F-002
- status: resolved
- note: The table now says that it shows the first 10 of the 10,000 rows on the CIA's worksheet. The ten rows and the count of 10,000 agree with the worksheet.

## [C-004] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-24T03:47Z/4d81
- date: 2026-12-24
- status_set: verified
- confidence: high
- checks_run: The table of simulations and its caption compared with the CIA's worksheet. Nothing else in the question has changed since the last check except a repeated heading that was removed.
- sources_checked: CIA Exam F3ILA April 2025 paper, Q4, sha256:ccb39fc544c0db4b2ceba65dd765f9fab55dff260eac3b1fbb8101a706650fb5 — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=715114&fid=715116#member=F3ILA%20Exam.pdf; CIA April 2025 F3ILA sample solutions, Q4, sha256:1ae1c1fee3fa810d1b33c9e48528a6e4c339fb6ed80aa111807e8480b82d1a9e — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=715114&fid=715116#member=April%202025%20F3ILA%20Sample%20Solutions.pdf; CIA F3ILA sample solutions workbook, tabs for Q4, sha256:708e69259ea179bbb7eae8b35af22b8367f71d26564ec9bfc13b8d39d0e5cf9f — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=715114&fid=715116#member=F3ILA%20Sample%20Solutions.xlsx; CIA F3ILA answer sheet workbook, sheet F3ILA 4.c (all 10,000 simulations), sha256:e30f4d9ea57fceba41dfd09abf33a8d118cefd6b6440334b63cb1f4e8301f4b3 — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=715114&fid=715116#member=MemberID-F3ILA-Answer%20Sheet.xlsx
