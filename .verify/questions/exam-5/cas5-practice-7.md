---
target: questions/exam-5/cas5-practice-7.md
created: 2027-01-02
---

## [F-001] Solution 2 uses a different technique from the one the question names
- entry_type: finding
- author: agent:validate-v1
- run_id: 2027-01-02T14:22Z/2e98
- date: 2027-01-02
- severity: major
- status: open
- locus: Part a, "Solution 2:"
- claim: Solution 2 estimates 38,743 from a case outstanding development factor of 1.69, built from the reported and paid factors to ultimate.
- evidence: Part a asks for the incremental paid to previous case outstanding technique. Friedland calls that Approach #1 (pp. 265-267): project the case outstanding and the incremental paid claims with ratios to the previous case outstanding. Solution 1 does this and gets 38,009. Solution 2 uses the factor formula of Approach #2 (pp. 268-269), a separate technique, so its answer is different. The CAS workbook, sheet Answer Item 7, prints both solutions and doesn't say why the second answers the question. The arithmetic in both is right.
- source_rank: 1
- proposed_action: A maintainer to decide whether to add a note that Solution 2 is Friedland's Approach #2, and that 38,009 is the answer by the technique the question names.
- applied: false
- fingerprint: b3ef2f770e9e

## [C-001] Validation pass — disputed
- entry_type: comment
- author: agent:validate-v1
- run_id: 2027-01-02T14:22Z/2e98
- date: 2027-01-02
- status_set: disputed
- checks_run: every table cell and instruction compared with the workbook; answer recomputed before the key was read; every line of both solutions; part b read against the textbook; tags
- sources_checked: CAS Exam 5 sample items and solutions (September 2025), sheets Item 7, Answer Item 7, Item 8 and Answer Item 8, sha256:969057c808ad614cef7d6f1efa97f8949cdc7b1cd027daa008cd2eb981b634da — https://www.casact.org/sites/default/files/2025-09/Exam_5_Prep_Booklet_2025.xlsx; Friedland, Estimating Unpaid Claims Using Basic Techniques (3rd version, July 2010), Ch. 12, pp. 265-269, sha256:5e9830823346d2001d9bdcebecd0d0d399cac32a9a63d5cf021a6c7f03d50464 — https://www.casact.org/sites/default/files/2021-03/5_Friedland.pdf
- note: The tables, Solution 1 (38,009) and part b agree with the CAS workbook and Friedland. The CAS's Solution 2 (38,743) is copied correctly but uses a different technique from the one the question names, and that is still open.
