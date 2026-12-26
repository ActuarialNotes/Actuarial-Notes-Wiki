---
target: questions/exam-gh-201u/gh201u-ghspc-2022f-q6.md
created: 2026-12-23
---

## [F-001] Company 2 is given the wrong action level
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T15:23Z/27d2
- date: 2026-12-23
- severity: major
- status: open
- locus: part (b)(ii), answer, Company 2
- claim: The answer puts Company 2, at 89%, under regulatory action.
- evidence: Part (a) puts 70% to 100% at the Authorized Control Level, where the regulator may take control. The SOA's own workbook, tab LO3 A14, gives Company 2 that level.
- source_rank: 1
- proposed_action: Add a note that 89% is the Authorized Control Level.
- applied: false
- fingerprint: 949d993a42c7

## [F-002] Three levels ran together
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T15:23Z/27d2
- date: 2026-12-23
- severity: nit
- status: open
- locus: part (a), answer
- claim: The first three action levels were one paragraph.
- evidence: The SOA's solutions PDF prints one a line.
- source_rank: 1
- proposed_action: Separate them.
- applied: true
- fingerprint: 55074c27e0a8

## [F-002/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T15:23Z/27d2
- date: 2026-12-23
- resolves: F-002
- status: resolved
- note: Corrected from the source.

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-23T15:23Z/27d2
- date: 2026-12-23
- status_set: verified
- confidence: high
- checks_run: Stem, tables, figures, parts, point values and model answers compared with the SOA's exam and solutions PDFs; objective and concept links read against the GH 201-U syllabus. All four ratios (66%, 89%, 402%, 112%) recomputed in code, with the table image read.
- sources_checked: Exam GH 201-U curated past exam questions, pp. 108-109, sha256:f8e94b763e54b83572dc9e11c67688d7c23965441606e61a7948b5c19726cae8 — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-gh-201u-questions.pdf; Exam GH 201-U curated past exam solutions, pp. 157-159, sha256:203daae6937e9861a305fb30bd68ea6d52d8655cecdcd52c69d2417bdb7ebf00 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gh-201u-solutions.pdf; Exam GH 201-U curated past exam workbook, tabs LO3 Q14 and A14, sha256:efc26ed5b6f12be478ed6bd67bcbfbb9dd939b47c9054ceefb3601f011aeded2 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gh-201u-excel.xlsx
- note: Matches the source.

## [F-001/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T15:36Z/b754
- date: 2026-12-23
- resolves: F-001
- status: resolved
- note: An editor's note under the answer gives the right figure or rule. The SOA's text is unchanged.

## [C-002] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-23T15:36Z/b754
- date: 2026-12-23
- status_set: verified
- confidence: high
- checks_run: The editor's notes read against the evidence of the findings and the SOA's answer, their figures recomputed. The rest of the page is unchanged since the last check.
- sources_checked: Exam GH 201-U curated past exam questions, pp. 108-109, sha256:f8e94b763e54b83572dc9e11c67688d7c23965441606e61a7948b5c19726cae8 — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-gh-201u-questions.pdf; Exam GH 201-U curated past exam solutions, pp. 157-159, sha256:203daae6937e9861a305fb30bd68ea6d52d8655cecdcd52c69d2417bdb7ebf00 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gh-201u-solutions.pdf; Exam GH 201-U curated past exam workbook, tabs LO3 Q14 and A14, sha256:efc26ed5b6f12be478ed6bd67bcbfbb9dd939b47c9054ceefb3601f011aeded2 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gh-201u-excel.xlsx
- note: The editor's notes are right.
