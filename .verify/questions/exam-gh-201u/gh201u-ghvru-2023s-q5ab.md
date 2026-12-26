---
target: questions/exam-gh-201u/gh201u-ghvru-2023s-q5ab.md
created: 2026-12-23
---

## [F-001] Family size is not left to each insurer
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T15:22Z/185a
- date: 2026-12-23
- severity: major
- status: open
- locus: part (a), answer
- claim: The answer says each insurer can develop its own relativities for family size, and it leaves out geographic area.
- evidence: 45 CFR 147.102(c)(1) sets the family premium as the sum of each member's rate, counting no more than the three oldest children under 21. Section 147.102(a)(1) also allows rates to vary by rating area (https://www.govinfo.gov/content/pkg/CFR-2024-title45-vol2/pdf/CFR-2024-title45-vol2-sec147-102.pdf, sha256 24e87157fab151400343f52036b2efba631aa37a5467353d2aa3ce3d211f8dc4).
- source_rank: 1
- proposed_action: Add a note that the federal rule adds up member rates, with at most three children under 21 counted, and that geographic area is also an allowed factor.
- applied: false
- fingerprint: da272da1d2eb

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-23T15:22Z/185a
- date: 2026-12-23
- status_set: verified
- confidence: high
- checks_run: Stem, tables, figures, parts, point values and model answers compared with the SOA's exam and solutions PDFs; objective and concept links read against the GH 201-U syllabus. Text only. The allowed rating factors compared with 45 CFR 147.102.
- sources_checked: Exam GH 201-U curated past exam questions, p. 98, sha256:f8e94b763e54b83572dc9e11c67688d7c23965441606e61a7948b5c19726cae8 — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-gh-201u-questions.pdf; Exam GH 201-U curated past exam solutions, p. 140, sha256:203daae6937e9861a305fb30bd68ea6d52d8655cecdcd52c69d2417bdb7ebf00 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gh-201u-solutions.pdf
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
- sources_checked: Exam GH 201-U curated past exam questions, p. 98, sha256:f8e94b763e54b83572dc9e11c67688d7c23965441606e61a7948b5c19726cae8 — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-gh-201u-questions.pdf; Exam GH 201-U curated past exam solutions, p. 140, sha256:203daae6937e9861a305fb30bd68ea6d52d8655cecdcd52c69d2417bdb7ebf00 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gh-201u-solutions.pdf
- note: The editor's notes are right.
