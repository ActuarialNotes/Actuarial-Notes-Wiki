---
target: questions/exam-ila-201i/ila201i-ilalfmc-2023f-q4.md
created: 2026-12-23
---

## [F-001] Table rows split and one table repeated
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T01:43Z/b689-b
- date: 2026-12-23
- severity: minor
- status: open
- locus: stem and explanation
- claim: Rows were split in two and one table stood twice.
- evidence: The SOA question PDF, p. 108–110, and solutions PDF, p. 189–192, print whole rows and one table. Repaired.
- source_rank: 1
- applied: true
- fingerprint: 4d442435cf67

## [F-002] The SOA's loss recovery uses the wrong base
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T01:43Z/b689-b
- date: 2026-12-23
- severity: critical
- status: open
- locus: part d (iii), explanation
- claim: The answer takes 75% of the 120 gain on the treaty, so the loss falls to 10.
- evidence: IFRS 17, paragraph B119D: multiply the loss recognised on the underlying contracts by the percentage of claims expected to be recovered. That is 100 x 75% = 75, which leaves a net loss of 25.
- source_rank: 1
- proposed_action: Keep the SOA answer and add a marked note: recovery 75, remaining loss 25.
- applied: false
- fingerprint: 8ea18847feab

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
- sources_checked: SOA, ILA 201-I curated past exam questions, PDF pp. 108–110, sha256:e3392b55d90377e255acd1dbfcd57bdcae019935edf7a7499f66c87aee0684d4 — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-ila-201i-questions.pdf; SOA, ILA 201-I curated past exam solutions, PDF pp. 189–192, sha256:87ff63d6c625116f400c5723d46c42ae0665fbd91af73b7d2131a631fd184cc4 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-ila-201i-solutions.pdf; SOA, ILA 201-I curated past exam workbook, tabs F23 Q4(c),(d)ii_iii Question, sha256:0c39c5e6b5ebc8297c3e4ca8414d43f1d4df1a32cc141ce46104d51d58e6cce4 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-ila-201i-excel.xlsx; IFRS 17 as adopted in Commission Regulation (EU) 2021/2036, paragraphs 66A, 66B and B119D, sha256:42c903d0e0a5b8f812e54c857318ebcbf392d2209306ec6dca4a512aab54d1fa — https://eur-lex.europa.eu/legal-content/EN/TXT/HTML/?uri=CELEX:32021R2036
- note: The answer the SOA published is wrong at the place named in the critical finding; a marked note is needed.

## [F-002/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T02:10Z/cca5
- date: 2026-12-23
- resolves: F-002
- status: resolved
- note: The editor's note gives a loss recovery of 75 and a remaining loss of 25, as IFRS 17, paragraph B119D, requires. Recomputed.

## [C-002] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-23T02:10Z/cca5
- date: 2026-12-23
- status_set: verified
- confidence: high
- checks_run: Editor's note recomputed in code and read against the SOA solution and the rule it cites; placement and wording checked. The rest of the page is unchanged since the last check.
- sources_checked: SOA, ILA 201-I curated past exam questions, PDF pp. 108–110, sha256:e3392b55d90377e255acd1dbfcd57bdcae019935edf7a7499f66c87aee0684d4 — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-ila-201i-questions.pdf; SOA, ILA 201-I curated past exam solutions, PDF pp. 189–192, sha256:87ff63d6c625116f400c5723d46c42ae0665fbd91af73b7d2131a631fd184cc4 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-ila-201i-solutions.pdf; SOA, ILA 201-I curated past exam workbook, tabs F23 Q4(c),(d)ii_iii Question, sha256:0c39c5e6b5ebc8297c3e4ca8414d43f1d4df1a32cc141ce46104d51d58e6cce4 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-ila-201i-excel.xlsx; IFRS 17 as adopted in Commission Regulation (EU) 2021/2036, paragraphs 66A, 66B and B119D, sha256:42c903d0e0a5b8f812e54c857318ebcbf392d2209306ec6dca4a512aab54d1fa — https://eur-lex.europa.eu/legal-content/EN/TXT/HTML/?uri=CELEX:32021R2036
- note: The SOA's words are kept; the note beside them has the corrected figures.
