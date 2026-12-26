---
target: questions/exam-cp-351/cp351-ilalam-2023s-q3.md
created: 2026-12-23
---

## [F-001] Skipped part not explained
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T01:03Z/5441
- date: 2026-12-23
- severity: nit
- status: open
- locus: top of the question
- claim: The page had no part (a) and did not say why.
- evidence: CP 351 curated past exam questions, p.42-43: the SOA prints the question for this exam without part (a).
- source_rank: 1
- proposed_action: Match the published page.
- applied: true
- fingerprint: fdb3d3ccd360

## [F-001/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T01:03Z/5441
- date: 2026-12-23
- resolves: F-001
- status: resolved
- note: Corrected on the page to match the SOA's document.

## [F-002] Comments on another part
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T01:03Z/5441
- date: 2026-12-23
- severity: nit
- status: open
- locus: Part b, examiner report
- claim: Two paragraphs were about a part that asked for critiques of statements, which this page doesn't have.
- evidence: CP 351 curated past exam solutions, p.60: they are the comments on part (a).
- source_rank: 1
- proposed_action: Match the published page.
- applied: true
- fingerprint: 1346f2c16bc9

## [F-002/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T01:03Z/5441
- date: 2026-12-23
- resolves: F-002
- status: resolved
- note: Corrected on the page to match the SOA's document.

## [F-003] A percentage that doesn't match its result
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T01:03Z/5441
- date: 2026-12-23
- severity: nit
- status: open
- locus: Part b, explanation
- claim: New liability value_2 = [1 + (-1.67%)] * 100 million = $97.39.
- evidence: As published (CP 351 curated past exam solutions, p.61). The table below it gives -2.615%, which is what the key rate durations and Shock 2 give, and 1 - 2.615% is $97.39 million. In (ii), Shock 2 is described as a fall in short rates, but the 1-year rate rises by 70 basis points.
- source_rank: 1
- proposed_action: Keep the SOA's words and add a note.
- applied: false
- fingerprint: 644c7bb724c5

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-23T01:03Z/5441
- date: 2026-12-23
- status_set: verified
- confidence: high
- checks_run: line-by-line text comparison with the SOA's question and solution PDFs both ways; part points; answer placement; tables and pictures against the page; figures recomputed; objective and concept tags read against the question
- sources_checked: CP 351 curated past exam questions (version 2026-1), p.42-43, sha256:294df5ee4ab8f2a8cdb68535dd84a645de4e972e8f6c870a1bfff1daacc9a51d — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-cp-351-questions.pdf; CP 351 curated past exam solutions, p.59-62, sha256:9b75259780f5668a525a4feb4ab8f8f6761b26434f521077276f0b626341bb8d — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-cp-351-solutions.pdf; CP 351 curated past exam workbook, tab ILA LAM S23 Q3(b)(i), sha256:5d28bb3f45dae8baae552e175276cbc027f70f7075e8bc5ebe4a20476b4be79e — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-cp-351-excel.xlsx
- note: Recomputed: surplus changes 0.050, -0.635 and -2.584.
