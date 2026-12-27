---
target: questions/exam-gh-201c/gh201c-ghvrc-2024f-q2.md
created: 2026-12-23
---

## [F-001] A heading was missing
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T15:50Z/18c8
- date: 2026-12-23
- severity: nit
- status: open
- locus: Part a, answer
- claim: The first four points had no heading.
- evidence: The SOA's answer opens with the heading Workers Compensation.
- source_rank: 1
- proposed_action: Restored it.
- applied: true
- fingerprint: 5c74e9a1cbd4

## [F-001/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T15:50Z/18c8
- date: 2026-12-23
- resolves: F-001
- status: resolved
- note: Restored it.

## [F-002] The question's data were missing
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T15:50Z/18c8
- date: 2026-12-23
- severity: major
- status: open
- locus: Part b, question
- claim: Part b relies on the plan provisions, claimant details and CPP amounts, which the page did not show.
- evidence: The SOA's workbook gives the plan provisions, claimant details and CPP amounts in tab GH VRC Fall 24 #2 DATA; the page only linked to the workbook.
- source_rank: 1
- proposed_action: Copied the plan provisions, claimant details and CPP amounts from the SOA's workbook.
- applied: true
- fingerprint: 981321bbe4e0

## [F-002/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T15:50Z/18c8
- date: 2026-12-23
- resolves: F-002
- status: resolved
- note: Copied the plan provisions, claimant details and CPP amounts from the SOA's workbook.

## [F-003] A sentence about a spreadsheet was left in the question
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T15:50Z/18c8
- date: 2026-12-23
- severity: nit
- status: open
- locus: Part b, question
- claim: The question says the spreadsheet has more data for it.
- evidence: The page now shows the data.
- source_rank: 1
- proposed_action: Took the sentence out.
- applied: true
- fingerprint: 1d3252982907

## [F-003/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T15:50Z/18c8
- date: 2026-12-23
- resolves: F-003
- status: resolved
- note: Took the sentence out.

## [F-004] The answer tables were scrambled
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T15:50Z/18c8
- date: 2026-12-23
- severity: minor
- status: open
- locus: Part b, answer
- claim: The notes on each amount had fallen out of the tables, and some lines ran together.
- evidence: The SOA's workbook prints each note beside its amount.
- source_rank: 1
- proposed_action: Put each note beside its amount.
- applied: true
- fingerprint: e1b3e285e2f6

## [F-004/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T15:50Z/18c8
- date: 2026-12-23
- resolves: F-004
- status: resolved
- note: Put each note beside its amount.

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-23T15:50Z/18c8
- date: 2026-12-23
- status_set: verified
- confidence: high
- checks_run: question, tables, numbers, points, answer and commentary compared with the SOA's PDFs and workbook; both benefit levels, the CPP offset, every duration and both totals recomputed; concept tags, learning objective and current syllabus coverage
- sources_checked: SOA Exam GH 201-C curated past questions, GH VRC, Fall 2024, Q2, p. 176, sha256:617267835231680e059d70d4c538ce7186bcd806cea54f6429ae08bef429fb0a — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-gh-201c-questions.pdf; SOA Exam GH 201-C curated past solutions, GH VRC, Fall 2024, Q2, pp. 325-327, sha256:6f3c1c5b64fde016c4faa1ae33a9e9c0d955683ee7c5b168226b47ed7c14cd70 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gh-201c-solutions.pdf; SOA Exam GH 201-C curated workbook, tabs GH VRC Fall 24 #2, GH VRC Fall 24 #2 DATA, GH VRC Fall 24 #2 SOLUTION, sha256:50e5127ddf8430ef4794b5cbc10939be3db7de1731fb7f9e56ea5f08c45314d1 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gh-201c-excel.xlsx
- note: The question and answer match the SOA's.
