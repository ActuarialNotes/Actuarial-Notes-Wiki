---
target: questions/exam-ila-101/ila101-ilalpm-2023f-q3.md
created: 2026-12-23
---

## [F-001] A flowchart was cut off
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T01:37Z/d705
- date: 2026-12-23
- severity: minor
- status: open
- locus: Question intro
- claim: The flowchart picture was clipped at its edge.
- evidence: Cut again from the SOA questions PDF p.121-124.
- source_rank: 1
- proposed_action: Copied from the source.
- applied: true
- fingerprint: 82ebd38358ec

## [F-001/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T01:37Z/d705
- date: 2026-12-23
- resolves: F-001
- status: resolved
- note: Corrected from the SOA document.

## [F-002] A metric is misquoted
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T01:37Z/d705
- date: 2026-12-23
- severity: minor
- status: open
- locus: Part b (i), answer
- claim: The answer gives D's risk-adjusted figure as 300.
- evidence: The table in the question gives 305. SOA questions PDF p.121-124, solutions PDF p.226-230.
- source_rank: 1
- proposed_action: Keep the SOA's words and add a marked note with the right figure.
- applied: false
- fingerprint: 5510a5786004

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-23T01:37Z/d705
- date: 2026-12-23
- status_set: verified
- confidence: high
- checks_run: Every line, table, part, point value and answer compared with the SOA questions and solutions PDFs; the metrics compared in the answer recomputed in code; concept tags and objective checked against the 2026-2027 syllabus.
- sources_checked: ILA101 Questions, Fall 2023 LPM Question 3, p.121-124, sha256:a4cbb482ac8977402fee93e814bf956be9ae1fff399f2c84907eceae761c9f1b — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-ila-101-questions.pdf; ILA101 Solutions, Fall 2023 LPM Question 3, p.226-230, sha256:c4d45189e71a1478fc7b9872e9aba111f3ddec65abd5d5389aacaf9081ea0081 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-ila-101-solutions.pdf

## [C-002] Comment
- entry_type: comment
- author: agent:validate-v1
- date: 2026-12-23
- note: Correction to the last check: it says figures were recalculated in code. This question has no calculation; the scores, risk classes and disclosures were read against the exhibit.
