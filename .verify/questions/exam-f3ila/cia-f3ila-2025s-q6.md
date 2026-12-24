---
target: questions/exam-f3ila/cia-f3ila-2025s-q6.md
created: 2026-12-24
---

## [F-001] An error in the published answer
- entry_type: finding
- author: agent:validate-chk-f3ila
- run_id: 2026-12-24T03:30Z/88af
- date: 2026-12-24
- severity: minor
- status: open
- locus: Part b, answer
- claim: The published answer divides a dollar amount by the standard deviation of a rate.
- evidence: Reworked in dollars: the standard deviations of the surplus are 18.97, 25.50 and 13.64 and the ratios 0.11, 0.19 and 0.22. The choice of Portfolio B does not change.
- source_rank: 1
- proposed_action: Say so in a note under the answer. The answer itself stays as published.
- applied: true
- fingerprint: 7558e6c85151

## [F-001/R] Correction applied
- entry_type: resolution
- author: agent:validate-chk-f3ila
- run_id: 2026-12-24T03:30Z/88af
- date: 2026-12-24
- resolves: F-001
- status: resolved
- note: A note under the answer now gives the correction.

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-chk-f3ila
- run_id: 2026-12-24T03:30Z/88af
- date: 2026-12-24
- status_set: verified
- confidence: high
- checks_run: Question and answers compared with the published paper; the English translation read against the French; every calculation in the answers reworked in code.
- sources_checked: CIA, F3ILA Exam (April 2025), question 6, sha256:ccb39fc544c0db4b2ceba65dd765f9fab55dff260eac3b1fbb8101a706650fb5 (CIA paper archive sha256:917fffafc17fb55c7b3048af239b20fe557064252cb5500047f9f44035966577) — https://www.cia-ica.ca/publications/226019e/; CIA, April 2025 F3ILA Sample Solutions, question 6, sha256:1ae1c1fee3fa810d1b33c9e48528a6e4c339fb6ed80aa111807e8480b82d1a9e (CIA paper archive sha256:917fffafc17fb55c7b3048af239b20fe557064252cb5500047f9f44035966577) — https://www.cia-ica.ca/publications/226019e/

## [C-002] Validation pass — verified
- entry_type: comment
- author: agent:validate-chk-f3ila2
- run_id: 2026-12-24T03:37Z/1c9b
- date: 2026-12-24
- status_set: verified
- confidence: high
- checks_run: Second agent's check. The change in surplus, its standard deviation in dollars and the three ratios were computed from the paper before the note was read. Every figure in the note agrees.
- sources_checked: CIA Exam F3ILA April 2025 paper, Q6, sha256:ccb39fc544c0db4b2ceba65dd765f9fab55dff260eac3b1fbb8101a706650fb5 — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=715114&fid=715116#member=F3ILA%20Exam.pdf; CIA April 2025 F3ILA sample solutions, Q6, sha256:1ae1c1fee3fa810d1b33c9e48528a6e4c339fb6ed80aa111807e8480b82d1a9e — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=715114&fid=715116#member=April%202025%20F3ILA%20Sample%20Solutions.pdf; CIA F3ILA sample solutions workbook, tabs for Q6, sha256:708e69259ea179bbb7eae8b35af22b8367f71d26564ec9bfc13b8d39d0e5cf9f — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=715114&fid=715116#member=F3ILA%20Sample%20Solutions.xlsx
