---
target: questions/exam-acia-capstone/cia-acia-capstone-2025s-q5.md
created: 2026-12-25
---

## [F-001] The note on part b doesn't say what a strict reading gives
- entry_type: finding
- author: agent:validate-chk3
- run_id: 2026-12-26T00:00Z/chk3
- date: 2026-12-25
- severity: minor
- status: open
- locus: Part b, Errors in this answer
- claim: The total is $399,282, an increase of 4.79%.
- evidence: Our solution to a says that the words "before age 60" can be read strictly. With no deaths after 60, the liabilities are 106,782 and 291,567, a total of 398,350: up 17,325, or 4.55%.
- source_rank: 1
- proposed_action: Add to the note on b: "If no deaths are counted after age 60, the total is \$398,350, an increase of 4.55%."
- applied: false
- fingerprint: 4de7fb1cfd84

## [F-002] Some row labels of the setup are missing
- entry_type: finding
- author: agent:validate-chk3
- run_id: 2026-12-26T00:00Z/chk3
- date: 2026-12-25
- severity: nit
- status: open
- locus: Question, setup tables
- claim: Rows for the annuity factors at age 60 and for the single life start with no label.
- evidence: The labels are in other cells of the published sheet.
- source_rank: 1
- proposed_action: Print each table with its own label: annuity factors at 5.25%, annuity factor at 3%, interest rates.
- applied: false
- fingerprint: a9edfcd455e0

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-chk3
- run_id: 2026-12-26T00:00Z/chk3
- date: 2026-12-25
- status_set: verified
- confidence: high
- checks_run: The words match the CIA's PDFs, and every figure in the tables is in the published workbook. The service table and both valuations recalculated from the setup rates. As published: 399,402.70, up 4.82%. With uniform distribution of decrements: 107,005.65 + 292,276.34 = 399,281.99, up 18,257.51, or 4.79%. The method in a is right, and it states both readings of deaths after 60.
- sources_checked: CIA, ACIA Capstone Exam, May 2025, specialized long-term part, sha256:b31d0da6d7f5d0ec29e715dd148b1ff011fc67d9c0ff8d124b013f6cd6dacab6 — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=623666&fid=623663; CIA, ACIA Capstone Exam, May 2025, sample solutions (zip of a PDF and three workbooks), sha256:6e3770d92ce6103278044e4f75a8f2d1479bfd80bcfe539140f2290b41f81c4a — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=638620&fid=638622

## [F-001/R] Correction applied
- entry_type: resolution
- author: agent:validate-chk-cap-c1b
- run_id: 2026-12-25T22:27Z/4c22
- date: 2026-12-25
- resolves: F-001
- status: resolved
- note: The note on b gives the strict reading. Recalculated: 106,782 + 291,567 = 398,350, up 17,325, or 4.55%.

## [F-002/R] Correction applied
- entry_type: resolution
- author: agent:validate-chk-cap-c1b
- run_id: 2026-12-25T22:27Z/4c22
- date: 2026-12-25
- resolves: F-002
- status: resolved
- note: Each table now has its own title and row labels, and they match the published sheets.

## [C-002] Validation pass — verified
- entry_type: comment
- author: agent:validate-chk-cap-c1b
- run_id: 2026-12-25T22:27Z/4c22
- date: 2026-12-25
- status_set: verified
- confidence: high
- checks_run: The question and the answers compared with the CIA's PDFs in code: the words match. Every figure in the published tables is in the published workbook. Both valuations recalculated: 399,402.70, up 4.82%, as published; 399,282, up 4.79%, with uniform distribution of decrements; 398,350, up 4.55%, with no deaths after 60.
- sources_checked: CIA, ACIA Capstone Exam, May 2025, specialized long-term part, sha256:b31d0da6d7f5d0ec29e715dd148b1ff011fc67d9c0ff8d124b013f6cd6dacab6 — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=623666&fid=623663; CIA, ACIA Capstone Exam, May 2025, sample solutions (zip of a PDF and three workbooks), sha256:6e3770d92ce6103278044e4f75a8f2d1479bfd80bcfe539140f2290b41f81c4a — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=638620&fid=638622

## [C-003] Validation pass — verified
- entry_type: comment
- author: agent:validate-chk-6u-us2
- run_id: 2026-12-25T23:14Z/74ed
- date: 2026-12-25
- status_set: verified
- confidence: high
- checks_run: Recheck of the figures corrected in the answer's tables. Each changed row was matched to its row in the CIA's sample solutions workbook, and every changed cell was formatted again from its stored value and number format by separate code. The rest of the file was compared with the version last checked.
- sources_checked: CIA, ACIA Capstone Exam, May 2025, specialized long-term part, sha256:b31d0da6d7f5d0ec29e715dd148b1ff011fc67d9c0ff8d124b013f6cd6dacab6 — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=623666&fid=623663; CIA, ACIA Capstone Exam, May 2025, sample solutions (zip of a PDF and three workbooks), sha256:6e3770d92ce6103278044e4f75a8f2d1479bfd80bcfe539140f2290b41f81c4a — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=638620&fid=638622; CIA, sample solutions workbook, sha256:2f1899b79a6994eabca6db6d1636b706f9ffac8ad119f55a0f50194d81150086 — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=638620&fid=638622#member=Specialized%20Long-term%20Sample%20Solutions.xlsx
- note: Every changed figure agrees with the workbook, and nothing else in the text changed.
