---
target: questions/exam-gh-201c/gh201c-ghvrc-2023f-q1.md
created: 2026-12-23
---

## [F-001] Headings had run into the text
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T15:44Z/728b
- date: 2026-12-23
- severity: nit
- status: open
- locus: Part a, answer
- claim: The Tabular and Factor method headings stood inside sentences.
- evidence: The SOA's PDF prints each method as a heading.
- source_rank: 1
- proposed_action: Restored the headings.
- applied: true
- fingerprint: 974c102158fb

## [F-001/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T15:44Z/728b
- date: 2026-12-23
- resolves: F-001
- status: resolved
- note: Restored the headings.

## [F-002] The SOA's answer was missing
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T15:44Z/728b
- date: 2026-12-23
- severity: major
- status: open
- locus: Part d, answer
- claim: Part d had only a link to the workbook in place of an answer.
- evidence: The SOA's workbook, tab GH VRC Fall 23 #1 SOLUTION, holds the worked answer.
- source_rank: 1
- proposed_action: Copied the SOA's results from its workbook.
- applied: true
- fingerprint: f28aae535c14

## [F-002/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T15:44Z/728b
- date: 2026-12-23
- resolves: F-002
- status: resolved
- note: Copied the SOA's results from its workbook.

## [F-003] The date in part e is a year late
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T15:44Z/728b
- date: 2026-12-23
- severity: nit
- status: open
- locus: Part e, stem
- claim: The question discharges every member on December 31, 20X2, after hospital stays that began in 20X2.
- evidence: The reserve in part d is as of January 31, 20X2. The SOA prints the dates this way, and the answer is unaffected.
- source_rank: 1
- proposed_action: No change needed.
- applied: false
- fingerprint: 153a2b8ab087

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-23T15:44Z/728b
- date: 2026-12-23
- status_set: verified
- confidence: high
- checks_run: question, tables, numbers, points, answer and commentary compared with the SOA's PDFs and workbook; the February completion factors, the 23,192 reserve, every length of stay, each expected claim and the $5,650,000 total recomputed; concept tags, learning objective and current syllabus coverage
- sources_checked: SOA Exam GH 201-C curated past questions, GH VRC, Fall 2023, Q1, pp. 37-38, sha256:617267835231680e059d70d4c538ce7186bcd806cea54f6429ae08bef429fb0a — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-gh-201c-questions.pdf; SOA Exam GH 201-C curated past solutions, GH VRC, Fall 2023, Q1, pp. 60-63, sha256:6f3c1c5b64fde016c4faa1ae33a9e9c0d955683ee7c5b168226b47ed7c14cd70 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gh-201c-solutions.pdf; SOA Exam GH 201-C curated workbook, tabs GH VRC Fall 23 #1, GH VRC Fall 23 #1 Data Exh 1, GH VRC Fall 23 #1 Data Exh 2, GH VRC Fall 23 #1 Data Exh 3, GH VRC Fall 23 #1 SOLUTION, sha256:50e5127ddf8430ef4794b5cbc10939be3db7de1731fb7f9e56ea5f08c45314d1 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gh-201c-excel.xlsx
- note: The question and answer match the SOA's. 1 point in the SOA's own text is noted as open.
