---
target: questions/exam-gh-201u/gh201u-ghfvc-2021s-q3.md
created: 2026-12-23
---

## [F-001] The company is called insolvent for missing an action threshold
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T02:12Z/a2d8
- date: 2026-12-23
- severity: major
- status: open
- locus: part (b)(i), answer
- claim: The answer says the insurer is insolvent based on the 200% requirement.
- evidence: The question calls 200% of risk-based capital a threshold for corrective actions, and gives the company $5 million of equity and $7 million of adjusted capital. At 175% it is below the threshold, so corrective action is triggered. It isn't insolvent.
- source_rank: 1
- proposed_action: Add a note that 175% puts the company below the corrective action threshold and doesn't make it insolvent.
- applied: false
- fingerprint: edfd747f9b8a

## [F-002] Two of the three measures ran together
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T02:12Z/a2d8
- date: 2026-12-23
- severity: nit
- status: open
- locus: part (a), answer
- claim: Guaranty funds followed capital requirements in the same paragraph.
- evidence: The SOA's solutions PDF prints each measure as its own paragraph.
- source_rank: 1
- proposed_action: Separate them.
- applied: true
- fingerprint: c74279199a7a

## [F-002/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T02:12Z/a2d8
- date: 2026-12-23
- resolves: F-002
- status: resolved
- note: Corrected from the source.

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-23T02:12Z/a2d8
- date: 2026-12-23
- status_set: verified
- confidence: high
- checks_run: Stem, tables, figures, parts, point values and model answers compared with the SOA's exam and solutions PDFs; objective and concept links read against the GH 201-U syllabus. The $3.993 million requirement and the 175% ratio recomputed in code.
- sources_checked: Exam GH 201-U curated past exam questions, p. 90, sha256:f8e94b763e54b83572dc9e11c67688d7c23965441606e61a7948b5c19726cae8 — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-gh-201u-questions.pdf; Exam GH 201-U curated past exam solutions, pp. 129-130, sha256:203daae6937e9861a305fb30bd68ea6d52d8655cecdcd52c69d2417bdb7ebf00 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gh-201u-solutions.pdf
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
- sources_checked: Exam GH 201-U curated past exam questions, p. 90, sha256:f8e94b763e54b83572dc9e11c67688d7c23965441606e61a7948b5c19726cae8 — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-gh-201u-questions.pdf; Exam GH 201-U curated past exam solutions, pp. 129-130, sha256:203daae6937e9861a305fb30bd68ea6d52d8655cecdcd52c69d2417bdb7ebf00 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gh-201u-solutions.pdf
- note: The editor's notes are right.
