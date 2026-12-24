---
target: questions/exam-gh-201c/gh201c-ghvrc-2024f-q6.md
created: 2026-12-23
---

## [F-001] The SOA's answer was missing
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T15:50Z/18c8
- date: 2026-12-23
- severity: critical
- status: open
- locus: Part a, answer
- claim: Part a had only a link to the workbook in place of an answer.
- evidence: The SOA prints the answer in its PDF (curated solutions, p. 156). The workbook tab the page pointed to does not have it.
- source_rank: 1
- proposed_action: Copied the answer from the SOA's PDF.
- applied: true
- fingerprint: a2df7875bb9f

## [F-001/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T15:50Z/18c8
- date: 2026-12-23
- resolves: F-001
- status: resolved
- note: Copied the answer from the SOA's PDF.

## [F-002] The question's data were missing
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T15:50Z/18c8
- date: 2026-12-23
- severity: major
- status: open
- locus: Part b, question
- claim: Part b relies on the projections and valuation assumptions, which the page did not show.
- evidence: The SOA's workbook gives the projections and valuation assumptions in tab GH VRC Fall 24 #6 DATA; the page only linked to the workbook.
- source_rank: 1
- proposed_action: Copied the projections and valuation assumptions from the SOA's workbook.
- applied: true
- fingerprint: 6e41511c3b27

## [F-002/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T15:50Z/18c8
- date: 2026-12-23
- resolves: F-002
- status: resolved
- note: Copied the projections and valuation assumptions from the SOA's workbook.

## [F-003] The SOA's answer was missing
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T15:50Z/18c8
- date: 2026-12-23
- severity: major
- status: open
- locus: Part b, answer
- claim: Part b had only a link to the workbook in place of an answer.
- evidence: The SOA's workbook holds the worked answer.
- source_rank: 1
- proposed_action: Copied the SOA's results from its workbook.
- applied: true
- fingerprint: 9e5bca3845d4

## [F-003/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T15:50Z/18c8
- date: 2026-12-23
- resolves: F-003
- status: resolved
- note: Copied the SOA's results from its workbook.

## [F-004] The SOA's answer was missing
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T15:50Z/18c8
- date: 2026-12-23
- severity: major
- status: open
- locus: Part c, answer
- claim: Part c had only a link to the workbook in place of an answer.
- evidence: The SOA's workbook holds the worked answer.
- source_rank: 1
- proposed_action: Copied the SOA's results from its workbook.
- applied: true
- fingerprint: 4d0da6b69921

## [F-004/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T15:50Z/18c8
- date: 2026-12-23
- resolves: F-004
- status: resolved
- note: Copied the SOA's results from its workbook.

## [F-005] The SOA's answer was missing
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T15:50Z/18c8
- date: 2026-12-23
- severity: major
- status: open
- locus: Part d, answer
- claim: Part d had only a link to the workbook in place of an answer.
- evidence: The SOA's workbook holds the worked answer.
- source_rank: 1
- proposed_action: Copied the SOA's results from its workbook.
- applied: true
- fingerprint: f28aae535c14

## [F-005/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T15:50Z/18c8
- date: 2026-12-23
- resolves: F-005
- status: resolved
- note: Copied the SOA's results from its workbook.

## [F-006] The SOA's answer was missing
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T15:50Z/18c8
- date: 2026-12-23
- severity: major
- status: open
- locus: Part e, answer
- claim: Part e had only a link to the workbook in place of an answer.
- evidence: The SOA's workbook holds the worked answer.
- source_rank: 1
- proposed_action: Copied the SOA's results from its workbook.
- applied: true
- fingerprint: 89f958fabb51

## [F-006/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T15:50Z/18c8
- date: 2026-12-23
- resolves: F-006
- status: resolved
- note: Copied the SOA's results from its workbook.

## [F-007] Investment income is slightly low
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T15:50Z/18c8
- date: 2026-12-23
- severity: major
- status: open
- locus: Part e, answer
- claim: The answer gives investment income of 2.2963 and a profit of 9.3944 ($ million).
- evidence: The working beside it, and part b, have claims paid at the end of the year, so premiums less commissions, 45 - 2.25 = 42.75, earn 5.5% for the year. That is 2.3513, and the profit is 9.4494. The answer's 2.2963 is 5.5% of 41.75, which takes off the year's claims of 1 at the start.
- source_rank: 1
- proposed_action: Add a marked note with 2.3513 and 9.4494.
- applied: false
- fingerprint: f2cae7085611

