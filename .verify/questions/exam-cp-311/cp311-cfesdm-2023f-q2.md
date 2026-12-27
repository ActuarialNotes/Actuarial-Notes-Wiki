---
target: questions/exam-cp-311/cp311-cfesdm-2023f-q2.md
created: 2026-12-23
---

## [F-001] The answer to part a held the wrong table
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T22:15Z/47d3
- date: 2026-12-23
- severity: major
- status: open
- locus: Part a; part b
- claim: Part a showed a balance sheet from the case study in place of the valuation, and part b lacked three inputs that only the workbook gives.
- evidence: The workbook tab F23 - 2(a)(b) Sol - calcs values Snappy at 44,524.3 and Snarky at 6,681.5. The exam tab gives a cost of debt of 5%, a risk-free rate of 4.5% and a risk premium of 4%. Both are now in the text.
- source_rank: 1
- proposed_action: Copied from the SOA document.
- applied: true
- fingerprint: 6ffb4dea960f

## [F-001/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T22:15Z/47d3
- date: 2026-12-23
- resolves: F-001
- status: resolved
- note: Fixed in the file from the source named in the evidence.

## [F-002] The combined firm is discounted at the wrong rate
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T22:15Z/47d3
- date: 2026-12-23
- severity: major
- status: open
- locus: Part b (i), answer
- claim: The value of synergy is 13,067.6.
- evidence: The workbook works out a cost of capital of 7.35% for the combined firm, and uses it in the terminal value. It then discounts every cash flow at 8.34%, the rate for Snarky alone. With 7.35% throughout, the combined firm is worth 67,094.2 and the synergy is 15,888.3. The recommendation does not change.
- source_rank: 1
- proposed_action: Add a marked note giving the right figure. The published words stay.
- applied: false
- fingerprint: 302f20b4915b

## [F-003] The returns on capital in the answer are costs of capital
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T22:15Z/47d3
- date: 2026-12-23
- severity: major
- status: open
- locus: Part b (ii), answer
- claim: The answer gives a return on capital of 7.31% for Snappy and 7.35% for the combined firm.
- evidence: 7.35% is the combined cost of capital in the workbook, and 7.31% is Snappy's, from a cost of equity of 7.7% and debt at 5% before tax. After tax, the return on capital is 3,781 x 0.75 / 15,000 = 18.9% for Snappy and 4,581 x 0.75 / 16,500 = 20.8% for the combined firm. The return still rises.
- source_rank: 1
- proposed_action: Add a marked note giving the right figure. The published words stay.
- applied: false
- fingerprint: 9a24b915a961

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-23T22:15Z/47d3
- date: 2026-12-23
- status_set: verified
- confidence: high
- checks_run: Stem, tables, parts, points and answers compared with the print; calculations done again in code; tags and syllabus fit checked
- sources_checked: SOA, CP 311 Curated Past Exam Questions, p. 20, sha256:fea92d911a4f1c5a91865eaf72c9c2a0215a3edbb4c17f7a27f5991e9c116402 — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-cp-311-questions.pdf; SOA, CP 311 Curated Past Exam Solutions, pp. 33-35 of the file, sha256:b1f5e105659cf4f39462b3320053a1dfb793f932d4b3a2edfbceffe45728308f — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-cp-311-solutions.pdf; SOA, CP 311 curated past exam workbook, tabs F23 Q2 (a)(b) and F23 - 2(a)(b) Sol - calcs, sha256:971627d931c22476a8f4262e3e7c1327f355c87ce5861b4bf84dcf955a975aa2 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-cp-311-excel.xlsx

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
- sources_checked: SOA, CP 311 Curated Past Exam Questions, p. 20, sha256:fea92d911a4f1c5a91865eaf72c9c2a0215a3edbb4c17f7a27f5991e9c116402 — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-cp-311-questions.pdf; SOA, CP 311 Curated Past Exam Solutions, pp. 33-35 of the file, sha256:b1f5e105659cf4f39462b3320053a1dfb793f932d4b3a2edfbceffe45728308f — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-cp-311-solutions.pdf; SOA, CP 311 curated past exam workbook, tabs F23 Q2 (a)(b) and F23 - 2(a)(b) Sol - calcs, sha256:971627d931c22476a8f4262e3e7c1327f355c87ce5861b4bf84dcf955a975aa2 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-cp-311-excel.xlsx
