---
target: questions/exam-cp-311/cp311-cfesdm-2023f-q5.md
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
- evidence: The layout was restored from the SOA questions file, from p. 23, and the solutions file.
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

## [F-002] The table of states repeats two states and leaves two out
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T22:15Z/47d3
- date: 2026-12-23
- severity: major
- status: open
- locus: Part f, answer
- claim: States 1 and 2 are the same, and states 3 and 4 are the same.
- evidence: Each fuel cost can occur with each level of demand. The four states are fuel of 50,000 or 500,000, each with a refund of $50 up to 7,500 and with a refund of $200 up to 10,000, at 0.25 each. The objective in part g uses these four.
- source_rank: 1
- proposed_action: Add a marked note giving the right figure. The published words stay.
- applied: false
- fingerprint: 205b57ee30c7

## [F-003] The sign of the fixed cost is wrong in the margin limit
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T22:15Z/47d3
- date: 2026-12-23
- severity: major
- status: open
- locus: Part b, answer
- claim: The profit margin limit has +340,000 in the numerator.
- evidence: Revenue of 35B + 184E + 10,000 less costs of 350,000 gives 35B + 184E - 340,000. Part d uses the right sign.
- source_rank: 1
- proposed_action: Add a marked note giving the right figure. The published words stay.
- applied: false
- fingerprint: 7b2de03ad08e

## [F-004] The prices in part d are one of many best answers
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T22:15Z/47d3
- date: 2026-12-23
- severity: minor
- status: open
- locus: Part d, answer
- claim: The best prices are B = 5,277 and E = 1,055, where the two limits cross.
- evidence: Revenue and the margin limit both depend only on 35B + 184E less fixed amounts, so every point on the margin limit that meets B <= 5E earns the same profit. The crossing point is one of them. The answer also prints 34,0000 for 340,000.
- source_rank: 1
- proposed_action: Add a marked note giving the right figure. The published words stay.
- applied: false
- fingerprint: eb60e4ec46eb

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-23T22:15Z/47d3
- date: 2026-12-23
- status_set: verified
- confidence: high
- checks_run: Stem, tables, parts, points and answers compared with the print; calculations done again in code; tags and syllabus fit checked
- sources_checked: SOA, CP 311 Curated Past Exam Questions, p. 23, sha256:fea92d911a4f1c5a91865eaf72c9c2a0215a3edbb4c17f7a27f5991e9c116402 — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-cp-311-questions.pdf; SOA, CP 311 Curated Past Exam Solutions, pp. 36-40 of the file, sha256:b1f5e105659cf4f39462b3320053a1dfb793f932d4b3a2edfbceffe45728308f — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-cp-311-solutions.pdf

## [F-002/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T22:18Z/b905
- date: 2026-12-23
- resolves: F-002
- status: resolved
- note: An editor's note beside the answer now gives the right figure or wording. The note was worked again and is right.

## [F-003/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T22:18Z/b905
- date: 2026-12-23
- resolves: F-003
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
- sources_checked: SOA, CP 311 Curated Past Exam Questions, p. 23, sha256:fea92d911a4f1c5a91865eaf72c9c2a0215a3edbb4c17f7a27f5991e9c116402 — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-cp-311-questions.pdf; SOA, CP 311 Curated Past Exam Solutions, pp. 36-40 of the file, sha256:b1f5e105659cf4f39462b3320053a1dfb793f932d4b3a2edfbceffe45728308f — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-cp-311-solutions.pdf
