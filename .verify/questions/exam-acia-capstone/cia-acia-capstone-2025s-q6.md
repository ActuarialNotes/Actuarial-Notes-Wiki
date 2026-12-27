---
target: questions/exam-acia-capstone/cia-acia-capstone-2025s-q6.md
created: 2026-12-25
---

## [F-001] The question's mortality table has French headings and a 6% rate
- entry_type: finding
- author: agent:validate-chk3
- run_id: 2026-12-26T00:00Z/chk3
- date: 2026-12-25
- severity: minor
- status: open
- locus: Question, mortality table
- claim: Âge, Femme, Homme, Taux d'intérêt 6%.
- evidence: The sheet comes from the participant's workbook. The question sets 5%, and 6% is the rate in Anton's sheet. Anton's sheet also uses ages 34 and 35, not 40 and 42.
- source_rank: 1
- proposed_action: Use the English headings Age, Female, Male and Interest rate. Add a line under the table: "The sheet shows 6%, the rate in Anton's work. The question asks for 5%."
- applied: false
- fingerprint: f2e5453f48c5

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-chk3
- run_id: 2026-12-26T00:00Z/chk3
- date: 2026-12-25
- status_set: verified
- confidence: high
- checks_run: The words match the CIA's PDFs, and every figure in the tables is in the published workbook. English and French tables hold the same figures. Recalculated from the mortality table: P 1,899.76, G 907.44, and reserves at time 1 of 1,180.76 at 5% and 2,919.10 at 4%, a rise of 1,738.34.
- sources_checked: CIA, ACIA Capstone Exam, May 2025, specialized long-term part, sha256:b31d0da6d7f5d0ec29e715dd148b1ff011fc67d9c0ff8d124b013f6cd6dacab6 — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=623666&fid=623663; CIA, ACIA Capstone Exam, May 2025, sample solutions (zip of a PDF and three workbooks), sha256:6e3770d92ce6103278044e4f75a8f2d1479bfd80bcfe539140f2290b41f81c4a — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=638620&fid=638622

## [F-001/R] Correction applied
- entry_type: resolution
- author: agent:validate-chk-cap-c1b
- run_id: 2026-12-25T22:27Z/4c22
- date: 2026-12-25
- resolves: F-001
- status: resolved
- note: The headings are in English, and a line under the table explains the 6% rate.

## [C-002] Validation pass — verified
- entry_type: comment
- author: agent:validate-chk-cap-c1b
- run_id: 2026-12-25T22:27Z/4c22
- date: 2026-12-25
- status_set: verified
- confidence: high
- checks_run: The question and the answers compared with the CIA's PDFs in code: the words match. Every figure in the tables is in the published workbook. Recalculated from the mortality table: joint insurance 0.070537, annuity 8.041087, G 907.44, and reserves of 1,180.75 at 5% and 2,919.09 at 4%. The line on 6% is right: Anton's sheet discounts at 6%, and the question sets 5%.
- sources_checked: CIA, ACIA Capstone Exam, May 2025, specialized long-term part, sha256:b31d0da6d7f5d0ec29e715dd148b1ff011fc67d9c0ff8d124b013f6cd6dacab6 — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=623666&fid=623663; CIA, ACIA Capstone Exam, May 2025, sample solutions (zip of a PDF and three workbooks), sha256:6e3770d92ce6103278044e4f75a8f2d1479bfd80bcfe539140f2290b41f81c4a — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=638620&fid=638622
