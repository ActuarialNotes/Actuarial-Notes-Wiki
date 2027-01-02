---
target: comprehension-questions/exam-fm/fm-cq-109.md
created: 2027-01-02
---

## [F-001] The question leaves out "arithmetic", so three options show a decreasing annuity
- entry_type: finding
- author: agent:validate-v1
- run_id: 2027-01-02T03:08Z/adea
- date: 2027-01-02
- severity: major
- status: open
- locus: stem
- claim: The question asks "Which payments, made at the ends of years 1 to 4, form a decreasing annuity?" and marks options A and C wrong.
- evidence: The SOA syllabus (Topic 2, outcome a, PDF p.3) names two kinds: "arithmetic increasing/decreasing annuity, geometric increasing/decreasing annuity". Option A (800, 400, 200, 100) halves each year and option C (400, 360, 324, 291.60) falls by 10% each year, so both are geometric decreasing annuities. Option D is the only arithmetic one. Question fm-cq-100 on increasing payments does say "arithmetic".
- source_rank: 1
- proposed_action: Which payments, made at the ends of years 1 to 4, form an arithmetic decreasing annuity?
- applied: true
- fingerprint: 564d42864d5c

## [F-001/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2027-01-02T03:08Z/adea
- date: 2027-01-02
- resolves: F-001
- status: resolved
- note: Corrected on 2 January 2027. The question was then answered again without the key, and the answer matches.

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2027-01-02T03:08Z/adea
- date: 2027-01-02
- status_set: verified
- confidence: medium
- checks_run: answered by a second checker without seeing the key: D, matches; differences and ratios of each stream recomputed; every wrong option checked
- sources_checked: Alghamdi, ACTU 371 Financial Mathematics, Chapter 2: Annuities (King Saud University lecture slides), §2.8(B), unit decreasing annuity pays n, n-1, ..., 1, PDF p.68, sha256:87879381a7eab372acc4b2be98e1ef0c0f4889f32caa6d379d4f40e71d053aeb — https://faculty.ksu.edu.sa/sites/default/files/__ACTU371_CH2MN_4.pdf; SOA Financial Mathematics Exam syllabus, December 2026, Topic 2, learning outcome a), PDF p.3, sha256:b4189b65d60ab3c9250a8bf5ed48a28a8365c92ab7d673aba25d50ee339edb39 — https://www.soa.org/globalassets/assets/files/edu/2026/fall/syllabi/2026-12-exam-fm-syllabus.pdf
- note: The cited sources support the correct answer. One issue with the wording was found and corrected in this check.
