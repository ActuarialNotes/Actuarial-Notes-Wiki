---
target: questions/exam-ila-201i/ila201i-ilalfmc-2021f-q5.md
created: 2026-12-23
---

## [F-001] Learning objective codes in the text
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T01:43Z/b689-b
- date: 2026-12-23
- severity: minor
- status: open
- locus: stem and parts
- claim: Codes such as "(LO 2a)", or the line END OF EXAMINATION, stood in the question.
- evidence: The SOA question PDF, p. 48–49, and solutions PDF, p. 91–93, carry them as page furniture, not as words of the question. Removed.
- source_rank: 1
- applied: true
- fingerprint: e7c0dda18a8c

## [F-002] Tax rate and interest rate labels
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T01:43Z/b689-b
- date: 2026-12-23
- severity: minor
- status: open
- locus: explanation
- claim: The investment income tax rate is shown as 0.15% and 2.5% is called the tax rate.
- evidence: The figures follow from a tax rate of 15% and a prescribed interest rate of 2.5%.
- source_rank: 5
- proposed_action: Read 0.15% as 15%, and "IIT rate 2.5%" as the prescribed rate.
- applied: false
- fingerprint: 06f927758277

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
- sources_checked: SOA, ILA 201-I curated past exam questions, PDF pp. 48–49, sha256:e3392b55d90377e255acd1dbfcd57bdcae019935edf7a7499f66c87aee0684d4 — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-ila-201i-questions.pdf; SOA, ILA 201-I curated past exam solutions, PDF pp. 91–93, sha256:87ff63d6c625116f400c5723d46c42ae0665fbd91af73b7d2131a631fd184cc4 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-ila-201i-solutions.pdf; SOA, ILA 201-I curated past exam workbook, tabs F21 Q5 Question, sha256:0c39c5e6b5ebc8297c3e4ca8414d43f1d4df1a32cc141ce46104d51d58e6cce4 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-ila-201i-excel.xlsx

## [F-002/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T02:10Z/cca5
- date: 2026-12-23
- resolves: F-002
- status: resolved
- note: The editor's note names the 15% tax rate and says what the 2.5% is. 15% of 2.25 is 0.3375.

## [C-002] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-23T02:10Z/cca5
- date: 2026-12-23
- status_set: verified
- confidence: high
- checks_run: Editor's note recomputed in code and read against the SOA solution and the rule it cites; placement and wording checked. The rest of the page is unchanged since the last check.
- sources_checked: SOA, ILA 201-I curated past exam questions, PDF pp. 48–49, sha256:e3392b55d90377e255acd1dbfcd57bdcae019935edf7a7499f66c87aee0684d4 — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-ila-201i-questions.pdf; SOA, ILA 201-I curated past exam solutions, PDF pp. 91–93, sha256:87ff63d6c625116f400c5723d46c42ae0665fbd91af73b7d2131a631fd184cc4 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-ila-201i-solutions.pdf; SOA, ILA 201-I curated past exam workbook, tabs F21 Q5 Question, sha256:0c39c5e6b5ebc8297c3e4ca8414d43f1d4df1a32cc141ce46104d51d58e6cce4 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-ila-201i-excel.xlsx
- note: The SOA's words are kept; the note beside them has the corrected figures.
