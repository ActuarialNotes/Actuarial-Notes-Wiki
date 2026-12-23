---
target: questions/exam-gh-201u/gh201u-ghvru-2024f-q5.md
created: 2026-12-23
---

## [F-001] Three calculated answers were missing
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T15:23Z/27d2
- date: 2026-12-23
- severity: major
- status: open
- locus: parts (c), (d) and (e), answers
- claim: Each part had only a link to the workbook.
- evidence: The workbook, tab LO3 A15, gives $6.0 billion, $1.85 billion and $39.80 billion.
- source_rank: 1
- proposed_action: Copy the working and results from the workbook.
- applied: true
- fingerprint: 80a016815582

## [F-002] The second period is 16 years, and 15 are counted
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T15:23Z/27d2
- date: 2026-12-23
- severity: major
- status: open
- locus: part (d), answer
- claim: Revenue for January 2045 to December 2060 is given as $1,000,000,000.
- evidence: That period is 16 years. At $10,000, a third of 20,000 patients and 16 years, the revenue is $1,066,666,667, and the total through 2060 is $1,916,666,667.
- source_rank: 1
- proposed_action: Add a note with 16 years and a total of $1,916,666,667.
- applied: false
- fingerprint: d046817f767f

## [F-003] Cells spanning two columns were left half empty
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T15:23Z/27d2
- date: 2026-12-23
- severity: nit
- status: open
- locus: part (b), answer
- claim: The first three rows filled only the patent column.
- evidence: The SOA's solutions PDF, p. 161, spans both columns in those rows.
- source_rank: 1
- proposed_action: Repeat the text in both.
- applied: true
- fingerprint: c1e48cf21652

## [F-001/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T15:23Z/27d2
- date: 2026-12-23
- resolves: F-001
- status: resolved
- note: The three parts show the SOA's working.

## [F-003/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T15:23Z/27d2
- date: 2026-12-23
- resolves: F-003
- status: resolved
- note: Corrected from the source.

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-23T15:23Z/27d2
- date: 2026-12-23
- status_set: verified
- confidence: high
- checks_run: Stem, tables, figures, parts, point values and model answers compared with the SOA's exam and solutions PDFs; objective and concept links read against the GH 201-U syllabus. The revenue in (c), (d) and (e) recomputed in code, with all twenty prices.
- sources_checked: Exam GH 201-U curated past exam questions, pp. 110-111, sha256:f8e94b763e54b83572dc9e11c67688d7c23965441606e61a7948b5c19726cae8 — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-gh-201u-questions.pdf; Exam GH 201-U curated past exam solutions, pp. 160-162, sha256:203daae6937e9861a305fb30bd68ea6d52d8655cecdcd52c69d2417bdb7ebf00 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gh-201u-solutions.pdf; Exam GH 201-U curated past exam workbook, tabs LO3 Q15 and A15, sha256:efc26ed5b6f12be478ed6bd67bcbfbb9dd939b47c9054ceefb3601f011aeded2 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gh-201u-excel.xlsx
- note: Matches the source.

## [F-002/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T15:36Z/b754
- date: 2026-12-23
- resolves: F-002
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
- sources_checked: Exam GH 201-U curated past exam questions, pp. 110-111, sha256:f8e94b763e54b83572dc9e11c67688d7c23965441606e61a7948b5c19726cae8 — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-gh-201u-questions.pdf; Exam GH 201-U curated past exam solutions, pp. 160-162, sha256:203daae6937e9861a305fb30bd68ea6d52d8655cecdcd52c69d2417bdb7ebf00 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gh-201u-solutions.pdf; Exam GH 201-U curated past exam workbook, tabs LO3 Q15 and A15, sha256:efc26ed5b6f12be478ed6bd67bcbfbb9dd939b47c9054ceefb3601f011aeded2 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gh-201u-excel.xlsx
- note: The editor's notes are right.
