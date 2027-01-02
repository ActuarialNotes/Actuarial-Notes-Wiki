---
target: questions/exam-5/cas5-practice-5.md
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
- claim: The page gave the insured's experience but never said what to calculate.
- evidence: The CAS workbook, sheet Item 5, cell B8, asks: "Calculate the premium for policy year 2019 using experience rating."
- source_rank: 1
- proposed_action: Add the sentence as the CAS prints it.
- applied: true
- fingerprint: 7ea36e281bcd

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
- checks_run: every table cell and instruction compared with the workbook; answer recomputed before the key was read; every line of the explanation; tags
- sources_checked: CAS Exam 5 sample items and solutions (September 2025), sheets Item 5 and Answer Item 5, sha256:969057c808ad614cef7d6f1efa97f8949cdc7b1cd027daa008cd2eb981b634da — https://www.casact.org/sites/default/files/2025-09/Exam_5_Prep_Booklet_2025.xlsx; Werner & Modlin, Basic Ratemaking (5th ed., May 2016), Ch. 15, pp. 289-290, sha256:6b214d4db52674df2e83343920c06781e491254bd77f27e32ba312faaff3782c — https://www.casact.org/sites/default/files/old/studynotes_werner_modlin_ratemaking.pdf
- note: Trended losses of 1,330,994 against expected losses of 1,050,000, with credibility of 38.7%, give a modification of 1.1036 and a 2019 premium of 551,823.12, as the CAS prints it.
