---
target: questions/exam-cp-312/cp312-cfefd-2023s-q8.md
created: 2026-12-23
---

## [F-001] Risk tolerance level missing
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T01:41Z/49b2
- date: 2026-12-23
- severity: major
- status: open
- locus: part d
- claim: The question never gave the 90% risk tolerance that the answer uses.
- evidence: The original question states "The risk tolerance level is 90% VaR of net losses, including hedge costs". The curated PDF, p. 55, strikes it out with part (c), but the solution to part (d) uses 0.10. The sentence is restored from that page. The struck-out sentence on interest guarantees and lapses is removed.
- source_rank: 1
- applied: true
- fingerprint: 35e2765cad5e

## [F-002] The SOA's answer uses other figures and reaches the wrong conclusion
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T01:41Z/49b2
- date: 2026-12-23
- severity: critical
- status: open
- locus: part d, explanation
- claim: The answer uses 122 and 54 exceedances; the question gives 93 and 62.
- evidence: Curated solutions, PDF pp. 95–96, against the question on p. 56. The quadratic probability score is 2/n times the sum of (C – p) squared, with p = 0.10. For 93 of 1,000 it is 0.1688 and for 62 of 500 it is 0.2184. A model with exactly the expected number scores 0.1800 for either size. So the current model does better than the benchmark and the industry model does worse: the current model should be kept, the reverse of the SOA recommendation. The question also never says that the 93 are out of 1,000 scenarios; only the answer does. Even on its own figures the answer is off: 54 of 500 gives 0.1928, not 0.2128, and the benchmark for 500 is 0.1800, not 0.2000.
- source_rank: 1
- proposed_action: Keep the SOA answer and add a marked note with 0.1688, 0.2184, the 0.1800 benchmark and the reversed recommendation.
- applied: false
- fingerprint: 36e986f1d5ff

## [F-001/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T01:41Z/49b2
- date: 2026-12-23
- resolves: F-001
- status: resolved
- note: Fixed on the page from the source named in the finding.

## [C-001] Validation pass — disputed
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-23T01:41Z/49b2
- date: 2026-12-23
- status_set: disputed
- checks_run: Every stem, table, part, point value, answer and commentary compared word by word with the SOA PDFs; parts and sentences the SOA has struck out checked against its page marks; concept tags read against the question. No calculation to redo. Recomputed both scores and both benchmarks; see the critical finding.
- sources_checked: SOA, CP 312 curated past exam questions, PDF pp. 55–56, sha256:5af15c0e1198fa330fe314bc5c669e54b30dce5aeed74e2e8e138beb7ff139dc — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-cp-312-questions.pdf; SOA, CP 312 curated past exam solutions, PDF pp. 93–97, sha256:dd6974f1322d3433c20d48deaae9d8aaa57ff926c2c6b727ee7aba707db9fa7c — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-cp-312-solutions.pdf; SOA, CP 312 curated past exam workbook, tab CFEFD S23 Q8d, sha256:626ef294abd610819944d009b1a1307d96623ea0630f9b2523ff60d432760885 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-cp-312-excel.xlsx
- note: The answer the SOA published does not follow from the figures in its question.

## [F-002/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T01:43Z/b689-b
- date: 2026-12-23
- resolves: F-002
- status: resolved
- note: The editor's notes give the missing n of 1,000 and the corrected scores, 0.1688 and 0.2184 against 0.1800, and the reversed recommendation. All recomputed and right.

## [C-002] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-23T01:43Z/b689-b
- date: 2026-12-23
- status_set: verified
- confidence: high
- checks_run: Every stem, table, part, point value, answer and commentary compared word by word with the SOA PDFs; parts and sentences the SOA has struck out checked against its page marks; concept tags read against the question. No calculation to redo. Recomputed both scores and both benchmarks. The editor's notes recomputed and read in place: each follows the text it corrects.
- sources_checked: SOA, CP 312 curated past exam questions, PDF pp. 55–56, sha256:5af15c0e1198fa330fe314bc5c669e54b30dce5aeed74e2e8e138beb7ff139dc — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-cp-312-questions.pdf; SOA, CP 312 curated past exam solutions, PDF pp. 93–97, sha256:dd6974f1322d3433c20d48deaae9d8aaa57ff926c2c6b727ee7aba707db9fa7c — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-cp-312-solutions.pdf; SOA, CP 312 curated past exam workbook, tab CFEFD S23 Q8d, sha256:626ef294abd610819944d009b1a1307d96623ea0630f9b2523ff60d432760885 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-cp-312-excel.xlsx
