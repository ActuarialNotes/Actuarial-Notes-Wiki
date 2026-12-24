---
target: questions/exam-cp-312/cp312-cfefd-2020f-q4.md
created: 2026-12-23
---

## [F-001] Page headings in the text
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T01:41Z/49b2
- date: 2026-12-23
- severity: nit
- status: open
- locus: parts a and d
- claim: '4. Fall 2020 Continued' stood in the questions.
- evidence: It is the heading of a new page in the SOA PDF, not part of the question. Deleted.
- source_rank: 1
- applied: true
- fingerprint: b93190a0b2d3

## [F-002] The SOA's working for part e uses other forecast means
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T01:41Z/49b2
- date: 2026-12-23
- severity: major
- status: open
- locus: part e, explanation
- claim: The answer gives 0.80 for all five days, using means of 2,925 for T+1 and 2,958 for T+3.
- evidence: The question (curated questions, PDF p. 64) gives means of 5,665 for T+1 and 4,051 for T+3. With those the two values are 0.20, so the five are 0.80, 0.20, 0.80, 0.20 and 0.80. The conclusion that the model needs investigating still stands, since only two values occur.
- source_rank: 1
- proposed_action: Keep the SOA answer and add a marked note: T+1 and T+3 are 0.20 on the figures in the question.
- applied: false
- fingerprint: ed623247fa01

## [F-001/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T01:41Z/49b2
- date: 2026-12-23
- resolves: F-001
- status: resolved
- note: Fixed on the page from the source named in the finding.

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-23T01:41Z/49b2
- date: 2026-12-23
- status_set: verified
- confidence: high
- checks_run: Every stem, table, part, point value, answer and commentary compared word by word with the SOA PDFs; parts and sentences the SOA has struck out checked against its page marks; concept tags read against the question. Recomputed the five normal cdf values in part e from the table in the question: 0.80, 0.20, 0.80, 0.20, 0.80; see the finding.
- sources_checked: SOA, CP 312 curated past exam questions, PDF pp. 62–64, sha256:5af15c0e1198fa330fe314bc5c669e54b30dce5aeed74e2e8e138beb7ff139dc — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-cp-312-questions.pdf; SOA, CP 312 curated past exam solutions, PDF pp. 106–111, sha256:dd6974f1322d3433c20d48deaae9d8aaa57ff926c2c6b727ee7aba707db9fa7c — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-cp-312-solutions.pdf

## [F-002/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T01:43Z/b689-b
- date: 2026-12-23
- resolves: F-002
- status: resolved
- note: The editor's note after the answer gives 0.80, 0.20, 0.80, 0.20, 0.80 and says the conclusion holds. Recomputed and right.

## [C-002] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-23T01:43Z/b689-b
- date: 2026-12-23
- status_set: verified
- confidence: high
- checks_run: Every stem, table, part, point value, answer and commentary compared word by word with the SOA PDFs; parts and sentences the SOA has struck out checked against its page marks; concept tags read against the question. Recomputed the five normal cdf values in part e from the table in the question: 0.80, 0.20, 0.80, 0.20, 0.80. The editor's notes recomputed and read in place: each follows the text it corrects.
- sources_checked: SOA, CP 312 curated past exam questions, PDF pp. 62–64, sha256:5af15c0e1198fa330fe314bc5c669e54b30dce5aeed74e2e8e138beb7ff139dc — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-cp-312-questions.pdf; SOA, CP 312 curated past exam solutions, PDF pp. 106–111, sha256:dd6974f1322d3433c20d48deaae9d8aaa57ff926c2c6b727ee7aba707db9fa7c — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-cp-312-solutions.pdf
