---
target: questions/exam-cp-351/cp351-qfiirm-2023f-q7.md
created: 2026-12-23
---

## [F-001] Part a missing
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T01:03Z/5441
- date: 2026-12-23
- severity: major
- status: open
- locus: Part a
- claim: The page began at Part c, although the SOA keeps Part a for this exam. The points were 3.5 instead of 4.
- evidence: CP 351 curated past exam questions, p.2 lists "QFIIRM Fall 23, 7a, 0.5" and p.13 prints it; CP 351 curated past exam solutions, p.14, prints its answer.
- source_rank: 1
- proposed_action: Match the published page.
- applied: true
- fingerprint: 35df295a0011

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
- evidence: CP 351 curated past exam questions, p.13 and 70: the SOA prints the question for this exam without part (b).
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

## [F-003] The futures price and the LIBOR rate don't match
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T01:03Z/5441
- date: 2026-12-23
- severity: minor
- status: open
- locus: Part d, prompt
- claim: LIBOR is 3.7088% on the day the futures contract expires at $97.2912.
- evidence: As published (CP 351 curated past exam questions, p.71). At expiry the futures price is 100 less the 90-day rate, so $97.2912 goes with 2.7088%, not 3.7088%. With 2.7088% the total is 99.3359 x (1 + 2.7088%/4) = $100.0086 million, against the published $100.2569 million.
- source_rank: 1
- proposed_action: Keep the SOA's figures and add a note.
- applied: false
- fingerprint: 79a4fb28d221

## [F-004] The answer is numbered (iv) and (v)
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T01:03Z/5441
- date: 2026-12-23
- severity: nit
- status: open
- locus: Part d, explanation
- claim: The answers to (i) and (ii) are numbered (iv) and (v).
- evidence: As published (CP 351 curated past exam solutions, p.102).
- source_rank: 1
- proposed_action: Keep the SOA's numbering and add a note.
- applied: false
- fingerprint: c7c0e7b03134

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-23T01:03Z/5441
- date: 2026-12-23
- status_set: verified
- confidence: high
- checks_run: line-by-line text comparison with the SOA's question and solution PDFs both ways; part points; answer placement; tables and pictures against the page; figures recomputed; objective and concept tags read against the question
- sources_checked: CP 351 curated past exam questions (version 2026-1), p.13, 70-71, sha256:294df5ee4ab8f2a8cdb68535dd84a645de4e972e8f6c870a1bfff1daacc9a51d — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-cp-351-questions.pdf; CP 351 curated past exam solutions, p.14, 102-103, sha256:9b75259780f5668a525a4feb4ab8f8f6761b26434f521077276f0b626341bb8d — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-cp-351-solutions.pdf; CP 351 curated past exam workbook, tab QFI IRM F23 Q7, sha256:5d28bb3f45dae8baae552e175276cbc027f70f7075e8bc5ebe4a20476b4be79e — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-cp-351-excel.xlsx
- note: Recomputed: 4.61%, 98.8606, 0.4753, 99.3359 and 100.2569.

## [F-003/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T01:03Z/5441
- date: 2026-12-23
- resolves: F-003
- status: resolved
- note: The note says the two figures don't match and gives the result at 2.7088%.

## [C-002] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-23T01:03Z/5441
- date: 2026-12-23
- status_set: verified
- confidence: high
- checks_run: editor's notes recomputed and read against the source; placement; the rest of the page unchanged since the last check
- sources_checked: CP 351 curated past exam questions (version 2026-1), p.13, 70-71, sha256:294df5ee4ab8f2a8cdb68535dd84a645de4e972e8f6c870a1bfff1daacc9a51d — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-cp-351-questions.pdf; CP 351 curated past exam solutions, p.14, 102-103, sha256:9b75259780f5668a525a4feb4ab8f8f6761b26434f521077276f0b626341bb8d — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-cp-351-solutions.pdf; CP 351 curated past exam workbook, tab QFI IRM F23 Q7, sha256:5d28bb3f45dae8baae552e175276cbc027f70f7075e8bc5ebe4a20476b4be79e — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-cp-351-excel.xlsx
- note: Recomputed: 100 - 97.2912 = 2.7088; 99.3359 x (1 + 0.027088/4) = 100.0086.
