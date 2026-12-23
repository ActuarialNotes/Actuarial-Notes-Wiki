---
target: questions/exam-gh-201u/gh201u-ghfvc-2021f-q3.md
created: 2026-12-23
---

## [F-001] The Cadillac tax in the answer was repealed
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T15:22Z/185a
- date: 2026-12-23
- severity: minor
- status: open
- locus: part (c)(ii), answer
- claim: The answer counts $720 of Cadillac tax on health insurance, 40% of the cost above $10,200.
- evidence: Public Law 116-94, Division N, section 503 repealed this tax in December 2019, before it took effect (https://www.govinfo.gov/content/pkg/PLAW-116publ94/pdf/PLAW-116publ94.pdf, sha256 d724cc183016bdd5408a523a4fbed5326399decae4e50a4315cead2475c47aa8). Without it, health insurance belongs in the package and the tax saved is $10,850.
- source_rank: 1
- proposed_action: Add a note that the tax was repealed, so under current law health insurance joins the package and the tax saved is $10,850.
- applied: false
- fingerprint: 8529b4d54ac4

## [F-002] Two tables were run together
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T15:22Z/185a
- date: 2026-12-23
- severity: nit
- status: open
- locus: part (c), question
- claim: The employee data and the benefit costs were one table without headings.
- evidence: The SOA's question PDF prints them as two tables.
- source_rank: 1
- proposed_action: Split them.
- applied: true
- fingerprint: a8da2e457e72

## [F-002/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T15:22Z/185a
- date: 2026-12-23
- resolves: F-002
- status: resolved
- note: Corrected from the source.

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-23T15:22Z/185a
- date: 2026-12-23
- status_set: verified
- confidence: high
- checks_run: Stem, tables, figures, parts, point values and model answers compared with the SOA's exam and solutions PDFs; objective and concept links read against the GH 201-U syllabus. Package totals of $24,500 and $21,500 and tax savings of $11,570 and $10,875 recomputed in code, with the $720 and $625 lines.
- sources_checked: Exam GH 201-U curated past exam questions, pp. 91-93, sha256:f8e94b763e54b83572dc9e11c67688d7c23965441606e61a7948b5c19726cae8 — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-gh-201u-questions.pdf; Exam GH 201-U curated past exam solutions, pp. 131-133, sha256:203daae6937e9861a305fb30bd68ea6d52d8655cecdcd52c69d2417bdb7ebf00 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gh-201u-solutions.pdf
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
- sources_checked: Exam GH 201-U curated past exam questions, pp. 91-93, sha256:f8e94b763e54b83572dc9e11c67688d7c23965441606e61a7948b5c19726cae8 — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-gh-201u-questions.pdf; Exam GH 201-U curated past exam solutions, pp. 131-133, sha256:203daae6937e9861a305fb30bd68ea6d52d8655cecdcd52c69d2417bdb7ebf00 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gh-201u-solutions.pdf
- note: The editor's notes are right.
