---
target: questions/exam-cp-341/cp341-ilalpm-2023f-q5.md
created: 2026-12-23
---

## [F-001] The SOA's formula for the Option 3 premium is off by a factor of ten
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T01:08Z/9fa7
- date: 2026-12-23
- severity: minor
- status: open
- locus: Part a (ii), explanation
- claim: The table prints the Option 3 premium as 10% of total face = 3,500,000.
- evidence: The rate is 10 per 1,000, which is 1% of the 350,000,000 face amount, or 3,500,000. 10% would be 35,000,000. The amount is right and the label is not. Curated solutions PDF, p.38-41, prints it this way.
- source_rank: 1
- proposed_action: Keep the SOA's table and add a note that the rate is 1%.
- applied: false
- fingerprint: a7f62d4c9f1a

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-23T01:08Z/9fa7
- date: 2026-12-23
- status_set: verified
- confidence: high
- checks_run: text comparison with the publisher's question and solution documents both ways; part points; answer placement; tables and pictures against the page; figures recomputed; objective and concept tags read against the question
- sources_checked: Exam CP 341 curated past exam questions and solutions, p.38-41, sha256:63142c2f1fd6b6a54b0e0220dc587de5f0cd284dfbf58fadc123b1d8e13bbbde — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-cp-341-questions-solutions.pdf
- note: Recomputed and agreed: the premiums and net costs, with one label at issue. Open notes are on the SOA's own document.

## [F-001/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T01:24Z/efb5
- date: 2026-12-23
- resolves: F-001
- status: resolved
- note: The editor's note under the table says the rate is 1% of the face amount.

## [C-002] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-23T01:24Z/efb5
- date: 2026-12-23
- status_set: verified
- confidence: high
- checks_run: editor's note: figures recomputed, compared with the SOA's solution, and its place on the page; the rest as in the earlier check
- sources_checked: Exam CP 341 curated past exam questions and solutions, p.38-41, sha256:63142c2f1fd6b6a54b0e0220dc587de5f0cd284dfbf58fadc123b1d8e13bbbde — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-cp-341-questions-solutions.pdf
- note: Recomputed and agreed: 1% of 350,000,000 = 3,500,000.

## [C-003] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-23T01:43Z/c8b2
- date: 2026-12-23
- status_set: verified
- confidence: high
- checks_run: each rejoined sentence compared with the SOA's PDF
- sources_checked: Exam CP 341 curated past exam questions and solutions, p.38-41, sha256:63142c2f1fd6b6a54b0e0220dc587de5f0cd284dfbf58fadc123b1d8e13bbbde — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-cp-341-questions-solutions.pdf
- note: Only blank lines changed since the last check. Each rejoined sentence is one sentence in the SOA's PDF.
