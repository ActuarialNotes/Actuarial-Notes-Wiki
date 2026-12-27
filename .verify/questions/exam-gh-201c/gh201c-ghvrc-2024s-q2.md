---
target: questions/exam-gh-201c/gh201c-ghvrc-2024s-q2.md
created: 2026-12-23
---

## [F-001] The question's data were missing
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T15:48Z/63ce
- date: 2026-12-23
- severity: major
- status: open
- locus: Part c, question
- claim: Part c relies on the financial statements in Exhibit 1, which the page did not show.
- evidence: The SOA's workbook gives the financial statements in Exhibit 1 in tab GH VRC Spring 24 #2; the page only linked to the workbook.
- source_rank: 1
- proposed_action: Copied the financial statements in Exhibit 1 from the SOA's workbook.
- applied: true
- fingerprint: aebfa1706079

## [F-001/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T15:48Z/63ce
- date: 2026-12-23
- resolves: F-001
- status: resolved
- note: Copied the financial statements in Exhibit 1 from the SOA's workbook.

## [F-002] The SOA's answer was missing
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T15:48Z/63ce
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

## [F-002/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T15:48Z/63ce
- date: 2026-12-23
- resolves: F-002
- status: resolved
- note: Copied the SOA's results from its workbook.

## [F-003] The SOA's answer was missing
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T15:48Z/63ce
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

## [F-003/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T15:48Z/63ce
- date: 2026-12-23
- resolves: F-003
- status: resolved
- note: Copied the SOA's results from its workbook.

## [F-004] Examiner comments stood in the answer
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T15:48Z/63ce
- date: 2026-12-23
- severity: minor
- status: open
- locus: Part e, answer
- claim: The answer opened with the question again and the examiners' comment.
- evidence: The SOA prints the comment apart from the answer.
- source_rank: 1
- proposed_action: Moved the comment to the Examiner Report.
- applied: true
- fingerprint: 4fede062f9e1

## [F-004/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T15:48Z/63ce
- date: 2026-12-23
- resolves: F-004
- status: resolved
- note: Moved the comment to the Examiner Report.

## [F-005] The reason contradicts the verdict
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T15:48Z/63ce
- date: 2026-12-23
- severity: major
- status: open
- locus: Part e, answer, first statement
- claim: The answer calls the intern's first statement FALSE.
- evidence: The reason it then gives supports the statement. It says profit margins for insured business are in a sense overstated, because they leave out the more conservative statutory reserve requirements. The intern said GAAP margins are overstated relative to statutory ones.
- source_rank: 1
- proposed_action: Add a marked note pointing out the contradiction.
- applied: false
- fingerprint: 66eea7acc780

## [F-006] Portwater's liabilities don't add up
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T15:48Z/63ce
- date: 2026-12-23
- severity: nit
- status: open
- locus: Part c, Exhibit 1
- claim: The five liability lines for Portwater add to 9,757 and the total is 30,382.
- evidence: The SOA prints them this way. The total agrees with total assets less equity, and no answer uses the lines.
- source_rank: 1
- proposed_action: No change needed.
- applied: false
- fingerprint: 3a7c752ce5e5

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-23T15:48Z/63ce
- date: 2026-12-23
- status_set: verified
- confidence: high
- checks_run: question, tables, numbers, points, answer and commentary compared with the SOA's PDFs and workbook; all twelve ratios, both operating profits and the P/E examples recomputed; concept tags, learning objective and current syllabus coverage
- sources_checked: SOA Exam GH 201-C curated past questions, GH VRC, Spring 2024, Q2, pp. 75-76, sha256:617267835231680e059d70d4c538ce7186bcd806cea54f6429ae08bef429fb0a — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-gh-201c-questions.pdf; SOA Exam GH 201-C curated past solutions, GH VRC, Spring 2024, Q2, pp. 140-143, sha256:6f3c1c5b64fde016c4faa1ae33a9e9c0d955683ee7c5b168226b47ed7c14cd70 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gh-201c-solutions.pdf; SOA Exam GH 201-C curated workbook, tab GH VRC Spring 24 #2, sha256:50e5127ddf8430ef4794b5cbc10939be3db7de1731fb7f9e56ea5f08c45314d1 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gh-201c-excel.xlsx
- note: The question and answer match the SOA's. 2 points in the SOA's own text are noted as open.

## [F-005/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T15:59Z/c0ff
- date: 2026-12-23
- resolves: F-005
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
- sources_checked: SOA Exam GH 201-C curated past questions, GH VRC, Spring 2024, Q2, pp. 75-76, sha256:617267835231680e059d70d4c538ce7186bcd806cea54f6429ae08bef429fb0a — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-gh-201c-questions.pdf; SOA Exam GH 201-C curated past solutions, GH VRC, Spring 2024, Q2, pp. 140-143, sha256:6f3c1c5b64fde016c4faa1ae33a9e9c0d955683ee7c5b168226b47ed7c14cd70 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gh-201c-solutions.pdf; SOA Exam GH 201-C curated workbook, tab GH VRC Spring 24 #2, sha256:50e5127ddf8430ef4794b5cbc10939be3db7de1731fb7f9e56ea5f08c45314d1 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gh-201c-excel.xlsx
- note: The note says what the source says, in the right place. 1 minor point in the SOA's text stays open.
