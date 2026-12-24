---
target: questions/exam-f3ila/cia-f3ila-2025s-q5.md
created: 2026-12-24
---

## [F-001] An error in the published answer
- entry_type: finding
- author: agent:validate-chk-f3ila
- run_id: 2026-12-24T03:30Z/88af
- date: 2026-12-24
- severity: minor
- status: open
- locus: Part a, answer
- claim: The published answer calls -0.60 the scale parameter and accepts the threshold of 19 million.
- evidence: The question gives -0.60 as the shape and 0.76 as the scale. In the CIA's workbook only 5 of the 1,000 losses are above 19 million.
- source_rank: 1
- proposed_action: Say so in a note under the answer. The answer itself stays as published.
- applied: true
- fingerprint: eb2190b076c2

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
- sources_checked: CIA, F3ILA Exam (April 2025), question 5, sha256:ccb39fc544c0db4b2ceba65dd765f9fab55dff260eac3b1fbb8101a706650fb5 (CIA paper archive sha256:917fffafc17fb55c7b3048af239b20fe557064252cb5500047f9f44035966577) — https://www.cia-ica.ca/publications/226019e/; CIA, April 2025 F3ILA Sample Solutions, question 5, sha256:1ae1c1fee3fa810d1b33c9e48528a6e4c339fb6ed80aa111807e8480b82d1a9e (CIA paper archive sha256:917fffafc17fb55c7b3048af239b20fe557064252cb5500047f9f44035966577) — https://www.cia-ica.ca/publications/226019e/

## [C-002] Validation pass — verified
- entry_type: comment
- author: agent:validate-chk-f3ila2
- run_id: 2026-12-24T03:37Z/1c9b
- date: 2026-12-24
- status_set: verified
- confidence: high
- checks_run: Second agent's check. The losses above 19 million were counted in the paper's table (5 of 1,000), and both statements in the note were read against the paper and the answer. Both hold. The answer to part (c) was recomputed too.
- sources_checked: CIA Exam F3ILA April 2025 paper, Q5, sha256:ccb39fc544c0db4b2ceba65dd765f9fab55dff260eac3b1fbb8101a706650fb5 — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=715114&fid=715116#member=F3ILA%20Exam.pdf; CIA April 2025 F3ILA sample solutions, Q5, sha256:1ae1c1fee3fa810d1b33c9e48528a6e4c339fb6ed80aa111807e8480b82d1a9e — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=715114&fid=715116#member=April%202025%20F3ILA%20Sample%20Solutions.pdf
