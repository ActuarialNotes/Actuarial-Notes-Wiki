---
target: questions/exam-f1ila/cia-f1ila-2025s-q11.md
created: 2026-12-24
---

## [F-001] A solvency buffer is left out
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-24T00:55Z/4ee7
- date: 2026-12-24
- severity: major
- status: open
- locus: part b, worksheet used for parts c and d
- claim: A contractual service margin of 1,043
- evidence: The question sets other solvency buffers at 5.0% of the present value of future cash flows. The worksheet lists the 5.0% without using it. With it, the cost of capital is 1,864 and the margin is about 1,408. The product still isn't onerous.
- source_rank: 1
- proposed_action: Say so in a note under the answer. The answer stays as the CIA printed it.
- applied: true
- fingerprint: d9911e180b3d

## [F-001/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-24T00:55Z/4ee7
- date: 2026-12-24
- resolves: F-001
- status: resolved
- note: A note under the answer now says this. The answer is kept as the CIA printed it.

## [C-001] Validation pass — in_review
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-24T00:55Z/4ee7
- date: 2026-12-24
- status_set: in_review
- checks_run: Question, points, tables and answer compared with the CIA's files by regenerating the question; the English translation read against the French; objective and concept tags read against the CIA's syllabus. Every present value, buffer and margin recomputed. The notes on errors were written by this checker, so a second checker has to read them before the question can be verified.
- sources_checked: CIA, FCIA Exam 1 – Individual Life and Annuities, June 2025 paper and participants' solutions, Q11, sha256:1331621db94a21ad63e3cc2c111f2d714397df42f6b092946669757980b99ef7 — https://www.cia-ica.ca/publications/226013e/; CIA, FCIA Exam 1 – Individual Life and Annuities syllabus, learning objectives, sha256:ff0543bc33cd8d299931b668b66d589ebd03f5bc7595fd11ce67173d4e1a9097 — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=848063&fid=848064
