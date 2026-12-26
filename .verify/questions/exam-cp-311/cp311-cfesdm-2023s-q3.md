---
target: questions/exam-cp-311/cp311-cfesdm-2023s-q3.md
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
- evidence: The layout was restored from the SOA questions file, from p. 32, and the solutions file.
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

## [F-002] Frenz is called an underperformer against the wrong benchmark
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T22:15Z/47d3
- date: 2026-12-23
- severity: major
- status: open
- locus: Part (iv), answer
- claim: The answer says Frenz is under 60% and so is underperforming.
- evidence: The question gives an industry average of 40%. Frenz has 55.6% and 48.4%, both above it.
- source_rank: 1
- proposed_action: Add a marked note giving the right figure. The published words stay.
- applied: false
- fingerprint: a6620e3886d1

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-23T22:15Z/47d3
- date: 2026-12-23
- status_set: verified
- confidence: high
- checks_run: Stem, tables, parts, points and answers compared with the print; calculations done again in code; tags and syllabus fit checked
- sources_checked: SOA, CP 311 Curated Past Exam Questions, p. 32, sha256:fea92d911a4f1c5a91865eaf72c9c2a0215a3edbb4c17f7a27f5991e9c116402 — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-cp-311-questions.pdf; SOA, CP 311 Curated Past Exam Solutions, pp. 56-58 of the file, sha256:b1f5e105659cf4f39462b3320053a1dfb793f932d4b3a2edfbceffe45728308f — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-cp-311-solutions.pdf

## [F-002/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T22:18Z/b905
- date: 2026-12-23
- resolves: F-002
- status: resolved
- note: An editor's note beside the answer now gives the right figure or wording. The note was worked again and is right.

## [C-002] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-23T22:18Z/b905
- date: 2026-12-23
- status_set: verified
- confidence: high
- checks_run: Editor's notes compared with the SOA's print and worked again in code; the rest of the file is unchanged since the last check
- sources_checked: SOA, CP 311 Curated Past Exam Questions, p. 32, sha256:fea92d911a4f1c5a91865eaf72c9c2a0215a3edbb4c17f7a27f5991e9c116402 — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-cp-311-questions.pdf; SOA, CP 311 Curated Past Exam Solutions, pp. 56-58 of the file, sha256:b1f5e105659cf4f39462b3320053a1dfb793f932d4b3a2edfbceffe45728308f — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-cp-311-solutions.pdf
