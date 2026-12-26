---
target: questions/exam-gh-201u/gh201u-ghfva-2021f-q2.md
created: 2026-12-23
---

## [F-001] Two products' premiums are swapped in part (h)
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T02:04Z/77e9
- date: 2026-12-23
- severity: major
- status: open
- locus: part (h), answer
- claim: Individual Medicare Supplement is given premium of $472 and a PDR of $6.4, and Individual Major Medical $47 and $0.6.
- evidence: The question's table gives Major Medical $472 and Medicare Supplement $47. On the answer's own method Major Medical gets 472 / 1,262 x 17 = $6.4 and Medicare Supplement 47 / 1,262 x 17 = $0.6. The solutions PDF, p. 18, prints them swapped.
- source_rank: 1
- proposed_action: Add a note that the two products' premiums and PDRs are swapped: Major Medical $6.4, Medicare Supplement $0.6.
- applied: false
- fingerprint: 2bc4ad533a42

## [F-002] The answer uses a different cash flow from the question
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T02:04Z/77e9
- date: 2026-12-23
- severity: minor
- status: open
- locus: part (d), answer, Individual Major Medical, year 5
- claim: The answer uses $15 for year 5.
- evidence: The question's table gives $5. No reserve changes, because the losses end in year 4: the combined Major Medical reserve is 18 + 6 = $24 and the reporting-level reserve 14 + 3 = $17 either way.
- source_rank: 1
- proposed_action: Add a note that the question gives $5 and the reserves are the same.
- applied: false
- fingerprint: 7d1066d3efd3

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-23T02:04Z/77e9
- date: 2026-12-23
- status_set: verified
- confidence: high
- checks_run: Stem, tables, figures, parts, point values and model answers compared with the SOA's exam and solutions PDFs; objective and concept links read against the GH 201-U syllabus. Every reserve in (c), (d), (f) and (h) recomputed in code.
- sources_checked: Exam GH 201-U curated past exam questions, pp. 11-14, sha256:f8e94b763e54b83572dc9e11c67688d7c23965441606e61a7948b5c19726cae8 — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-gh-201u-questions.pdf; Exam GH 201-U curated past exam solutions, pp. 15-18, sha256:203daae6937e9861a305fb30bd68ea6d52d8655cecdcd52c69d2417bdb7ebf00 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gh-201u-solutions.pdf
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
- sources_checked: Exam GH 201-U curated past exam questions, pp. 11-14, sha256:f8e94b763e54b83572dc9e11c67688d7c23965441606e61a7948b5c19726cae8 — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-gh-201u-questions.pdf; Exam GH 201-U curated past exam solutions, pp. 15-18, sha256:203daae6937e9861a305fb30bd68ea6d52d8655cecdcd52c69d2417bdb7ebf00 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gh-201u-solutions.pdf
- note: The editor's notes are right.
