---
target: questions/exam-gh-201u/gh201u-ghfv-2022s-q4ac.md
created: 2026-12-23
---

## [F-001] Page footers and broken lines were in the text
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T02:08Z/f11a
- date: 2026-12-23
- severity: nit
- status: open
- locus: part (c), question and answer
- claim: Three page footers were in the text and the formula was split over several lines.
- evidence: They are running footers in the SOA's PDFs, and the formula is one sentence.
- source_rank: 1
- proposed_action: Remove the footers and join the lines.
- applied: true
- fingerprint: e7306c780b52

## [F-001/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T02:08Z/f11a
- date: 2026-12-23
- resolves: F-001
- status: resolved
- note: Corrected from the source.

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-23T02:08Z/f11a
- date: 2026-12-23
- status_set: verified
- confidence: high
- checks_run: Stem, tables, figures, parts, point values and model answers compared with the SOA's exam and solutions PDFs; objective and concept links read against the GH 201-U syllabus. The –$23,220,000 forecast result recomputed in code.
- sources_checked: Exam GH 201-U curated past exam questions, pp. 44-45, sha256:f8e94b763e54b83572dc9e11c67688d7c23965441606e61a7948b5c19726cae8 — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-gh-201u-questions.pdf; Exam GH 201-U curated past exam solutions, pp. 62-63, sha256:203daae6937e9861a305fb30bd68ea6d52d8655cecdcd52c69d2417bdb7ebf00 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gh-201u-solutions.pdf
- note: Matches the source.