## [F-008] The risk adjustment is discounted a year less than claims
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T15:50Z/18c8
- date: 2026-12-23
- severity: minor
- status: open
- locus: Part b, answer
- claim: The present value of the risk adjustment is 11.0393.
- evidence: It uses the start-of-year factors meant for premiums. Discounted from the end of each year, as claims are, it is 10.5639 and the CSM is 36.7871. The question gives no timing for the risk adjustment.
- source_rank: 1
- proposed_action: Mention the assumption in a note.
- applied: false
- fingerprint: 203beca28e0b

## [F-009] A year is misprinted
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T15:50Z/18c8
- date: 2026-12-23
- severity: nit
- status: open
- locus: Part g, answer
- claim: The third point names the 2024 medical and 2023 drug cohorts.
- evidence: XYZ starts selling both in 2024, and the second point says 2024 for both.
- source_rank: 1
- proposed_action: Mention this in a note.
- applied: false
- fingerprint: 02333b62cbe2

## [F-010] The SOA's logo stood in the question
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T15:50Z/18c8
- date: 2026-12-23
- severity: minor
- status: open
- locus: Part g, question
- claim: The question ended with a picture of the SOA's logo and the words Exam GH 201-C.
- evidence: They belong to the booklet's next cover page, not the question.
- source_rank: 1
- proposed_action: Took them out.
- applied: true
- fingerprint: 9a228127f113

## [F-010/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T15:50Z/18c8
- date: 2026-12-23
- resolves: F-010
- status: resolved
- note: Took them out.

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-23T15:50Z/18c8
- date: 2026-12-23
- status_set: verified
- confidence: high
- checks_run: question, tables, numbers, points, answer and commentary compared with the SOA's PDFs and workbook; the present values, the ten-year CSM schedule, the finance expense and the statement recomputed; concept tags, learning objective and current syllabus coverage
- sources_checked: SOA Exam GH 201-C curated past questions, GH VRC, Fall 2024, Q6, pp. 82-84, sha256:617267835231680e059d70d4c538ce7186bcd806cea54f6429ae08bef429fb0a — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-gh-201c-questions.pdf; SOA Exam GH 201-C curated past solutions, GH VRC, Fall 2024, Q6, pp. 156-160, sha256:6f3c1c5b64fde016c4faa1ae33a9e9c0d955683ee7c5b168226b47ed7c14cd70 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gh-201c-solutions.pdf; SOA Exam GH 201-C curated workbook, tabs GH VRC Fall 24 #6, GH VRC Fall 24 #6 DATA, GH VRC Fall 24 #6 SOLUTION, sha256:50e5127ddf8430ef4794b5cbc10939be3db7de1731fb7f9e56ea5f08c45314d1 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gh-201c-excel.xlsx
- note: The question and answer match the SOA's. 3 points in the SOA's own text are noted as open.

## [F-007/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T15:59Z/c0ff
- date: 2026-12-23
- resolves: F-007
- status: resolved
- note: A note on the page gives the right figure or fact.

## [C-002] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-23T15:59Z/c0ff
- date: 2026-12-23
- status_set: verified
- confidence: high
- checks_run: the note's wording, place and figures checked against the SOA's answer, the source and a fresh calculation
- sources_checked: SOA Exam GH 201-C curated past questions, GH VRC, Fall 2024, Q6, pp. 82-84, sha256:617267835231680e059d70d4c538ce7186bcd806cea54f6429ae08bef429fb0a — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-gh-201c-questions.pdf; SOA Exam GH 201-C curated past solutions, GH VRC, Fall 2024, Q6, pp. 156-160, sha256:6f3c1c5b64fde016c4faa1ae33a9e9c0d955683ee7c5b168226b47ed7c14cd70 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gh-201c-solutions.pdf; SOA Exam GH 201-C curated workbook, tabs GH VRC Fall 24 #6, GH VRC Fall 24 #6 DATA, GH VRC Fall 24 #6 SOLUTION, sha256:50e5127ddf8430ef4794b5cbc10939be3db7de1731fb7f9e56ea5f08c45314d1 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gh-201c-excel.xlsx
- note: The note says what the source says, in the right place. 2 minor points in the SOA's text stay open.
