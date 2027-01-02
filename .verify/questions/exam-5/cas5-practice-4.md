---
target: questions/exam-5/cas5-practice-4.md
created: 2027-01-02
---

## [F-001] The question itself was missing
- entry_type: finding
- author: agent:validate-v1
- run_id: 2027-01-02T14:22Z/2e98
- date: 2027-01-02
- severity: critical
- status: open
- locus: end of the question, before the explanation
- claim: The page gave all the data but never said what to calculate.
- evidence: The CAS workbook, sheet Item 4, cell B33, asks: "Calculate the indicated rate change using the Bornhuetter-Ferguson method for the latest 3 accident years, including the Berquist-Sherman adjustment for case outstanding."
- source_rank: 1
- proposed_action: Add the sentence as the CAS prints it.
- applied: true
- fingerprint: 1d7f312fdcbf

## [F-001/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2027-01-02T14:22Z/2e98
- date: 2027-01-02
- resolves: F-001
- status: resolved
- note: The sentence is now on the page, copied from the workbook.

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2027-01-02T14:22Z/2e98
- date: 2027-01-02
- status_set: verified
- confidence: high
- checks_run: every table cell and instruction compared with the workbook; answer recomputed before the key was read; every figure of the explanation, both solutions; trend periods; the note on the CAS's error; tags
- sources_checked: CAS Exam 5 sample items and solutions (September 2025), sheets Item 4 and Answer Item 4, sha256:969057c808ad614cef7d6f1efa97f8949cdc7b1cd027daa008cd2eb981b634da — https://www.casact.org/sites/default/files/2025-09/Exam_5_Prep_Booklet_2025.xlsx; Werner & Modlin, Basic Ratemaking (5th ed., May 2016), Ch. 7, pp. 133-136; Ch. 8, p. 143, sha256:6b214d4db52674df2e83343920c06781e491254bd77f27e32ba312faaff3782c — https://www.casact.org/sites/default/files/old/studynotes_werner_modlin_ratemaking.pdf; Friedland, Estimating Unpaid Claims Using Basic Techniques (3rd version, July 2010), Ch. 9, p. 153; Ch. 13, p. 286, sha256:5e9830823346d2001d9bdcebecd0d0d399cac32a9a63d5cf021a6c7f03d50464 — https://www.casact.org/sites/default/files/2021-03/5_Friedland.pdf
- note: Recomputed from the question's tables: an indicated change of 11.25% with the average of the three loss ratios, and 10.97% with the weighted average, both as the CAS prints them. The note on the page is right that the average earned date should read 1/1/2026: the workbook's own trend period cell uses that date.
