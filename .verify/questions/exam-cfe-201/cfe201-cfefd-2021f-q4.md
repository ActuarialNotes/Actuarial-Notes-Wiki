---
target: questions/exam-cfe-201/cfe201-cfefd-2021f-q4.md
created: 2026-12-23
---

## [F-001] Text or tables were missing
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T16:08Z/02da
- date: 2026-12-23
- severity: major
- status: open
- locus: Stem, tables and answers
- claim: Text or figures the question or answer needs had been lost or scrambled in copying. They are copied back from the SOA's document, and pictures of tables are now tables.
- evidence: Compared with SOA CFE 201 Curated Past Exam Questions, pp. 112-115, and SOA CFE 201 Curated Past Exam Solutions, pp. 156-161.
- source_rank: 1
- applied: true
- fingerprint: 4f8e6f5b0a4e

## [F-001/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T16:08Z/02da
- date: 2026-12-23
- resolves: F-001
- status: resolved
- note: Corrected from the SOA's document.

## [F-002] Accounts payable is added in the wrong currency
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T16:08Z/02da
- date: 2026-12-23
- severity: major
- status: open
- locus: Part (g), Explanation
- claim: Current liabilities are 18,500 plus 800 and the current ratio falls to 1.801.
- evidence: The solution's own table converts the 800 of payables to 400 euros, and its debt ratio uses 400. With 400 in current liabilities, the current ratio is 34,763 / 18,900 = 1.839, up 0.008 rather than down 0.031. Read in SOA CFE 201 Curated Past Exam Solutions, pp. 156-161.
- source_rank: 1
- proposed_action: Add a note with 1.839 and an increase of 0.008.
- applied: false
- fingerprint: 61d604fe7a62

## [F-003] The inventory restatement factor has the wrong label
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T16:08Z/02da
- date: 2026-12-23
- severity: minor
- status: open
- locus: Part (g), Explanation, table
- claim: The inventory factor is printed 1.5 = 150/100.
- evidence: Inventory bought evenly through the year is restated from the average index to the closing index, 225/150, which is also 1.5. The amount does not change. Read in SOA CFE 201 Curated Past Exam Solutions, pp. 156-161.
- source_rank: 1
- proposed_action: Add a note that the factor is 225/150.
- applied: false
- fingerprint: 6d5393aef40e

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-23T16:08Z/02da
- date: 2026-12-23
- status_set: verified
- confidence: high
- checks_run: Wording, tables and point values of the question and answer compared with the SOA's documents. Calculations recomputed; any difference is listed as an open issue. Concepts and parts checked against the current syllabus.
- sources_checked: SOA CFE 201 Curated Past Exam Questions, pp. 112-115, sha256:82fee32e3ff088cfc5053d33020f3147f44939c795d9732d70de9f16d21d3b5d — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-cfe-201-questions.pdf; SOA CFE 201 Curated Past Exam Solutions, pp. 156-161, sha256:5bb1d846568b7f28727d9e0d669ee61fc320417e03f5438e4ff0b7b77e989ebc — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-cfe-201-solutions.pdf; SOA CFE 201 curated questions workbook, tabs F21 Q4g, F21 Sol Q4g, sha256:bca027265673aee419a59a4da3ad9a83b46e12f6b03c6d63043d4e2f1493ae8f — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-cfe-201-excel.xlsx; SOA CFE FD case study for this sitting, the sections the question names, sha256:bf47e5ae2f85e69ffd647fd5bb6c66af52e46608ae512b1a0ac0afe9b572ea40 — https://www.soa.org/globalassets/assets/files/edu/2021/fall/case-study/cfefd-case-study-2021-2022.pdf; SOA CFE 201 Syllabus, Nov 2026/Mar 2027/Jul 2027, learning outcomes and readings, pp. 1-6, sha256:512a1a8de09701c25003379b05cc0ee60ed483cfa0f5fae20edf1fac53d637dd — https://www.soa.org/globalassets/assets/files/edu/2026/cfe-201/2026-2027-cfe-201-syllabus.pdf
- note: Matches the SOA's question and model solution, apart from the open issues, which are the SOA's own.

