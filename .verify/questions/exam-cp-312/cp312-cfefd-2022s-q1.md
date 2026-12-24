---
target: questions/exam-cp-312/cp312-cfefd-2022s-q1.md
created: 2026-12-23
---

## [F-001] A part the SOA removed was asked, and the current part was hidden inside it
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T01:41Z/49b2
- date: 2026-12-23
- severity: major
- status: open
- locus: part d
- claim: Part d (three reasons, 3 points) was shown as current, and the ASOP 56 part was run into it.
- evidence: The SOA's curated PDF, pp. 57–58, strikes out parts (a) to (d) and keeps only the 1-point part on ASOP 56 disclosures. The page now has that part alone, with the opening sentence and the answer list copied from the PDF, and is worth 1 point.
- source_rank: 1
- applied: true
- fingerprint: 0009e5d7a384

## [F-001/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T01:41Z/49b2
- date: 2026-12-23
- resolves: F-001
- status: resolved
- note: Fixed on the page from the source named in the finding.

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-23T01:41Z/49b2
- date: 2026-12-23
- status_set: verified
- confidence: high
- checks_run: Every stem, table, part, point value, answer and commentary compared word by word with the SOA PDFs; parts and sentences the SOA has struck out checked against its page marks; concept tags read against the question. No calculation to redo.
- sources_checked: SOA, CP 312 curated past exam questions, PDF pp. 57–58, sha256:5af15c0e1198fa330fe314bc5c669e54b30dce5aeed74e2e8e138beb7ff139dc — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-cp-312-questions.pdf; SOA, CP 312 curated past exam solutions, PDF pp. 98–102, sha256:dd6974f1322d3433c20d48deaae9d8aaa57ff926c2c6b727ee7aba707db9fa7c — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-cp-312-solutions.pdf
