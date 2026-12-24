---
target: questions/exam-gh-201u/gh201u-ghdp-2023s-q1cd.md
created: 2026-12-23
---

## [F-001] 138% of poverty is the limit in states that did expand
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T15:25Z/3f6e
- date: 2026-12-23
- severity: minor
- status: open
- locus: part (c)(i), answer
- claim: The answer says that without expansion Medicaid covers parents, children, pregnant women, seniors and disabled people up to 138% of the poverty level.
- evidence: HealthCare.gov says the law's expansion covers all adults with income below 138% of the poverty level, and that not all states have expanded (https://www.healthcare.gov/glossary/affordable-care-act/, sha256 ec8783f6e438c05a068895d0b70caa59fc2ae620399200ecfeadc02d00bc06cf). So 138% isn't the limit where a state hasn't expanded.
- source_rank: 1
- proposed_action: Add a note that 138% is the limit for adults in expansion states.
- applied: false
- fingerprint: 563976dd9206

## [F-002] A heading was joined to the text after it
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T15:25Z/3f6e
- date: 2026-12-23
- severity: nit
- status: open
- locus: part (d)(iii), answer
- claim: The heading ended in plansGovernment.
- evidence: The SOA's PDF runs them together too; the two are a heading and a sentence.
- source_rank: 1
- proposed_action: Put the sentence on its own line.
- applied: true
- fingerprint: c4487e61bd76

## [F-002/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T15:25Z/3f6e
- date: 2026-12-23
- resolves: F-002
- status: resolved
- note: Corrected from the source.

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-23T15:25Z/3f6e
- date: 2026-12-23
- status_set: verified
- confidence: high
- checks_run: Stem, tables, figures, parts, point values and model answers compared with the SOA's exam and solutions PDFs; objective and concept links read against the GH 201-U syllabus. Text only; no figures are computed.
- sources_checked: Exam GH 201-U curated past exam questions, p. 115, sha256:f8e94b763e54b83572dc9e11c67688d7c23965441606e61a7948b5c19726cae8 — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-gh-201u-questions.pdf; Exam GH 201-U curated past exam solutions, pp. 165-166, sha256:203daae6937e9861a305fb30bd68ea6d52d8655cecdcd52c69d2417bdb7ebf00 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gh-201u-solutions.pdf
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
- sources_checked: Exam GH 201-U curated past exam questions, p. 115, sha256:f8e94b763e54b83572dc9e11c67688d7c23965441606e61a7948b5c19726cae8 — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-gh-201u-questions.pdf; Exam GH 201-U curated past exam solutions, pp. 165-166, sha256:203daae6937e9861a305fb30bd68ea6d52d8655cecdcd52c69d2417bdb7ebf00 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gh-201u-solutions.pdf
- note: The editor's notes are right.
