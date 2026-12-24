---
target: questions/exam-gh-201u/gh201u-ghfvc-2021s-q6acd.md
created: 2026-12-23
---

## [F-001] Employers pay at least half the premium, not employees
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T15:26Z/a3b4
- date: 2026-12-23
- severity: major
- status: open
- locus: part (d), answer, small business tax credits
- claim: The answer says employees are required to contribute at least 50% of the premium from 2014, with a maximum credit of 35%.
- evidence: 26 U.S.C. 45R(d)(4) requires the employer to contribute not less than 50%. From 2014 the credit is 50% of that contribution, or 35% for a tax-exempt employer, under 45R(b) (https://www.govinfo.gov/content/pkg/USCODE-2023-title26/pdf/USCODE-2023-title26-subtitleA-chap1-subchapA-partIV-subpartD-sec45R.pdf, sha256 ca7245604a5abef1775434477e4424887ec98449fa924f8823b0220061bdf6f5).
- source_rank: 1
- proposed_action: Add a note that the employer pays at least 50% and the maximum credit from 2014 is 50%, or 35% for a tax-exempt employer.
- applied: false
- fingerprint: 19b770f59892

## [F-002] Premium credits start at 100% of the poverty level
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T15:26Z/a3b4
- date: 2026-12-23
- severity: minor
- status: open
- locus: part (d), answer, premium subsidies
- claim: The answer gives an income range of 133% to 400%.
- evidence: 26 U.S.C. 36B(c)(1)(A) sets it at 100% to 400%, as part (a)'s answer does (https://www.govinfo.gov/content/pkg/USCODE-2023-title26/pdf/USCODE-2023-title26-subtitleA-chap1-subchapA-partIV-subpartC-sec36B.pdf, sha256 8c66ab249b71a4f27e056bb5431fb0fb3061c746cefffca5fa55fb35d6f13537).
- source_rank: 1
- proposed_action: Add a note that the range starts at 100%.
- applied: false
- fingerprint: d97151cee4e6

## [F-003] Four lines of working were split
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T15:26Z/a3b4
- date: 2026-12-23
- severity: nit
- status: open
- locus: part (c), answer
- claim: Equations were broken in the middle and two list items were joined.
- evidence: The SOA's solutions PDF wraps them across lines.
- source_rank: 1
- proposed_action: Join the equations and split the items.
- applied: true
- fingerprint: f64ab65ecb9b

## [F-003/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T15:26Z/a3b4
- date: 2026-12-23
- resolves: F-003
- status: resolved
- note: Corrected from the source.

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-23T15:26Z/a3b4
- date: 2026-12-23
- status_set: verified
- confidence: high
- checks_run: Stem, tables, figures, parts, point values and model answers compared with the SOA's exam and solutions PDFs; objective and concept links read against the GH 201-U syllabus. The 275% income level, 8.775% share, $231.06 contribution, $93.82 subsidy and all eight net premiums recomputed in code, with the table image read.
- sources_checked: Exam GH 201-U curated past exam questions, pp. 132-133, sha256:f8e94b763e54b83572dc9e11c67688d7c23965441606e61a7948b5c19726cae8 — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-gh-201u-questions.pdf; Exam GH 201-U curated past exam solutions, pp. 190-192, sha256:203daae6937e9861a305fb30bd68ea6d52d8655cecdcd52c69d2417bdb7ebf00 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gh-201u-solutions.pdf; Exam GH 201-U curated past exam workbook, tabs LO4 Q10 and A10, sha256:efc26ed5b6f12be478ed6bd67bcbfbb9dd939b47c9054ceefb3601f011aeded2 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gh-201u-excel.xlsx
- note: Matches the source.

## [F-001/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T15:36Z/b754
- date: 2026-12-23
- resolves: F-001
- status: resolved
- note: An editor's note under the answer gives the right figure or rule. The SOA's text is unchanged.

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
- sources_checked: Exam GH 201-U curated past exam questions, pp. 132-133, sha256:f8e94b763e54b83572dc9e11c67688d7c23965441606e61a7948b5c19726cae8 — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-gh-201u-questions.pdf; Exam GH 201-U curated past exam solutions, pp. 190-192, sha256:203daae6937e9861a305fb30bd68ea6d52d8655cecdcd52c69d2417bdb7ebf00 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gh-201u-solutions.pdf; Exam GH 201-U curated past exam workbook, tabs LO4 Q10 and A10, sha256:efc26ed5b6f12be478ed6bd67bcbfbb9dd939b47c9054ceefb3601f011aeded2 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gh-201u-excel.xlsx
- note: The editor's notes are right.
