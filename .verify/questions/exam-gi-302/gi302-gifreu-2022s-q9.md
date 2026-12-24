---
target: questions/exam-gi-302/gi302-gifreu-2022s-q9.md
created: 2026-12-23
---

## [F-001] The change in loss reserve is off by 100
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T01:55Z/df91
- date: 2026-12-23
- severity: nit
- status: open
- locus: part b, answer, table
- claim: The change for prior accident years is given as -110,000.
- evidence: 35,600 - 145,700 = -110,100, and the row above needs it: 142,200 - 110,100 = 32,100. The SOA's workbook, tab S22 Q09, has -110,100. The table is transcribed as published.
- source_rank: 1
- proposed_action: Add a note that the figure is -110,100.
- applied: false
- fingerprint: e7434e13b08c

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-23T01:55Z/df91
- date: 2026-12-23
- status_set: verified
- confidence: high
- checks_run: Stem, tables, figures, parts, point values and model answers compared with the SOA's exam and solutions PDFs; objective and concept links read against the GI 302 syllabus. Recomputed in code from the question's and case study's figures.
- sources_checked: Exam GI 302 curated past exam questions, p. 55, sha256:f06567c5e9267b7fbd4cf14bfa13ddf6b1b9aa0fc78f3d577e54368f15965f8a — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-gi-302-questions.pdf; Exam GI 302 curated past exam solutions, pp. 81-82, sha256:fda169f00d395be1646554f4e52bd040cc5d8bdf48c1987823d44281288d96fc — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gi-302-solutions.pdf; Exam GI 302 curated solutions workbook, tab S22 Q09, sha256:0f4adc46cb7d1784810315e5fd574613f1c653f2a7d6daa1ac0e4642d6e50b1d — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gi-302-excel-solutions.xlsx
- note: Matches the source.
