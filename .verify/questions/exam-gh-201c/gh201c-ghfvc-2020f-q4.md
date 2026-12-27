---
target: questions/exam-gh-201c/gh201c-ghfvc-2020f-q4.md
created: 2026-12-23
---

## [F-001] A heading was missing
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T15:31Z/2391
- date: 2026-12-23
- severity: minor
- status: open
- locus: Part a, answer
- claim: The first list had no heading saying it covers Old Age Security.
- evidence: The SOA's solution prints Old Age Security (OAS) above it.
- source_rank: 1
- proposed_action: Put the heading back.
- applied: true
- fingerprint: 8f829a9dc4ce

## [F-001/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T15:31Z/2391
- date: 2026-12-23
- resolves: F-001
- status: resolved
- note: Put the heading back.

## [F-002] A figure needed for the answer is only in the case study
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T15:31Z/2391
- date: 2026-12-23
- severity: minor
- status: open
- locus: Part e, question
- claim: The Employment Insurance maximum is not given, and the case study for this sitting is not on the page.
- evidence: Diana's $573.27 a week is 55% of $54,200 divided by 52. $54,200 is the 2020 maximum insurable earnings.
- source_rank: 1
- proposed_action: Say in part e that maximum insurable earnings are $54,200.
- applied: false
- fingerprint: 13660bac006a

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-23T15:31Z/2391
- date: 2026-12-23
- status_set: verified
- confidence: high
- checks_run: question, tables, numbers, points, answer and commentary compared with the SOA's PDFs; the weekly benefits in part e recomputed; concept tags, learning objective and current syllabus coverage
- sources_checked: SOA Exam GH 201-C curated past questions, GH FVCC, Fall 2020, Q4, pp. 137-138, sha256:617267835231680e059d70d4c538ce7186bcd806cea54f6429ae08bef429fb0a — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-gh-201c-questions.pdf; SOA Exam GH 201-C curated past solutions, GH FVCC, Fall 2020, Q4, pp. 250-254, sha256:6f3c1c5b64fde016c4faa1ae33a9e9c0d955683ee7c5b168226b47ed7c14cd70 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gh-201c-solutions.pdf
- note: The question and answer match the SOA's. 1 point in the SOA's own text is noted as open.
