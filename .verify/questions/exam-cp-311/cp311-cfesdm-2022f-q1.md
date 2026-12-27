---
target: questions/exam-cp-311/cp311-cfesdm-2022f-q1.md
created: 2026-12-23
---

## [F-001] Lines and lists had run together
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T22:15Z/47d3
- date: 2026-12-23
- severity: nit
- status: open
- locus: Stem and answers
- claim: Some lines and list items of the print were joined or split.
- evidence: The layout was restored from the SOA questions file, from p. 36, and the solutions file.
- source_rank: 1
- proposed_action: Copied from the SOA document.
- applied: true
- fingerprint: 99f3acc5ff20

## [F-001/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T22:15Z/47d3
- date: 2026-12-23
- resolves: F-001
- status: resolved
- note: Fixed in the file from the source named in the evidence.

## [F-002] The bands of the DICE score differ from the original
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T22:15Z/47d3
- date: 2026-12-23
- severity: nit
- status: open
- locus: Part a (ii), answer
- claim: Scores of 17 and above are likely to fail.
- evidence: The article by Sirkin, Keenan and Jackson puts 7 to 14 in the Win Zone, above 14 and below 17 in the Worry Zone, and above 17 in the Woe Zone. The two agree except at exactly 17.
- source_rank: 1
- proposed_action: No change needed.
- applied: false
- fingerprint: 5a39827be9e5

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-23T22:15Z/47d3
- date: 2026-12-23
- status_set: verified
- confidence: high
- checks_run: Stem, tables, parts, points and answers compared with the print; calculations done again in code; tags and syllabus fit checked
- sources_checked: SOA, CP 311 Curated Past Exam Questions, p. 36, sha256:fea92d911a4f1c5a91865eaf72c9c2a0215a3edbb4c17f7a27f5991e9c116402 — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-cp-311-questions.pdf; SOA, CP 311 Curated Past Exam Solutions, pp. 62-67 of the file, sha256:b1f5e105659cf4f39462b3320053a1dfb793f932d4b3a2edfbceffe45728308f — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-cp-311-solutions.pdf
