---
target: questions/exam-acia-capstone/cia-acia-capstone-2025s-q8.md
created: 2026-12-25
---

## [F-001] The R code can't be read or run
- entry_type: finding
- author: agent:validate-chk3
- run_id: 2026-12-26T00:00Z/chk3
- date: 2026-12-25
- severity: minor
- status: open
- locus: Part b (ii)
- claim: Comment lines are drawn as headings, and statements that follow a # are part of the comment.
- evidence: The PDF prints one statement a line.
- source_rank: 1
- proposed_action: Put the code in a fenced r block, one statement a line, with the line breaks of the PDF.
- applied: false
- fingerprint: fb1ee70245e1

## [F-002] Hyphens from line ends are left inside words
- entry_type: finding
- author: agent:validate-chk3
- run_id: 2026-12-26T00:00Z/chk3
- date: 2026-12-25
- severity: nit
- status: open
- locus: Questions 1 to 8 of this paper
- claim: Er-ror, be-tween, method-ology, augmen-tation, informa-tion, énor-mément, ac-tuelles, of-frons, j'utili-serais, ex-plique, vul-nérabilité.
- evidence: The PDF breaks these words at the end of a line.
- source_rank: 1
- proposed_action: Join them in all eight files. question_linebreaks.py lists such words.
- applied: false
- fingerprint: c2a1fe6c4d89

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-chk3
- run_id: 2026-12-26T00:00Z/chk3
- date: 2026-12-25
- status_set: verified
- confidence: high
- checks_run: The words match the CIA's PDFs, and every figure in the tables is in the published workbook. The recursion was run again with the discretized Pareto: values at risk at 95% of 1,546 for a Poisson mean of 40, 1,798 for 48, and 1,806 for the negative binomial with r 480 and β 0.1. Solution a (ii) and the note on b (iii) are right.
- sources_checked: CIA, ACIA Capstone Exam, May 2025, specialized short-term part, sha256:2de4ebc2eb6cb3e853068b19c8635fffa73e5c32e072a5b66bcda160eb3d6f9d — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=623667&fid=623668; CIA, ACIA Capstone Exam, May 2025, sample solutions (zip of a PDF and three workbooks), sha256:6e3770d92ce6103278044e4f75a8f2d1479bfd80bcfe539140f2290b41f81c4a — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=638620&fid=638622

## [F-001/R] Correction applied
- entry_type: resolution
- author: agent:validate-chk-cap-c1b
- run_id: 2026-12-25T22:27Z/4c22
- date: 2026-12-25
- resolves: F-001
- status: resolved
- note: The code and the output are in code blocks, one statement a line, as in the PDF.

## [F-002/R] Correction applied
- entry_type: resolution
- author: agent:validate-chk-cap-c1b
- run_id: 2026-12-25T22:27Z/4c22
- date: 2026-12-25
- resolves: F-002
- status: resolved
- note: No word broken at a line end is left in questions 1 to 8. All hyphenated words were listed and read.

## [C-002] Validation pass — verified
- entry_type: comment
- author: agent:validate-chk-cap-c1b
- run_id: 2026-12-25T22:27Z/4c22
- date: 2026-12-25
- status_set: verified
- confidence: high
- checks_run: The question and the answers compared with the CIA's PDFs: the words match. Each line of the code and output compared in code with the PDF's own characters, spaces included: they match. The only changes are three comments that the page width had broken and that are joined again. The recursion run again gives 1,546, 1,798 and 1,806.
- sources_checked: CIA, ACIA Capstone Exam, May 2025, specialized short-term part, sha256:2de4ebc2eb6cb3e853068b19c8635fffa73e5c32e072a5b66bcda160eb3d6f9d — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=623667&fid=623668; CIA, ACIA Capstone Exam, May 2025, sample solutions (zip of a PDF and three workbooks), sha256:6e3770d92ce6103278044e4f75a8f2d1479bfd80bcfe539140f2290b41f81c4a — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=638620&fid=638622
