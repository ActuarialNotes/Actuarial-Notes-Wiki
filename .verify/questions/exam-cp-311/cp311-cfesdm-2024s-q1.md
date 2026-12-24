---
target: questions/exam-cp-311/cp311-cfesdm-2024s-q1.md
created: 2026-12-23
---

## [F-001] Answers to parts e, f and g were printed under part d
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T22:15Z/47d3
- date: 2026-12-23
- severity: major
- status: open
- locus: Parts d to g
- claim: The answers to parts e, f and g stood inside the answer to part d.
- evidence: The SOA solutions print each answer under its own part. They now stand under parts e, f and g.
- source_rank: 1
- proposed_action: Copied from the SOA document.
- applied: true
- fingerprint: 7957ec72a593

## [F-001/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T22:15Z/47d3
- date: 2026-12-23
- resolves: F-001
- status: resolved
- note: Fixed in the file from the source named in the evidence.

## [F-002] The printed total does not match the parts
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T22:15Z/47d3
- date: 2026-12-23
- severity: nit
- status: open
- locus: Points
- claim: The SOA prints a total of 25 points.
- evidence: The parts add to 20, which is the total used here.
- source_rank: 1
- proposed_action: No change needed.
- applied: false
- fingerprint: c6bb7d5b0f2a

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-23T22:15Z/47d3
- date: 2026-12-23
- status_set: verified
- confidence: high
- checks_run: Stem, tables, parts, points and answers compared with the print; calculations done again in code; tags and syllabus fit checked
- sources_checked: SOA, CP 311 Curated Past Exam Questions, p. 10, sha256:fea92d911a4f1c5a91865eaf72c9c2a0215a3edbb4c17f7a27f5991e9c116402 — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-cp-311-questions.pdf; SOA, CP 311 Curated Past Exam Solutions, pp. 19-25 of the file, sha256:b1f5e105659cf4f39462b3320053a1dfb793f932d4b3a2edfbceffe45728308f — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-cp-311-solutions.pdf; SOA, CP 311 curated past exam workbook, tabs S24 Q1 (d) and S24 - 1(d)Solution, sha256:971627d931c22476a8f4262e3e7c1327f355c87ce5861b4bf84dcf955a975aa2 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-cp-311-excel.xlsx
