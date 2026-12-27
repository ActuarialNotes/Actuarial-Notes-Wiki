---
target: questions/exam-gh-201u/gh201u-ghvru-2024s-q7.md
created: 2026-12-23
---

## [F-001] Lines were broken up and out of place
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T02:11Z/97ee
- date: 2026-12-23
- severity: minor
- status: open
- locus: parts (a) and (d), answers
- claim: Half of a sentence of commentary opened the answer to (a), one heading was joined to the text before it, and the duties in (d) ran together as one paragraph.
- evidence: The SOA's solutions PDF, pp. 111 and 113, prints the sentence as commentary, four headed cycles, and each duty on its own line.
- source_rank: 1
- proposed_action: Set them as the PDF does.
- applied: true
- fingerprint: bc84770a6802

## [F-002] Two dates have the wrong year
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T02:11Z/97ee
- date: 2026-12-23
- severity: nit
- status: open
- locus: part (c), answer
- claim: The entries are dated 7/31/2023 and 8/31/2023.
- evidence: The question asks for 7/31/20X2 and 8/31/20X2, and the workbook, tab LO2 A16, uses those dates. The solutions PDF prints 2023.
- source_rank: 1
- proposed_action: None needed; it is the SOA's misprint.
- applied: false
- fingerprint: 6316d06abc07

## [F-001/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T02:11Z/97ee
- date: 2026-12-23
- resolves: F-001
- status: resolved
- note: Corrected from the source.

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-23T02:11Z/97ee
- date: 2026-12-23
- status_set: verified
- confidence: high
- checks_run: Stem, tables, figures, parts, point values and model answers compared with the SOA's exam and solutions PDFs; objective and concept links read against the GH 201-U syllabus. Every entry checked to balance and the earned premium of $250 a half month recomputed; they agree with the workbook's entries.
- sources_checked: Exam GH 201-U curated past exam questions, p. 79, sha256:f8e94b763e54b83572dc9e11c67688d7c23965441606e61a7948b5c19726cae8 — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-gh-201u-questions.pdf; Exam GH 201-U curated past exam solutions, pp. 111-113, sha256:203daae6937e9861a305fb30bd68ea6d52d8655cecdcd52c69d2417bdb7ebf00 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gh-201u-solutions.pdf; Exam GH 201-U curated past exam workbook, tabs LO2 Q16 and A16, sha256:efc26ed5b6f12be478ed6bd67bcbfbb9dd939b47c9054ceefb3601f011aeded2 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gh-201u-excel.xlsx
- note: Matches the source.
