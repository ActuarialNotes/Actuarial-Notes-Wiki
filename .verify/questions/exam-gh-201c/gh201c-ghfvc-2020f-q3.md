---
target: questions/exam-gh-201c/gh201c-ghfvc-2020f-q3.md
created: 2026-12-23
---

## [F-001] Pieces of tables were left loose
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T15:31Z/2391
- date: 2026-12-23
- severity: minor
- status: open
- locus: Part c, answer
- claim: A number from a formula and the notes beside two tables were printed as separate lines.
- evidence: In the SOA's PDF the number belongs to the formula image and the note sits beside each row.
- source_rank: 1
- proposed_action: Removed the loose number and printed each note once.
- applied: true
- fingerprint: 1ebf40ce0dbd

## [F-001/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T15:31Z/2391
- date: 2026-12-23
- resolves: F-001
- status: resolved
- note: Removed the loose number and printed each note once.

## [F-002] Indoor and outdoor are swapped, so the refund is wrong
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T15:31Z/2391
- date: 2026-12-23
- severity: major
- status: open
- locus: Parts c and d, answer
- claim: Part c labels the outdoor figures as indoor and the reverse. Part d(ii) then takes 40% of $109,580 for the outdoor employers and gives $54,790.
- evidence: Average age 59.1 and 527 retirees are the outdoor group in the question, so $846,839 is the outdoor cost and $109,580 the indoor one. 40% of $846,839 is $338,735. 40% of $109,580 would be $43,832, so $54,790 matches neither group.
- source_rank: 1
- proposed_action: Add a marked note swapping the labels and giving $338,735 for d(ii).
- applied: false
- fingerprint: 29e4f638dfbf

## [F-003] The refund leaves out most of the contribution
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T15:31Z/2391
- date: 2026-12-23
- severity: major
- status: open
- locus: Part d(i), answer
- claim: The answer says employers can deduct the full contribution, then takes 40% of the 2020 cost only, $382,568.
- evidence: Part c has the whole contribution of $4,439,790 paid on January 1, 2020. By the answer's own rule the refund is 40% of that, $1,775,916.
- source_rank: 1
- proposed_action: Add a marked note giving $1,775,916 on the full contribution.
- applied: false
- fingerprint: da01a32b43fb

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-23T15:31Z/2391
- date: 2026-12-23
- status_set: verified
- confidence: high
- checks_run: question, tables, numbers, points, answer and commentary compared with the SOA's PDFs; trend, aging, costs and present values for both groups, both refunds, and the asset balance in part e recomputed; concept tags, learning objective and current syllabus coverage
- sources_checked: SOA Exam GH 201-C curated past questions, GH FVCC, Fall 2020, Q3, pp. 85-87, sha256:617267835231680e059d70d4c538ce7186bcd806cea54f6429ae08bef429fb0a — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-gh-201c-questions.pdf; SOA Exam GH 201-C curated past solutions, GH FVCC, Fall 2020, Q3, pp. 161-165, sha256:6f3c1c5b64fde016c4faa1ae33a9e9c0d955683ee7c5b168226b47ed7c14cd70 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gh-201c-solutions.pdf
- note: The question and answer match the SOA's. 2 points in the SOA's own text are noted as open.

## [F-002/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T15:59Z/c0ff
- date: 2026-12-23
- resolves: F-002
- status: resolved
- note: A note on the page gives the right figure or fact.

## [F-003/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T15:59Z/c0ff
- date: 2026-12-23
- resolves: F-003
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
- sources_checked: SOA Exam GH 201-C curated past questions, GH FVCC, Fall 2020, Q3, pp. 85-87, sha256:617267835231680e059d70d4c538ce7186bcd806cea54f6429ae08bef429fb0a — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-gh-201c-questions.pdf; SOA Exam GH 201-C curated past solutions, GH FVCC, Fall 2020, Q3, pp. 161-165, sha256:6f3c1c5b64fde016c4faa1ae33a9e9c0d955683ee7c5b168226b47ed7c14cd70 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gh-201c-solutions.pdf
- note: The note says what the source says, in the right place.
