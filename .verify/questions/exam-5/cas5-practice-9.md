---
target: questions/exam-5/cas5-practice-9.md
created: 2027-01-02
---

## [F-001] The list of techniques was abbreviated
- entry_type: finding
- author: agent:validate-v1
- run_id: 2027-01-02T14:22Z/2e98
- date: 2027-01-02
- severity: minor
- status: open
- locus: the items and the matches
- claim: The items read "Expected Claim Technique", "Reported Dev Technique", "Reported B-F", "Paid Dev Technique." and "Paid B-F", and the ranks "1 (low)" and "5 (high)".
- evidence: The picture of the question in the CAS workbook, sheet Item 9, labels them Expected Claims Technique, Reported Development Technique, Reported Bornhuetter-Ferguson, Paid Chain Ladder and Paid Bornhuetter-Ferguson, with ranks 1 (lowest) to 5 (highest). The short names came from the solution sheet.
- source_rank: 1
- proposed_action: Use the names the question prints.
- applied: true
- fingerprint: 54c0e5c292f6

## [F-001/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2027-01-02T14:22Z/2e98
- date: 2027-01-02
- resolves: F-001
- status: resolved
- note: The items and ranks now read as the CAS question prints them. The order and the answer are unchanged.

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2027-01-02T14:22Z/2e98
- date: 2027-01-02
- status_set: verified
- confidence: high
- checks_run: every table cell and instruction compared with the workbook; answer recomputed before the key was read; the picture of the matching question read by eye; every line of the explanation; tags
- sources_checked: CAS Exam 5 sample items and solutions (September 2025), sheets Item 9 (with its picture) and Answer Item 9, sha256:969057c808ad614cef7d6f1efa97f8949cdc7b1cd027daa008cd2eb981b634da — https://www.casact.org/sites/default/files/2025-09/Exam_5_Prep_Booklet_2025.xlsx; Friedland, Estimating Unpaid Claims Using Basic Techniques (3rd version, July 2010), Ch. 9, pp. 152-153, sha256:5e9830823346d2001d9bdcebecd0d0d399cac32a9a63d5cf021a6c7f03d50464 — https://www.casact.org/sites/default/files/2021-03/5_Friedland.pdf
- note: Recomputed in thousands: expected claims 1,400, reported Bornhuetter-Ferguson 1,500, reported development 1,600, paid Bornhuetter-Ferguson 1,710, paid development 2,286. The stored answer puts them in that order.
