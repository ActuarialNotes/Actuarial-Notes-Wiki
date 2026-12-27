---
target: questions/exam-gh-201c/gh201c-ghfvc-2021f-q3.md
created: 2026-12-23
---

## [F-001] Four parts were run into one
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T15:31Z/2391
- date: 2026-12-23
- severity: major
- status: open
- locus: Whole question
- claim: Parts a to d were printed as a single part g worth 4 points, with all the answers and comments together.
- evidence: The SOA prints four parts worth 4, 2, 3 and 1 points, 10 in all, each with its own answer and comment.
- source_rank: 1
- proposed_action: Split the question into its four parts, each with its points, answer and comment, and set the total to 10.
- applied: true
- fingerprint: 23dbcc60c4eb

## [F-001/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T15:31Z/2391
- date: 2026-12-23
- resolves: F-001
- status: resolved
- note: Split the question into its four parts, each with its points, answer and comment, and set the total to 10.

## [F-002] A sum sign should be a maximum
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T15:31Z/2391
- date: 2026-12-23
- severity: nit
- status: open
- locus: Part c, first line of the answer
- claim: The minimum value of I is written as a sum over the risks.
- evidence: OSFI's guideline uses the largest single risk. For mortality that is 900,000 - 300,000 + 50,000 = 650,000, the printed figure. A sum would give 1,104,500.
- source_rank: 1
- proposed_action: Mention the largest single risk in a note.
- applied: false
- fingerprint: 936773717adf

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-23T15:31Z/2391
- date: 2026-12-23
- status_set: verified
- confidence: high
- checks_run: question, tables, numbers, points, answer and commentary compared with the SOA's PDFs and workbook; the minimum, D, U, LT and K recomputed, and the shocks and 95% and 85% factors compared with the 2025 guideline; concept tags, learning objective and current syllabus coverage
- sources_checked: SOA Exam GH 201-C curated past questions, GH FVCC, Fall 2021, Q3, pp. 52-53, sha256:617267835231680e059d70d4c538ce7186bcd806cea54f6429ae08bef429fb0a — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-gh-201c-questions.pdf; SOA Exam GH 201-C curated past solutions, GH FVCC, Fall 2021, Q3, pp. 91-94, sha256:6f3c1c5b64fde016c4faa1ae33a9e9c0d955683ee7c5b168226b47ed7c14cd70 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gh-201c-solutions.pdf; SOA Exam GH 201-C curated workbook, tab GH FVCC Fall 21 #3, sha256:50e5127ddf8430ef4794b5cbc10939be3db7de1731fb7f9e56ea5f08c45314d1 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gh-201c-excel.xlsx; OSFI, Life Insurance Capital Adequacy Test 2025, pp. 139-147 and 203-206, sha256:4953dacbdecc6e2b248447bfe65ebfef59788988c6cb02f905f12eabebd459f5 — https://www.osfi-bsif.gc.ca/sites/default/files/documents/2025-licat-guideline-ligne-directrice-tsav-en.pdf
- note: The question and answer match the SOA's. 1 point in the SOA's own text is noted as open.
