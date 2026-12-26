---
target: questions/exam-gh-201u/gh201u-ghfv-2022s-q12ab.md
created: 2026-12-23
---

## [F-001] The coverage gap has ended
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T02:10Z/dd38
- date: 2026-12-23
- severity: minor
- status: open
- locus: part (b), answer
- claim: The answer describes the coverage gap and its discount program as part of Medicare Part D.
- evidence: CMS's fact sheet on the 2025 Part D redesign, p. 3, says the coverage gap phase and the Coverage Gap Discount Program ended in 2025 and a Manufacturer Discount Program took their place (https://www.cms.gov/files/document/fact-sheet-final-cy-2025-part-d-redesign-program-instructions.pdf, sha256 b575b41bda465ec664e57ae03a00ec20ef51a9cecc1cad1d5b4f4b1a66673927).
- source_rank: 1
- proposed_action: Add a note that the coverage gap phase and its discount program ended in 2025.
- applied: false
- fingerprint: 7b2599b4b334

## [F-002] Medicare is misprinted as Medicaid
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T02:10Z/dd38
- date: 2026-12-23
- severity: nit
- status: open
- locus: stem
- claim: The stem says the Medicaid Part D program.
- evidence: Part D is a Medicare program, as the answer says. The SOA's question PDF prints Medicaid.
- source_rank: 1
- proposed_action: None needed; it is the SOA's misprint.
- applied: false
- fingerprint: 46b6fd68f81a

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-23T02:10Z/dd38
- date: 2026-12-23
- status_set: verified
- confidence: high
- checks_run: Stem, tables, figures, parts, point values and model answers compared with the SOA's exam and solutions PDFs; objective and concept links read against the GH 201-U syllabus. Text only; no figures are computed.
- sources_checked: Exam GH 201-U curated past exam questions, p. 64, sha256:f8e94b763e54b83572dc9e11c67688d7c23965441606e61a7948b5c19726cae8 — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-gh-201u-questions.pdf; Exam GH 201-U curated past exam solutions, pp. 89-90, sha256:203daae6937e9861a305fb30bd68ea6d52d8655cecdcd52c69d2417bdb7ebf00 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gh-201u-solutions.pdf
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
- sources_checked: Exam GH 201-U curated past exam questions, p. 64, sha256:f8e94b763e54b83572dc9e11c67688d7c23965441606e61a7948b5c19726cae8 — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-gh-201u-questions.pdf; Exam GH 201-U curated past exam solutions, pp. 89-90, sha256:203daae6937e9861a305fb30bd68ea6d52d8655cecdcd52c69d2417bdb7ebf00 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gh-201u-solutions.pdf
- note: The editor's notes are right.
