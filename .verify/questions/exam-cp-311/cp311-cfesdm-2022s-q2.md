---
target: questions/exam-cp-311/cp311-cfesdm-2022s-q2.md
created: 2026-12-23
---

## [F-001] The plan table was broken
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T22:15Z/47d3
- date: 2026-12-23
- severity: minor
- status: open
- locus: Part b
- claim: Columns of the table of goals and measures had run together.
- evidence: The table was rebuilt from the SOA questions file, p. 50.
- source_rank: 1
- proposed_action: Copied from the SOA document.
- applied: true
- fingerprint: 50f14cb40a2f

## [F-001/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T22:15Z/47d3
- date: 2026-12-23
- resolves: F-001
- status: resolved
- note: Fixed in the file from the source named in the evidence.

## [F-002] Tagged with a concept it does not test
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T22:15Z/47d3
- date: 2026-12-23
- severity: minor
- status: open
- locus: Concept tags
- claim: The question was tagged Organic Growth.
- evidence: The parts are about performance management and the five principles of cultural change. The tag was removed.
- source_rank: 1
- proposed_action: Remove the tag.
- applied: true
- fingerprint: c2bcfb127a9f

## [F-002/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T22:15Z/47d3
- date: 2026-12-23
- resolves: F-002
- status: resolved
- note: Fixed in the file from the source named in the evidence.

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-23T22:15Z/47d3
- date: 2026-12-23
- status_set: verified
- confidence: high
- checks_run: Stem, tables, parts, points and answers compared with the print; calculations done again in code; tags and syllabus fit checked
- sources_checked: SOA, CP 311 Curated Past Exam Questions, p. 50, sha256:fea92d911a4f1c5a91865eaf72c9c2a0215a3edbb4c17f7a27f5991e9c116402 — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-cp-311-questions.pdf; SOA, CP 311 Curated Past Exam Solutions, pp. 84-86 of the file, sha256:b1f5e105659cf4f39462b3320053a1dfb793f932d4b3a2edfbceffe45728308f — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-cp-311-solutions.pdf
