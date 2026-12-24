---
target: questions/exam-cp-321/cp321-ghdpc-2020f-q1.md
created: 2026-12-23
---

## [F-001] Column headings scrambled
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T02:10Z/cca5
- date: 2026-12-23
- severity: major
- status: open
- locus: part d, tables
- claim: The headings of the working tables did not match the columns.
- evidence: SOA curated questions, p. 29-29; curated solutions, p. 40-42; and the workbook tabs for the question give the headings in order. The tables are rebuilt from there.
- source_rank: 1
- proposed_action: Copy it from the source.
- applied: true
- fingerprint: d1d70d3513bd

## [F-002] Wrong exponent and label in the SOA working
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T02:10Z/cca5
- date: 2026-12-23
- severity: minor
- status: open
- locus: part d, answer
- claim: The SOA labels the example 879,226 = 993,285 x (1/1.05)^1.5 as Year 2, and describes a claims present value as premium income.
- evidence: 993,285 x 1.05^-1.5 is 923,187. 879,226 is 993,285 x 1.05^-2.5, which is Year 3. (SOA curated questions, p. 29-29; curated solutions, p. 40-42)
- source_rank: 1
- proposed_action: Add a note: the exponent is 2.5, the year is 3 and the present value is of claims.
- applied: false
- fingerprint: 9e9a14369ff5

## [F-001/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T02:10Z/cca5
- date: 2026-12-23
- resolves: F-001
- status: resolved
- note: Fixed on the page, copied from the SOA document named in the finding.

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-23T02:10Z/cca5
- date: 2026-12-23
- status_set: verified
- confidence: high
- checks_run: Every part, point value, table and answer compared with the SOA documents; calculations recomputed in code; concept links checked against the parts; all parts are on the current course.
- sources_checked: SOA, Course CP 321 Curated Past Exam Questions, p. 29-29, sha256:7ee53cdf85208eb00605fa557fb595b54568aa557f8d4e873acbd0be2ca728e6 — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-cp-321-questions.pdf; SOA, Course CP 321 Curated Past Exam Solutions, p. 40-42, sha256:80e32dcce088e8308ac3b467aaa16431bcdebfd63bf121d446856ac30f0e8698 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-cp-321-solutions.pdf; SOA, Course CP 321 curated questions workbook, tabs LO2 Q11 and LO2 A11, sha256:3b5381668184b138c5594695ceb99aadf45e930767c8eb13049db8928f297b86 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-cp-321-excel.xlsx

## [F-002/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T02:10Z/cca5
- date: 2026-12-23
- resolves: F-002
- status: resolved
- note: The SOA's words are kept and an editor's note under the answer gives the correction.

## [C-002] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-23T02:10Z/cca5
- date: 2026-12-23
- status_set: verified
- confidence: high
- checks_run: Only the editor's note is new since the full check. Its wording, place and figures were checked: 993,285 x 1.05^-2.5 is 879,226.
- sources_checked: SOA, Course CP 321 Curated Past Exam Questions, p. 29-29, sha256:7ee53cdf85208eb00605fa557fb595b54568aa557f8d4e873acbd0be2ca728e6 — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-cp-321-questions.pdf; SOA, Course CP 321 Curated Past Exam Solutions, p. 40-42, sha256:80e32dcce088e8308ac3b467aaa16431bcdebfd63bf121d446856ac30f0e8698 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-cp-321-solutions.pdf; SOA, Course CP 321 curated questions workbook, tabs LO2 Q11 and A11, sha256:3b5381668184b138c5594695ceb99aadf45e930767c8eb13049db8928f297b86 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-cp-321-excel.xlsx