## [C-002] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-23T16:08Z/3677
- date: 2026-12-23
- status_set: verified
- confidence: high
- checks_run: Wording, tables and point values of the question and answer compared with the SOA's documents. Calculations recomputed; any difference is listed as an open issue. Concepts and parts checked against the current syllabus.
- sources_checked: SOA CFE 201 Curated Past Exam Questions, pp. 112-115, sha256:82fee32e3ff088cfc5053d33020f3147f44939c795d9732d70de9f16d21d3b5d — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-cfe-201-questions.pdf; SOA CFE 201 Curated Past Exam Solutions, pp. 156-161, sha256:5bb1d846568b7f28727d9e0d669ee61fc320417e03f5438e4ff0b7b77e989ebc — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-cfe-201-solutions.pdf; SOA CFE 201 curated questions workbook, tabs F21 Q4g, F21 Sol Q4g, sha256:bca027265673aee419a59a4da3ad9a83b46e12f6b03c6d63043d4e2f1493ae8f — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-cfe-201-excel.xlsx; SOA CFE FD case study for this sitting, the sections the question names, sha256:bf47e5ae2f85e69ffd647fd5bb6c66af52e46608ae512b1a0ac0afe9b572ea40 — https://www.soa.org/globalassets/assets/files/edu/2021/fall/case-study/cfefd-case-study-2021-2022.pdf; SOA CFE 201 Syllabus, Mar 2027/Jul 2027, learning outcomes and readings, pp. 1-6, sha256:512a1a8de09701c25003379b05cc0ee60ed483cfa0f5fae20edf1fac53d637dd — https://www.soa.org/globalassets/assets/files/edu/2026/cfe-201/2026-2027-cfe-201-syllabus.pdf
- note: Corrects the syllabus citation: its sittings are March and July 2027. The check itself is unchanged.

## [F-002/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T16:11Z/ac66
- date: 2026-12-23
- resolves: F-002
- status: resolved
- note: An editor's note beside the answer gives the right figure or wording; the SOA's words are unchanged.

## [C-003] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-23T16:11Z/ac66
- date: 2026-12-23
- status_set: verified
- confidence: high
- checks_run: Editor's notes checked against the SOA's question, solution and workbook, and their figures recomputed. The rest of the question is unchanged since the last check.
- sources_checked: SOA CFE 201 Curated Past Exam Questions, pp. 112-115, sha256:82fee32e3ff088cfc5053d33020f3147f44939c795d9732d70de9f16d21d3b5d — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-cfe-201-questions.pdf; SOA CFE 201 Curated Past Exam Solutions, pp. 156-161, sha256:5bb1d846568b7f28727d9e0d669ee61fc320417e03f5438e4ff0b7b77e989ebc — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-cfe-201-solutions.pdf; SOA CFE 201 curated questions workbook, tabs F21 Q4g, F21 Sol Q4g, sha256:bca027265673aee419a59a4da3ad9a83b46e12f6b03c6d63043d4e2f1493ae8f — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-cfe-201-excel.xlsx; SOA CFE FD case study for this sitting, the sections the question names, sha256:bf47e5ae2f85e69ffd647fd5bb6c66af52e46608ae512b1a0ac0afe9b572ea40 — https://www.soa.org/globalassets/assets/files/edu/2021/fall/case-study/cfefd-case-study-2021-2022.pdf; SOA CFE 201 Syllabus, Mar 2027/Jul 2027, learning outcomes and readings, pp. 1-6, sha256:512a1a8de09701c25003379b05cc0ee60ed483cfa0f5fae20edf1fac53d637dd — https://www.soa.org/globalassets/assets/files/edu/2026/cfe-201/2026-2027-cfe-201-syllabus.pdf
- note: Matches the SOA's question and model solution; the editor's notes are correct.
