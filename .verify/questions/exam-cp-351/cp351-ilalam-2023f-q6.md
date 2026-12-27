---
target: questions/exam-cp-351/cp351-ilalam-2023f-q6.md
created: 2026-12-23
---

## [F-001] Part c folded into Part a
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T01:03Z/5441
- date: 2026-12-23
- severity: major
- status: open
- locus: Parts a and c
- claim: Part c's prompt, answer and comments were inside Part a, followed by the answer to a part (d) that isn't asked. The points were 1 instead of 2.
- evidence: CP 351 curated past exam questions, p.44, prints (a) and (c), 1 point each, and no (d); CP 351 curated past exam solutions, pp.63-65.
- source_rank: 1
- proposed_action: Match the published page.
- applied: true
- fingerprint: e0c0322db0a4

## [F-001/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T01:03Z/5441
- date: 2026-12-23
- resolves: F-001
- status: resolved
- note: Corrected on the page to match the SOA's document.

## [F-002] Skipped part not explained
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T01:03Z/5441
- date: 2026-12-23
- severity: nit
- status: open
- locus: top of the question
- claim: The page had no part (b) and did not say why.
- evidence: CP 351 curated past exam questions, p.44: the SOA prints the question for this exam without part (b).
- source_rank: 1
- proposed_action: Match the published page.
- applied: true
- fingerprint: 29b901ba0700

## [F-002/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T01:03Z/5441
- date: 2026-12-23
- resolves: F-002
- status: resolved
- note: Corrected on the page to match the SOA's document.

## [F-003] The published par value is divided by the price twice
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T01:03Z/5441
- date: 2026-12-23
- severity: major
- status: open
- locus: Part c, explanation
- claim: Par value = 217,391 / 115 * 100 = 189,036.
- evidence: As published (CP 351 curated past exam solutions, p.64). Dollar durations here are per 100 of par, so 4.5 / 8.05 x 388,889 of old par = 217,391 is already the new bond's par value. Check: par 217,391 at 115 is worth 250,000, and 250,000 x 7 = 350,000 x 5 = 1,750,000. With par of 189,036 the new bond is worth 217,391 and 217,391 x 7 = 1,521,737, so the duration is not kept.
- source_rank: 1
- proposed_action: Keep the SOA's words and add a note that the par value is 217,391.
- applied: false
- fingerprint: a39c8dc2a8a4

## [F-004] Part (d) has an answer but no question
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T01:03Z/5441
- date: 2026-12-23
- severity: nit
- status: open
- locus: whole question
- claim: The SOA answers a part (d) on liquidity risk that its question set doesn't print.
- evidence: CP 351 curated past exam solutions, p.65, answers (d); its contents list has "6a, 6c, 6d" for 2 points, while CP 351 curated past exam questions, p.44, stops at (c).
- source_rank: 1
- proposed_action: Add part (d) if its point value can be read from the Fall 2023 paper.
- applied: false
- fingerprint: 133d996f826b

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-23T01:03Z/5441
- date: 2026-12-23
- status_set: verified
- confidence: high
- checks_run: line-by-line text comparison with the SOA's question and solution PDFs both ways; part points; answer placement; tables and pictures against the page; figures recomputed; objective and concept tags read against the question
- sources_checked: CP 351 curated past exam questions (version 2026-1), p.44, sha256:294df5ee4ab8f2a8cdb68535dd84a645de4e972e8f6c870a1bfff1daacc9a51d — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-cp-351-questions.pdf; CP 351 curated past exam solutions, p.63-65, sha256:9b75259780f5668a525a4feb4ab8f8f6761b26434f521077276f0b626341bb8d — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-cp-351-solutions.pdf; CP 351 curated past exam workbook, tab ILA LAM F23 Q6(a); ILA LAM F23 Q6(c), sha256:5d28bb3f45dae8baae552e175276cbc027f70f7075e8bc5ebe4a20476b4be79e — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-cp-351-excel.xlsx
- note: Recomputed: bond price 282,191 and Macaulay duration 8.29. Part c's published par value is wrong and has an open issue.

## [F-003/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T01:03Z/5441
- date: 2026-12-23
- resolves: F-003
- status: resolved
- note: The note gives the par value as 217,391.

## [C-002] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-23T01:03Z/5441
- date: 2026-12-23
- status_set: verified
- confidence: high
- checks_run: editor's notes recomputed and read against the source; placement; the rest of the page unchanged since the last check
- sources_checked: CP 351 curated past exam questions (version 2026-1), p.44, sha256:294df5ee4ab8f2a8cdb68535dd84a645de4e972e8f6c870a1bfff1daacc9a51d — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-cp-351-questions.pdf; CP 351 curated past exam solutions, p.63-65, sha256:9b75259780f5668a525a4feb4ab8f8f6761b26434f521077276f0b626341bb8d — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-cp-351-solutions.pdf; CP 351 curated past exam workbook, tab ILA LAM F23 Q6(a); ILA LAM F23 Q6(c), sha256:5d28bb3f45dae8baae552e175276cbc027f70f7075e8bc5ebe4a20476b4be79e — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-cp-351-excel.xlsx
- note: Recomputed: par 217,391, worth 250,000 at 115; 250,000 x 7 = 350,000 x 5.
