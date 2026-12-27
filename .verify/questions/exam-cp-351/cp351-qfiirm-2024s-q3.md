---
target: questions/exam-cp-351/cp351-qfiirm-2024s-q3.md
created: 2026-12-23
---

## [F-001] Prompt shown as a picture
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T01:03Z/5441
- date: 2026-12-23
- severity: nit
- status: open
- locus: Part a, prompt
- claim: The text of (i) was a picture.
- evidence: CP 351 curated past exam questions, p.31.
- source_rank: 1
- proposed_action: Match the published page.
- applied: true
- fingerprint: c7c7261f0fc6

## [F-001/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T01:03Z/5441
- date: 2026-12-23
- resolves: F-001
- status: resolved
- note: Corrected on the page to match the SOA's document.

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-23T01:03Z/5441
- date: 2026-12-23
- status_set: verified
- confidence: high
- checks_run: line-by-line text comparison with the SOA's question and solution PDFs both ways; part points; answer placement; tables and pictures against the page; figures recomputed; objective and concept tags read against the question
- sources_checked: CP 351 curated past exam questions (version 2026-1), p.31-32, sha256:294df5ee4ab8f2a8cdb68535dd84a645de4e972e8f6c870a1bfff1daacc9a51d — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-cp-351-questions.pdf; CP 351 curated past exam solutions, p.40-43, sha256:9b75259780f5668a525a4feb4ab8f8f6761b26434f521077276f0b626341bb8d — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-cp-351-solutions.pdf; CP 351 curated past exam workbook, tab QFI IRM S24 Q3, sha256:5d28bb3f45dae8baae552e175276cbc027f70f7075e8bc5ebe4a20476b4be79e — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-cp-351-excel.xlsx
- note: Recomputed from the twelve prices: -0.02029, 0.15798 and 0.2548.

## [F-002] Share price of 40 written as 0.4
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T01:03Z/5441
- date: 2026-12-23
- severity: nit
- status: open
- locus: Part a, explanation
- claim: The probability is headed Pr(S > 0.4).
- evidence: As published (CP 351 curated past exam solutions, p.41). The question asks for a price above $40, and the working uses 40: the result, 0.2548, is right.
- source_rank: 1
- proposed_action: Keep the SOA's words and add a note.
- applied: false
- fingerprint: 3db45d8180e0

## [C-002] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-23T01:43Z/c8b2
- date: 2026-12-23
- status_set: verified
- confidence: high
- checks_run: line breaks compared with the SOA's PDF
- sources_checked: CP 351 curated past exam questions (version 2026-1), p.31-32, sha256:294df5ee4ab8f2a8cdb68535dd84a645de4e972e8f6c870a1bfff1daacc9a51d — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-cp-351-questions.pdf; CP 351 curated past exam solutions, p.40-43, sha256:9b75259780f5668a525a4feb4ab8f8f6761b26434f521077276f0b626341bb8d — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-cp-351-solutions.pdf; CP 351 curated past exam workbook, tab QFI IRM S24 Q3, sha256:5d28bb3f45dae8baae552e175276cbc027f70f7075e8bc5ebe4a20476b4be79e — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-cp-351-excel.xlsx
- note: The word "or" between the two model answers is back on its own line, as the SOA prints it. The text is now the same as at the last check.
