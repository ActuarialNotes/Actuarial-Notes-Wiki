---
target: questions/exam-gh-201c/gh201c-ghvrc-2023s-q5.md
created: 2026-12-23
---

## [F-001] A label stood in the question
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T15:44Z/69cf
- date: 2026-12-23
- severity: nit
- status: open
- locus: Part c(ii), question
- claim: A learning objective label was printed between (ii) and the text.
- evidence: The SOA uses it to sort questions; it isn't part of this one.
- source_rank: 1
- proposed_action: Took it out.
- applied: true
- fingerprint: 7f639db721f4

## [F-001/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T15:44Z/69cf
- date: 2026-12-23
- resolves: F-001
- status: resolved
- note: Took it out.

## [F-002] Points were missing from some parts
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T15:44Z/69cf
- date: 2026-12-23
- severity: major
- status: open
- locus: Part headings and total points
- claim: Some parts showed no points, and the question counted for 3.
- evidence: The SOA's question prints the points of each part beside a learning objective label. They add up to 7.
- source_rank: 1
- proposed_action: Moved the points into the part headings, took out the labels and set the total to 7.
- applied: true
- fingerprint: 4d97f643bbfa

## [F-002/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T15:44Z/69cf
- date: 2026-12-23
- resolves: F-002
- status: resolved
- note: Moved the points into the part headings, took out the labels and set the total to 7.

## [F-003] The question's data were missing
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T15:44Z/69cf
- date: 2026-12-23
- severity: major
- status: open
- locus: Part d, question
- claim: Part d relies on the pooling thresholds and the claims history, which the page did not show.
- evidence: The SOA's workbook gives the pooling thresholds and the claims history in tab GH VRC Spr 23 #5 DATA; the page only linked to the workbook.
- source_rank: 1
- proposed_action: Copied the pooling thresholds and the claims history from the SOA's workbook.
- applied: true
- fingerprint: 48af6b310eaf

## [F-003/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T15:44Z/69cf
- date: 2026-12-23
- resolves: F-003
- status: resolved
- note: Copied the pooling thresholds and the claims history from the SOA's workbook.

## [F-004] Answer labels were wrong
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T15:44Z/69cf
- date: 2026-12-23
- severity: minor
- status: open
- locus: Parts b, c and d, answers
- claim: Second answers were labelled (iv), first ones had no label, and the notes were numbered from (3) or (4).
- evidence: The SOA's PDF labels them (i) and (ii) and numbers each set of notes from 1.
- source_rank: 1
- proposed_action: Corrected the labels.
- applied: true
- fingerprint: ba87adf8f4b7

## [F-004/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T15:44Z/69cf
- date: 2026-12-23
- resolves: F-004
- status: resolved
- note: Corrected the labels.

## [F-005] A slip in the certificate count
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T15:44Z/69cf
- date: 2026-12-23
- severity: nit
- status: open
- locus: Part d, note 1
- claim: The note says 125 = 45 = 170.
- evidence: It means 125 + 45 = 170.
- source_rank: 1
- proposed_action: Mention this in a note.
- applied: false
- fingerprint: 9f19b7f429fe

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-23T15:44Z/69cf
- date: 2026-12-23
- status_set: verified
- confidence: high
- checks_run: question, tables, numbers, points, answer and commentary compared with the SOA's PDFs and workbook; every pooled and retained claim and the totals of $205,000, $576,500 and $670,980 recomputed; concept tags, learning objective and current syllabus coverage
- sources_checked: SOA Exam GH 201-C curated past questions, GH VRC, Spring 2023, Q5, pp. 116-117, sha256:617267835231680e059d70d4c538ce7186bcd806cea54f6429ae08bef429fb0a — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-gh-201c-questions.pdf; SOA Exam GH 201-C curated past solutions, GH VRC, Spring 2023, Q5, pp. 210-214, sha256:6f3c1c5b64fde016c4faa1ae33a9e9c0d955683ee7c5b168226b47ed7c14cd70 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gh-201c-solutions.pdf; SOA Exam GH 201-C curated workbook, tabs GH VRC Spring 23 #5, GH VRC Spr 23 #5 DATA, sha256:50e5127ddf8430ef4794b5cbc10939be3db7de1731fb7f9e56ea5f08c45314d1 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gh-201c-excel.xlsx
- note: The question and answer match the SOA's. 1 point in the SOA's own text is noted as open.
