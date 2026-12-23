---
target: questions/exam-ila-201i/ila201i-ilalfmc-2021s-q7.md
created: 2026-12-23
---

## [F-001] Heading and formulas lost
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T01:43Z/b689-b
- date: 2026-12-23
- severity: minor
- status: open
- locus: explanation
- claim: The heading for (i) was missing and formulas were pictures.
- evidence: The SOA question PDF, p. 30–32, and solutions PDF, p. 58–62, print both. Restored as text.
- source_rank: 1
- applied: true
- fingerprint: 7778701485af

## [F-002] Statement C is not correct under IFRS 17
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T01:43Z/b689-b
- date: 2026-12-23
- severity: major
- status: open
- locus: part b (ii), explanation
- claim: The answer calls it correct that the risk adjustment reflects the reinsurer's counterparty risk.
- evidence: IFRS 17, paragraph 63, puts the risk of non-performance by the reinsurer in the estimates of future cash flows. Paragraph 64 limits the risk adjustment to the non-financial risk transferred.
- source_rank: 1
- proposed_action: Add a marked note: counterparty risk is in the cash flow estimates, not in the risk adjustment.
- applied: false
- fingerprint: 8f677aa27024

## [F-003] Percent signs that do not belong
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T01:43Z/b689-b
- date: 2026-12-23
- severity: minor
- status: open
- locus: part b (i), explanation
- claim: The working writes 1.12% and -0.12%.
- evidence: The result, 995.55, needs 1.12 and -0.12: 125/0.12 - 46.12 = 995.55.
- source_rank: 5
- proposed_action: Read 1.12% as 1.12 and -0.12% as -0.12.
- applied: false
- fingerprint: 14d9954bee3d

## [F-001/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T01:43Z/b689-b
- date: 2026-12-23
- resolves: F-001
- status: resolved
- note: Fixed on the page, copied from the SOA document named in the finding.

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-23T01:43Z/b689-b
- date: 2026-12-23
- status_set: verified
- confidence: high
- checks_run: Every stem, table, part, point value, answer and commentary compared with the SOA PDFs; parts the SOA has struck out checked against its page marks; concept tags read against the question. Every calculation redone in code from the question and the workbook; differences are in the findings.
- sources_checked: SOA, ILA 201-I curated past exam questions, PDF pp. 30–32, sha256:e3392b55d90377e255acd1dbfcd57bdcae019935edf7a7499f66c87aee0684d4 — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-ila-201i-questions.pdf; SOA, ILA 201-I curated past exam solutions, PDF pp. 58–62, sha256:87ff63d6c625116f400c5723d46c42ae0665fbd91af73b7d2131a631fd184cc4 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-ila-201i-solutions.pdf; SOA, ILA 201-I curated past exam workbook, tabs S21 Q7(b) Question, sha256:0c39c5e6b5ebc8297c3e4ca8414d43f1d4df1a32cc141ce46104d51d58e6cce4 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-ila-201i-excel.xlsx; IFRS 17 as adopted in Commission Regulation (EU) 2021/2036, paragraphs 63 and 64, sha256:42c903d0e0a5b8f812e54c857318ebcbf392d2209306ec6dca4a512aab54d1fa — https://eur-lex.europa.eu/legal-content/EN/TXT/HTML/?uri=CELEX:32021R2036

## [F-002/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T02:10Z/cca5
- date: 2026-12-23
- resolves: F-002
- status: resolved
- note: The editor's note says statement C is incorrect and cites IFRS 17, paragraphs 63 and 64, which say so.

## [F-003/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T02:10Z/cca5
- date: 2026-12-23
- resolves: F-003
- status: resolved
- note: The editor's note gives 1.12 and -0.12 without percent signs. 995.55 follows from them.

## [C-002] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-23T02:10Z/cca5
- date: 2026-12-23
- status_set: verified
- confidence: high
- checks_run: Editor's note recomputed in code and read against the SOA solution and the rule it cites; placement and wording checked. The rest of the page is unchanged since the last check.
- sources_checked: SOA, ILA 201-I curated past exam questions, PDF pp. 30–32, sha256:e3392b55d90377e255acd1dbfcd57bdcae019935edf7a7499f66c87aee0684d4 — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-ila-201i-questions.pdf; SOA, ILA 201-I curated past exam solutions, PDF pp. 58–62, sha256:87ff63d6c625116f400c5723d46c42ae0665fbd91af73b7d2131a631fd184cc4 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-ila-201i-solutions.pdf; SOA, ILA 201-I curated past exam workbook, tabs S21 Q7(b) Question, sha256:0c39c5e6b5ebc8297c3e4ca8414d43f1d4df1a32cc141ce46104d51d58e6cce4 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-ila-201i-excel.xlsx; IFRS 17 as adopted in Commission Regulation (EU) 2021/2036, paragraphs 63 and 64, sha256:42c903d0e0a5b8f812e54c857318ebcbf392d2209306ec6dca4a512aab54d1fa — https://eur-lex.europa.eu/legal-content/EN/TXT/HTML/?uri=CELEX:32021R2036
- note: The SOA's words are kept; the note beside them has the corrected figures.
