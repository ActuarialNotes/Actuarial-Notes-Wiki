---
target: questions/exam-cfe-201/cfe201-cfefd-2024s-q2.md
created: 2026-12-23
---

## [F-001] Text or tables were missing
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T16:08Z/02da
- date: 2026-12-23
- severity: minor
- status: open
- locus: Stem, tables and answers
- claim: Text or figures the question or answer needs had been lost or scrambled in copying. They are copied back from the SOA's document.
- evidence: Compared with SOA CFE 201 Curated Past Exam Questions, pp. 21-23, and SOA CFE 201 Curated Past Exam Solutions, pp. 32-34.
- source_rank: 1
- applied: true
- fingerprint: 9833b0d31fd3

## [F-001/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T16:08Z/02da
- date: 2026-12-23
- resolves: F-001
- status: resolved
- note: Corrected from the SOA's document.

## [F-002] The car is used for longer than it lasts, which changes the answer
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T16:08Z/02da
- date: 2026-12-23
- severity: major
- status: open
- locus: Part (c), Explanation
- claim: Buy Now at 25,000 miles is $45,823.69 and the option is worth (141.58).
- evidence: The question says a car lasts 100,000 miles or 5 years, whichever comes first. At 25,000 miles a year it lasts 4 years, so year 5 needs another way to travel. Reimbursing year 5 at $0.85 a mile gives 35,000 + 2,500 a year for 4 years + 21,250 in year 5 = $60,514.81. Buy Now then averages $48,839.77, waiting costs $41,635.79, and the option is worth about $7,204. Read in SOA CFE 201 Curated Past Exam Solutions, pp. 32-34.
- source_rank: 1
- proposed_action: Add a note that the printed figure ignores the 100,000-mile limit, and that keeping to it makes waiting worth about $7,204.
- applied: false
- fingerprint: 8191f453a97d

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-23T16:08Z/02da
- date: 2026-12-23
- status_set: verified
- confidence: high
- checks_run: Wording, tables and point values of the question and answer compared with the SOA's documents. Calculations recomputed; any difference is listed as an open issue. Concepts and parts checked against the current syllabus.
- sources_checked: SOA CFE 201 Curated Past Exam Questions, pp. 21-23, sha256:82fee32e3ff088cfc5053d33020f3147f44939c795d9732d70de9f16d21d3b5d — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-cfe-201-questions.pdf; SOA CFE 201 Curated Past Exam Solutions, pp. 32-34, sha256:5bb1d846568b7f28727d9e0d669ee61fc320417e03f5438e4ff0b7b77e989ebc — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-cfe-201-solutions.pdf; SOA CFE 201 curated questions workbook, tabs S24 Q2a, S24 Sol Q2a, S24 Q2c, S24 Sol Q2c, sha256:bca027265673aee419a59a4da3ad9a83b46e12f6b03c6d63043d4e2f1493ae8f — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-cfe-201-excel.xlsx; SOA CFE 201 Syllabus, Nov 2026/Mar 2027/Jul 2027, learning outcomes and readings, pp. 1-6, sha256:512a1a8de09701c25003379b05cc0ee60ed483cfa0f5fae20edf1fac53d637dd — https://www.soa.org/globalassets/assets/files/edu/2026/cfe-201/2026-2027-cfe-201-syllabus.pdf
- note: Matches the SOA's question and model solution, apart from the open issues, which are the SOA's own.

## [C-002] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-23T16:08Z/3677
- date: 2026-12-23
- status_set: verified
- confidence: high
- checks_run: Wording, tables and point values of the question and answer compared with the SOA's documents. Calculations recomputed; any difference is listed as an open issue. Concepts and parts checked against the current syllabus.
- sources_checked: SOA CFE 201 Curated Past Exam Questions, pp. 21-23, sha256:82fee32e3ff088cfc5053d33020f3147f44939c795d9732d70de9f16d21d3b5d — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-cfe-201-questions.pdf; SOA CFE 201 Curated Past Exam Solutions, pp. 32-34, sha256:5bb1d846568b7f28727d9e0d669ee61fc320417e03f5438e4ff0b7b77e989ebc — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-cfe-201-solutions.pdf; SOA CFE 201 curated questions workbook, tabs S24 Q2a, S24 Sol Q2a, S24 Q2c, S24 Sol Q2c, sha256:bca027265673aee419a59a4da3ad9a83b46e12f6b03c6d63043d4e2f1493ae8f — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-cfe-201-excel.xlsx; SOA CFE 201 Syllabus, Mar 2027/Jul 2027, learning outcomes and readings, pp. 1-6, sha256:512a1a8de09701c25003379b05cc0ee60ed483cfa0f5fae20edf1fac53d637dd — https://www.soa.org/globalassets/assets/files/edu/2026/cfe-201/2026-2027-cfe-201-syllabus.pdf
- note: Corrects the syllabus citation: its sittings are March and July 2027. The check itself is unchanged.

## [F-002/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T16:11Z/ac66
- date: 2026-12-23
- resolves: F-002
- status: resolved
- note: An editor's note beside the answer gives the right figure or wording; the SOA's words are unchanged. The question does not say how year 5 is covered, so the note states the assumption: mileage is reimbursed.

## [C-003] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-23T16:11Z/ac66
- date: 2026-12-23
- status_set: verified
- confidence: high
- checks_run: Editor's notes checked against the SOA's question, solution and workbook, and their figures recomputed. The rest of the question is unchanged since the last check.
- sources_checked: SOA CFE 201 Curated Past Exam Questions, pp. 21-23, sha256:82fee32e3ff088cfc5053d33020f3147f44939c795d9732d70de9f16d21d3b5d — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-cfe-201-questions.pdf; SOA CFE 201 Curated Past Exam Solutions, pp. 32-34, sha256:5bb1d846568b7f28727d9e0d669ee61fc320417e03f5438e4ff0b7b77e989ebc — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-cfe-201-solutions.pdf; SOA CFE 201 curated questions workbook, tabs S24 Q2a, S24 Sol Q2a, S24 Q2c, S24 Sol Q2c, sha256:bca027265673aee419a59a4da3ad9a83b46e12f6b03c6d63043d4e2f1493ae8f — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-cfe-201-excel.xlsx; SOA CFE 201 Syllabus, Mar 2027/Jul 2027, learning outcomes and readings, pp. 1-6, sha256:512a1a8de09701c25003379b05cc0ee60ed483cfa0f5fae20edf1fac53d637dd — https://www.soa.org/globalassets/assets/files/edu/2026/cfe-201/2026-2027-cfe-201-syllabus.pdf
- note: Matches the SOA's question and model solution; the editor's notes are correct.
