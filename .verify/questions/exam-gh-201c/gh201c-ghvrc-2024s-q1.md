---
target: questions/exam-gh-201c/gh201c-ghvrc-2024s-q1.md
created: 2026-12-23
---

## [F-001] The link led to the wrong data
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T15:48Z/63ce
- date: 2026-12-23
- severity: major
- status: open
- locus: Stem, workbook link
- claim: The page sent readers to tab GH VRC Spring 24 #1 of the GH 201-C workbook.
- evidence: That tab holds another question (GH VRC Fall 2024 Q1), so the SOA's GH 201-C set has no data for this one. The same question in the SOA's GH 201-U set (GH VRU Spring 2024 Q1) comes with its data and answers in tabs LO1 Q14 and LO1 A14.
- source_rank: 1
- proposed_action: Linked to the workbook that has the data.
- applied: true
- fingerprint: f2096627df5c

## [F-001/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T15:48Z/63ce
- date: 2026-12-23
- resolves: F-001
- status: resolved
- note: Linked to the workbook that has the data.

## [F-002] The data for part b were missing
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T15:48Z/63ce
- date: 2026-12-23
- severity: major
- status: open
- locus: Part b, question
- claim: Part b relies on the monthly claims and the intern's working, which the page did not show.
- evidence: The SOA's GH 201-U workbook gives both in tab LO1 Q14.
- source_rank: 1
- proposed_action: Copied the data from the SOA's workbook.
- applied: true
- fingerprint: dcc626006fe7

## [F-002/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T15:48Z/63ce
- date: 2026-12-23
- resolves: F-002
- status: resolved
- note: Copied the data from the SOA's workbook.

## [F-003] The answer to part c was missing
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T15:48Z/63ce
- date: 2026-12-23
- severity: major
- status: open
- locus: Part c, answer
- claim: The answer stopped after saying that a PMPM triangle is calculated.
- evidence: The SOA's GH 201-U workbook, tab LO1 A14, holds the full working and the three results.
- source_rank: 1
- proposed_action: Copied the results from the SOA's workbook.
- applied: true
- fingerprint: ba9e7baf828a

## [F-003/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T15:48Z/63ce
- date: 2026-12-23
- resolves: F-003
- status: resolved
- note: Copied the results from the SOA's workbook.

## [F-004] A sentence about a spreadsheet was left in the question
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T15:48Z/63ce
- date: 2026-12-23
- severity: nit
- status: open
- locus: Part d, question
- claim: The question says the spreadsheet has more data for it.
- evidence: No data are needed for this part.
- source_rank: 1
- proposed_action: Took the sentence out.
- applied: true
- fingerprint: bca783c715ac

## [F-004/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T15:48Z/63ce
- date: 2026-12-23
- resolves: F-004
- status: resolved
- note: Took the sentence out.

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-23T15:48Z/63ce
- date: 2026-12-23
- status_set: verified
- confidence: high
- checks_run: question, tables, numbers, points, answer and commentary compared with the SOA's PDFs and workbook; the intern's estimate, the $43,896 reserve and all three unpaid claim liabilities recomputed from the claims triangle; concept tags, learning objective and current syllabus coverage
- sources_checked: SOA Exam GH 201-C curated past questions, GH VRC, Spring 2024, Q1, pp. 39-40, sha256:617267835231680e059d70d4c538ce7186bcd806cea54f6429ae08bef429fb0a — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-gh-201c-questions.pdf; SOA Exam GH 201-C curated past solutions, GH VRC, Spring 2024, Q1, pp. 64-69, sha256:6f3c1c5b64fde016c4faa1ae33a9e9c0d955683ee7c5b168226b47ed7c14cd70 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gh-201c-solutions.pdf; SOA Exam GH 201-C curated workbook, tab GH VRC Spring 24 #1, sha256:50e5127ddf8430ef4794b5cbc10939be3db7de1731fb7f9e56ea5f08c45314d1 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gh-201c-excel.xlsx; SOA Exam GH 201-U curated workbook, tabs LO1 Q14 and LO1 A14, sha256:efc26ed5b6f12be478ed6bd67bcbfbb9dd939b47c9054ceefb3601f011aeded2 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gh-201u-excel.xlsx
- note: The question and answer match the SOA's.
