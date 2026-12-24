---
target: questions/exam-gh-201u/gh201u-ghfv-2022f-q2.md
created: 2026-12-23
---

## [F-001] The facts for part (b) were in part (a)
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T02:10Z/dd38
- date: 2026-12-23
- severity: major
- status: open
- locus: parts (a) and (b), questions
- claim: The engagement and its seven findings were printed under part (a), after its question.
- evidence: The SOA's question PDF prints them after part (a), as the introduction to part (b), which asks about the items noted above.
- source_rank: 1
- proposed_action: Move them to part (b).
- applied: true
- fingerprint: 76e068b67bf3

## [F-002] The list of prescribed statements was in the answer
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T02:10Z/dd38
- date: 2026-12-23
- severity: nit
- status: open
- locus: part (b)
- claim: The six statements opened the answer, and the commentary ended with Prescribed opinion statements are and nothing after it.
- evidence: The SOA's solutions PDF, p. 91, prints the list as the end of its commentary.
- source_rank: 1
- proposed_action: Move the list.
- applied: true
- fingerprint: 2a33650f511a

## [F-003] The third item names a statement that doesn't match its reason
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T02:10Z/dd38
- date: 2026-12-23
- severity: minor
- status: open
- locus: part (b), answer, item (iii)
- claim: The answer says statement 3, meeting the requirements of the state, is violated.
- evidence: Its reason is that Medicare Supplement completion factors are a poor basis for individual business, which is statement 2 in the SOA's own list: based on appropriate actuarial assumptions.
- source_rank: 1
- proposed_action: Add a note that the reason given fits statement 2.
- applied: false
- fingerprint: 1dc3acddc36a

## [F-001/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T02:10Z/dd38
- date: 2026-12-23
- resolves: F-001
- status: resolved
- note: Part (b) opens with the seven findings.

## [F-002/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T02:10Z/dd38
- date: 2026-12-23
- resolves: F-002
- status: resolved
- note: Corrected from the source.

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-23T02:10Z/dd38
- date: 2026-12-23
- status_set: verified
- confidence: high
- checks_run: Stem, tables, figures, parts, point values and model answers compared with the SOA's exam and solutions PDFs; objective and concept links read against the GH 201-U syllabus. Text only; no figures are computed.
- sources_checked: Exam GH 201-U curated past exam questions, pp. 65-66, sha256:f8e94b763e54b83572dc9e11c67688d7c23965441606e61a7948b5c19726cae8 — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-gh-201u-questions.pdf; Exam GH 201-U curated past exam solutions, pp. 91-92, sha256:203daae6937e9861a305fb30bd68ea6d52d8655cecdcd52c69d2417bdb7ebf00 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gh-201u-solutions.pdf
- note: Matches the source.

## [F-003/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T15:36Z/b754
- date: 2026-12-23
- resolves: F-003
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
- sources_checked: Exam GH 201-U curated past exam questions, pp. 65-66, sha256:f8e94b763e54b83572dc9e11c67688d7c23965441606e61a7948b5c19726cae8 — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-gh-201u-questions.pdf; Exam GH 201-U curated past exam solutions, pp. 91-92, sha256:203daae6937e9861a305fb30bd68ea6d52d8655cecdcd52c69d2417bdb7ebf00 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gh-201u-solutions.pdf
- note: The editor's notes are right.
