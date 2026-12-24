---
target: questions/exam-cp-341/cp341-ilalpm-2024f-q5.md
created: 2026-12-23
---

## [F-001] The answer to (i) was missing
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T01:08Z/9fa7
- date: 2026-12-23
- severity: major
- status: open
- locus: Part c, explanation
- claim: The answer began at (ii); the minimum expense allowance was never given.
- evidence: CP 341 curated Excel workbook, tab "A LPM Fall 2024 5(c)", rows 63-96: the allowance is 8,958, which is 99.533% of the ceded premium of 9,000. Recomputed: 11,403 + 90 - 2,535 = 8,958.
- source_rank: 1
- proposed_action: Match the published page.
- applied: true
- fingerprint: d9cc99c8bdec

## [F-001/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T01:08Z/9fa7
- date: 2026-12-23
- resolves: F-001
- status: resolved
- note: Added the SOA's table and result for (i), and set the table for (ii) in one piece.

## [F-002] Statement tables broken into pieces
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T01:08Z/9fa7
- date: 2026-12-23
- severity: nit
- status: open
- locus: Stem and part d, tables
- claim: The income statements were cut into separate tables with a data row as the header, and the gain from operations was a line of dots.
- evidence: CP 341 curated Excel workbook, tab "A LPM Fall 2024 5(d)", rows 16-33 and 70-94: each is one table.
- source_rank: 1
- proposed_action: Match the published page.
- applied: true
- fingerprint: b517e409aa46

## [F-002/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T01:08Z/9fa7
- date: 2026-12-23
- resolves: F-002
- status: resolved
- note: Joined them.

## [F-003] The SOA labels the maximum rate as the maximum increase
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T01:08Z/9fa7
- date: 2026-12-23
- severity: minor
- status: open
- locus: Part d, explanation, last table
- claim: The table gives 90% as the maximum increase ABC could accept per 1,000 of ceded face.
- evidence: A ceded premium of 540 on 600,000 of ceded face is 0.90 per 1,000, the highest second-year rate. The question asks for the increase, and the proposed rate is 0.80, so the increase is 0.10 per 1,000. The SOA workbook (tab "A LPM Fall 2024 5(d)") prints 90% and $0.90, as the page does.
- source_rank: 1
- proposed_action: Keep the SOA's figures and add a note that 0.90 is the rate and 0.10 the increase.
- applied: false
- fingerprint: 78e2f8b59dc0

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-23T01:08Z/9fa7
- date: 2026-12-23
- status_set: verified
- confidence: high
- checks_run: text comparison with the publisher's question and solution documents both ways; part points; answer placement; tables and pictures against the page; figures recomputed; objective and concept tags read against the question
- sources_checked: Exam CP 341 curated past exam questions and solutions, p.6-9, sha256:63142c2f1fd6b6a54b0e0220dc587de5f0cd284dfbf58fadc123b1d8e13bbbde — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-cp-341-questions-solutions.pdf; Exam CP 341 curated questions, Excel workbook, tab for this question, sha256:8864b4071364677a75cad749a5a4a0ec54d3502edd6f00ee48acbd4f7be13209 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-cp-341-excel.xlsx
- note: Recomputed and agreed: 8,958, 99.533%, -478, 522 and 540. Open notes are on the SOA's own document.

## [F-003/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T01:24Z/efb5
- date: 2026-12-23
- resolves: F-003
- status: resolved
- note: The editor's note beside the table says 0.90 is the rate and 0.10 per 1,000 the increase.

## [C-002] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-23T01:24Z/efb5
- date: 2026-12-23
- status_set: verified
- confidence: high
- checks_run: editor's note: figures recomputed, compared with the SOA's solution, and its place on the page; the rest as in the earlier check
- sources_checked: Exam CP 341 curated past exam questions and solutions, p.6-9, sha256:63142c2f1fd6b6a54b0e0220dc587de5f0cd284dfbf58fadc123b1d8e13bbbde — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-cp-341-questions-solutions.pdf; Exam CP 341 curated questions, Excel workbook, tab for this question, sha256:8864b4071364677a75cad749a5a4a0ec54d3502edd6f00ee48acbd4f7be13209 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-cp-341-excel.xlsx
- note: Recomputed and agreed: 540 / 600 = 0.90, less 0.80 = 0.10.
