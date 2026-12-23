---
target: questions/exam-gh-201c/gh201c-ghvrc-2024f-q4.md
created: 2026-12-23
---

## [F-001] Three formulas were missing
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T15:50Z/18c8
- date: 2026-12-23
- severity: major
- status: open
- locus: Parts b and c, answers
- claim: The mortality formula was absent, and the lines that introduce the Core and Total Ratio formulas had nothing after them.
- evidence: The SOA prints all three as pictures (curated solutions, pp. 151 and 153).
- source_rank: 1
- proposed_action: Copied the formulas from the SOA's PDF.
- applied: true
- fingerprint: 84a41dcb4a7d

## [F-001/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T15:50Z/18c8
- date: 2026-12-23
- resolves: F-001
- status: resolved
- note: Copied the formulas from the SOA's PDF.

## [F-002] The question's data were missing
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T15:50Z/18c8
- date: 2026-12-23
- severity: major
- status: open
- locus: Part d, question
- claim: Part d relies on the balance sheet, risk components and scalar, which the page did not show.
- evidence: The SOA's workbook gives the balance sheet, risk components and scalar in tab GH VRC Fall 24 #4 DATA; the page only linked to the workbook.
- source_rank: 1
- proposed_action: Copied the balance sheet, risk components and scalar from the SOA's workbook.
- applied: true
- fingerprint: f191156b79fb

## [F-002/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T15:50Z/18c8
- date: 2026-12-23
- resolves: F-002
- status: resolved
- note: Copied the balance sheet, risk components and scalar from the SOA's workbook.

## [F-003] Examiner comments stood in place of the answer
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T15:50Z/18c8
- date: 2026-12-23
- severity: critical
- status: open
- locus: Part d, answer
- claim: The answer was two of the common mistakes from the examiners' comment, printed as if they were the solution.
- evidence: The SOA's workbook, tab GH VRC Fall 24 #4 SOLUTION, holds the answer, and its PDF prints the two points as the end of the comment.
- source_rank: 1
- proposed_action: Copied the answer from the workbook and moved the two points to the Examiner Report.
- applied: true
- fingerprint: 430bb1569d4d

## [F-003/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T15:50Z/18c8
- date: 2026-12-23
- resolves: F-003
- status: resolved
- note: Copied the answer from the workbook and moved the two points to the Examiner Report.

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-23T15:50Z/18c8
- date: 2026-12-23
- status_set: verified
- confidence: high
- checks_run: question, tables, numbers, points, answer and commentary compared with the SOA's PDFs and workbook; every step of the 102.95% Total Ratio and 56.13% Core Ratio recomputed; the shocks, targets and minimums compared with the LICAT guideline; concept tags, learning objective and current syllabus coverage
- sources_checked: SOA Exam GH 201-C curated past questions, GH VRC, Fall 2024, Q4, pp. 80-81, sha256:617267835231680e059d70d4c538ce7186bcd806cea54f6429ae08bef429fb0a — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-gh-201c-questions.pdf; SOA Exam GH 201-C curated past solutions, GH VRC, Fall 2024, Q4, pp. 151-155, sha256:6f3c1c5b64fde016c4faa1ae33a9e9c0d955683ee7c5b168226b47ed7c14cd70 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gh-201c-solutions.pdf; SOA Exam GH 201-C curated workbook, tabs GH VRC Fall 24 #4, GH VRC Fall 24 #4 DATA, GH VRC Fall 24 #4 SOLUTION, sha256:50e5127ddf8430ef4794b5cbc10939be3db7de1731fb7f9e56ea5f08c45314d1 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gh-201c-excel.xlsx; OSFI, Life Insurance Capital Adequacy Test 2025, sections 1.1, 1.2, 6.4 and 6.6, sha256:4953dacbdecc6e2b248447bfe65ebfef59788988c6cb02f905f12eabebd459f5 — https://www.osfi-bsif.gc.ca/sites/default/files/documents/2025-licat-guideline-ligne-directrice-tsav-en.pdf
- note: The question and answer match the SOA's.
