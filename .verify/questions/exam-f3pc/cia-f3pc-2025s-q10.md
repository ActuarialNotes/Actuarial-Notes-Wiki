---
target: questions/exam-f3pc/cia-f3pc-2025s-q10.md
created: 2026-12-23
---

## [F-001] Meeting notes were scrambled between the two teams
- entry_type: finding
- author: agent:validate-chk-pc-cia
- run_id: 2026-12-23T23:21Z/5bb8
- date: 2026-12-23
- severity: major
- status: open
- locus: Stem, meeting notes
- claim: The two columns of meeting notes were cut into three broken tables, with the ends of some bullets loose between them.
- evidence: Paper, p. 15: five notes from the reserve risk meeting and four from the CAT risk meeting.
- proposed_action: Set each meeting's notes as its own list, in the paper's words.
- applied: true
- fingerprint: cdc5fa95b63a

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-chk-pc-cia
- run_id: 2026-12-23T23:21Z/5bb8
- date: 2026-12-23
- status_set: verified
- confidence: high
- checks_run: questions, points, tables and figures compared with the paper and answer workbook; answers compared with the sample solutions and their workbook; every calculation redone in code; objective and concept tags read against the CIA's syllabus; English translation read against the French
- sources_checked: CIA Exam F3PC April 2025 paper, Q10, pp. 15-16, sha256:a053b7f9f5957bda1ad3e15fe10f0a8b56d9311e85ad8a2eee275bbc177cd768 — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=741299&fid=741308#member=April%202025%20F3PC%20Exam.pdf; CIA Exam F3PC April 2025 sample solutions, Q10, sha256:1573658ee964da66c94bd5928adc25d04444be98eb3ff215a2e7fec73269e39f — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=741299&fid=741308#member=April%202025%20F3PC%20Sample%20Solutions.pdf; CIA Exam F3PC April 2025 sample solutions workbook, Q10 tabs, sha256:3daabf4f3564277062242994d3a47319183838bcd0e67123af7cd50f84a8a7fb — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=741299&fid=741308#member=F3PC%20Sample%20Solutions.xlsx

## [F-001/R] Correction applied
- entry_type: resolution
- author: agent:validate-chk-pc-cia
- date: 2026-12-23
- resolves: F-001
- status: resolved
- note: The notes are two lists in the paper's own words.

## [C-002] Validation pass — in_review
- entry_type: comment
- author: agent:validate-chk-pc-cia
- date: 2026-12-23
- status_set: in_review
- checks_run: questions, points, tables and figures compared with the paper and answer workbook; answers compared with the sample solutions and their workbook; every calculation redone in code; objective and concept tags read against the CIA's syllabus; English translation read against the French; error notes, where there are any, recomputed and read against the sources
- sources_checked: CIA Exam F3PC April 2025 paper, Q10, pp. 15-16, sha256:a053b7f9f5957bda1ad3e15fe10f0a8b56d9311e85ad8a2eee275bbc177cd768 — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=741299&fid=741308#member=April%202025%20F3PC%20Exam.pdf; CIA Exam F3PC April 2025 sample solutions, Q10, sha256:1573658ee964da66c94bd5928adc25d04444be98eb3ff215a2e7fec73269e39f — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=741299&fid=741308#member=April%202025%20F3PC%20Sample%20Solutions.pdf; CIA Exam F3PC April 2025 sample solutions workbook, Q10 tabs, sha256:3daabf4f3564277062242994d3a47319183838bcd0e67123af7cd50f84a8a7fb — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=741299&fid=741308#member=F3PC%20Sample%20Solutions.xlsx
- note: The checks pass. The file carries Actuarial Notes' own additions (an English translation, an error note, or both), so it stays in review until a person has read them.

## [C-003] Validation pass — verified
- entry_type: comment
- author: agent:validate-chk-pc-cia2
- run_id: 2026-12-24T00:19Z/602c
- date: 2026-12-24
- status_set: verified
- confidence: high
- checks_run: second agent's check of the text Actuarial Notes wrote: each English translation read against the French sentence by sentence, every figure compared. The CIA's own text, figures and tags were checked in the pass before this one.
- sources_checked: CIA Exam F3PC April 2025 paper, Q10, pp. 15-16, sha256:a053b7f9f5957bda1ad3e15fe10f0a8b56d9311e85ad8a2eee275bbc177cd768 — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=741299&fid=741308#member=April%202025%20F3PC%20Exam.pdf; CIA Exam F3PC April 2025 sample solutions, Q10, sha256:1573658ee964da66c94bd5928adc25d04444be98eb3ff215a2e7fec73269e39f — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=741299&fid=741308#member=April%202025%20F3PC%20Sample%20Solutions.pdf; CIA Exam F3PC April 2025 sample solutions workbook, Q10 tabs, sha256:3daabf4f3564277062242994d3a47319183838bcd0e67123af7cd50f84a8a7fb — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=741299&fid=741308#member=F3PC%20Sample%20Solutions.xlsx
- note: A second agent, which did not write this text, has checked it, which is enough to verify it (maintainer's decision, 24 Dec 2026). No person has read it yet, so its label stays.
