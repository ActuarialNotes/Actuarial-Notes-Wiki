---
target: questions/exam-acia-capstone/cia-acia-capstone-2025s-q4.md
created: 2026-12-25
---

## [F-001] The R code runs together on one line
- entry_type: finding
- author: agent:validate-chk3
- run_id: 2026-12-26T00:00Z/chk3
- date: 2026-12-25
- severity: minor
- status: open
- locus: Parts a, b and d
- claim: The code is printed as a paragraph.
- evidence: The PDF prints one statement a line.
- source_rank: 1
- proposed_action: Put the code in a fenced r block, one statement a line, with the line breaks of the PDF.
- applied: false
- fingerprint: 367af480388e

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-chk3
- run_id: 2026-12-26T00:00Z/chk3
- date: 2026-12-25
- status_set: verified
- confidence: high
- checks_run: The words match the CIA's PDFs, and every figure in the tables is in the published workbook. The output shown as images holds the figures used. In a (ii), 0.29% a point and 25% for 100 points are right, and the answer is under 50 words. In b, the estimate -0.0224, the standard error 0.0068, the null hypothesis of -0.01 or more and the p-value 0.0341 are right.
- sources_checked: CIA, ACIA Capstone Exam, May 2025, common part, sha256:23e10207e0a7e6ae7734e1c0566a8b87df13073d54ad21f92dccd82baee5a176 — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=623655&fid=623656; CIA, ACIA Capstone Exam, May 2025, sample solutions (zip of a PDF and three workbooks), sha256:6e3770d92ce6103278044e4f75a8f2d1479bfd80bcfe539140f2290b41f81c4a — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=638620&fid=638622

## [F-001/R] Correction applied
- entry_type: resolution
- author: agent:validate-chk-cap-c1b
- run_id: 2026-12-25T22:27Z/4c22
- date: 2026-12-25
- resolves: F-001
- status: resolved
- note: The code and the output are in code blocks, one statement a line, as in the PDF.

## [C-002] Validation pass — verified
- entry_type: comment
- author: agent:validate-chk-cap-c1b
- run_id: 2026-12-25T22:27Z/4c22
- date: 2026-12-25
- status_set: verified
- confidence: high
- checks_run: The question and the answers compared with the CIA's PDFs: the words match. Each line of the code and output compared in code with the PDF's own characters, spaces included: they match. The only changes are three lines that the page width had broken and that are joined again: "Std. Error", "Married" and one model formula. The tables that were pictures now match the PDF digit for digit.
- sources_checked: CIA, ACIA Capstone Exam, May 2025, common part, sha256:23e10207e0a7e6ae7734e1c0566a8b87df13073d54ad21f92dccd82baee5a176 — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=623655&fid=623656; CIA, ACIA Capstone Exam, May 2025, sample solutions (zip of a PDF and three workbooks), sha256:6e3770d92ce6103278044e4f75a8f2d1479bfd80bcfe539140f2290b41f81c4a — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=638620&fid=638622
