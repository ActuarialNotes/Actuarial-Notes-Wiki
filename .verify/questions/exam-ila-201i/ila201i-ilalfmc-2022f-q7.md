---
target: questions/exam-ila-201i/ila201i-ilalfmc-2022f-q7.md
created: 2026-12-23
---

## [F-001] Three parts run into one
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T01:43Z/b689-b
- date: 2026-12-23
- severity: major
- status: open
- locus: whole question
- claim: Parts a, b and c were shown as one 3-point part.
- evidence: The SOA question PDF, p. 82–83, and solutions PDF, p. 148–152, print parts a, b and c for 8 points in all. Split, with the table heading and the account value formula restored.
- source_rank: 1
- applied: true
- fingerprint: f0c9e8e872ed

## [F-002] The SOA's total has the wrong figure
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T01:43Z/b689-b
- date: 2026-12-23
- severity: critical
- status: open
- locus: part b (i), explanation
- claim: The answer gives a best estimate liability of $4,204.97.
- evidence: The working itself is 4,204.97 + 4,384.85 - 13,637.85, which is -5,048.03. The solutions PDF, p. 151, prints the first term again as the result.
- source_rank: 1
- proposed_action: Keep the SOA answer and add a marked note: the liability is -5,048.03.
- applied: false
- fingerprint: 66142a3b9e93

## [F-003] Brackets in the account value formula
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T01:43Z/b689-b
- date: 2026-12-23
- severity: minor
- status: open
- locus: part b (i), explanation
- claim: The formula as printed does not carry the earlier account value into the interest.
- evidence: The account values shown beside it do.
- source_rank: 5
- proposed_action: Read the bracket as including the previous account value.
- applied: false
- fingerprint: 6c8a3345a140

## [F-001/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T01:43Z/b689-b
- date: 2026-12-23
- resolves: F-001
- status: resolved
- note: Fixed on the page, copied from the SOA document named in the finding.

## [C-001] Validation pass — disputed
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-23T01:43Z/b689-b
- date: 2026-12-23
- status_set: disputed
- checks_run: Every stem, table, part, point value, answer and commentary compared with the SOA PDFs; parts the SOA has struck out checked against its page marks; concept tags read against the question. Every calculation redone in code from the question and the workbook; differences are in the findings.
- sources_checked: SOA, ILA 201-I curated past exam questions, PDF pp. 82–83, sha256:e3392b55d90377e255acd1dbfcd57bdcae019935edf7a7499f66c87aee0684d4 — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-ila-201i-questions.pdf; SOA, ILA 201-I curated past exam solutions, PDF pp. 148–152, sha256:87ff63d6c625116f400c5723d46c42ae0665fbd91af73b7d2131a631fd184cc4 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-ila-201i-solutions.pdf; SOA, ILA 201-I curated past exam workbook, tabs F22 Q7(b) Question, sha256:0c39c5e6b5ebc8297c3e4ca8414d43f1d4df1a32cc141ce46104d51d58e6cce4 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-ila-201i-excel.xlsx
- note: The answer the SOA published is wrong at the place named in the critical finding; a marked note is needed.

## [F-002/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T02:10Z/cca5
- date: 2026-12-23
- resolves: F-002
- status: resolved
- note: The editor's note gives the total as -5,048.03, from the SOA's own three present values. Recomputed.

## [C-002] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-23T02:10Z/cca5
- date: 2026-12-23
- status_set: verified
- confidence: high
- checks_run: Editor's note recomputed in code and read against the SOA solution and the rule it cites; placement and wording checked. The rest of the page is unchanged since the last check.
- sources_checked: SOA, ILA 201-I curated past exam questions, PDF pp. 82–83, sha256:e3392b55d90377e255acd1dbfcd57bdcae019935edf7a7499f66c87aee0684d4 — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-ila-201i-questions.pdf; SOA, ILA 201-I curated past exam solutions, PDF pp. 148–152, sha256:87ff63d6c625116f400c5723d46c42ae0665fbd91af73b7d2131a631fd184cc4 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-ila-201i-solutions.pdf; SOA, ILA 201-I curated past exam workbook, tabs F22 Q7(b) Question, sha256:0c39c5e6b5ebc8297c3e4ca8414d43f1d4df1a32cc141ce46104d51d58e6cce4 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-ila-201i-excel.xlsx
- note: The SOA's words are kept; the note beside them has the corrected figures.
