---
target: questions/exam-cp-351/cp351-ilalam-2024f-q4.md
created: 2026-12-23
---

## [F-001] Change in Security B rounded down
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T01:03Z/5441
- date: 2026-12-23
- severity: nit
- status: open
- locus: Part b, explanation
- claim: Portfolio B changes by 0.8 in Scenario X and -0.8 in Scenario Z.
- evidence: The solutions PDF (CP 351 curated past exam solutions, p.67) prints 0.8; the SOA's workbook (tab ILA LAM F24 Q4 (b)(i)) prints 0.86. Recomputed: (3.30 - 1.32) x 0.2% x 217.91 = 0.86.
- source_rank: 1
- proposed_action: Keep the SOA's words and note 0.86.
- applied: false
- fingerprint: 4ebef0908ccb

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-23T01:03Z/5441
- date: 2026-12-23
- status_set: verified
- confidence: high
- checks_run: line-by-line text comparison with the SOA's question and solution PDFs both ways; part points; answer placement; tables and pictures against the page; figures recomputed; objective and concept tags read against the question
- sources_checked: CP 351 curated past exam questions (version 2026-1), p.45-46, sha256:294df5ee4ab8f2a8cdb68535dd84a645de4e972e8f6c870a1bfff1daacc9a51d — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-cp-351-questions.pdf; CP 351 curated past exam solutions, p.66-70, sha256:9b75259780f5668a525a4feb4ab8f8f6761b26434f521077276f0b626341bb8d — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-cp-351-solutions.pdf; CP 351 curated past exam workbook, tab ILA LAM F24 Q4 (b)(i), sha256:5d28bb3f45dae8baae552e175276cbc027f70f7075e8bc5ebe4a20476b4be79e — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-cp-351-excel.xlsx
- note: Recomputed: key rate durations 1.32, 2.38 and 3.30; changes 1.04, 0.86 and 3.05.
