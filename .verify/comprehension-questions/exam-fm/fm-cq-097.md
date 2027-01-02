---
target: comprehension-questions/exam-fm/fm-cq-097.md
created: 2027-01-02
---

## [F-001] The explanation appears to exclude the correct option
- entry_type: finding
- author: agent:validate-v1
- run_id: 2027-01-02T03:08Z/adea
- date: 2027-01-02
- severity: minor
- status: open
- locus: explanation, second sentence
- claim: The explanation says "a stream of equal payments with a finite term is a level annuity, and one whose payments never stop is a level perpetuity." The correct option has no last payment, so a reader could conclude that it is not a level annuity.
- evidence: The ACTU 371 slides define an annuity with level payments as one whose payments are all equal (PDF p.4) and a perpetuity as an annuity whose payments continue forever (PDF p.29). A level perpetuity is therefore a level payment annuity, which is the step the explanation leaves out. The SOA syllabus (PDF p.3) lists the term "level payment annuity" in outcome a) and both "Level annuity, finite term" and "Level perpetuity" in outcome b).
- source_rank: 3
- proposed_action: The payments need not stop. A perpetuity is an annuity whose payments continue forever, so a level perpetuity is also a level payment annuity.
- applied: true
- fingerprint: b0f67a697675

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
- checks_run: answered by a second checker without seeing the key: D, matches; which stream has equal payments; every wrong option checked
- sources_checked: Alghamdi, ACTU 371 Financial Mathematics, Chapter 2: Annuities (King Saud University lecture slides), §2.1, level payments, PDF p.4, sha256:87879381a7eab372acc4b2be98e1ef0c0f4889f32caa6d379d4f40e71d053aeb — https://faculty.ksu.edu.sa/sites/default/files/__ACTU371_CH2MN_4.pdf; Alghamdi, ACTU 371 Financial Mathematics, Chapter 2: Annuities (King Saud University lecture slides), §2.4, a perpetuity is an annuity, PDF p.29, sha256:87879381a7eab372acc4b2be98e1ef0c0f4889f32caa6d379d4f40e71d053aeb — https://faculty.ksu.edu.sa/sites/default/files/__ACTU371_CH2MN_4.pdf; SOA Financial Mathematics Exam syllabus, December 2026, Topic 2, learning outcomes a) and b), PDF p.3, sha256:b4189b65d60ab3c9250a8bf5ed48a28a8365c92ab7d673aba25d50ee339edb39 — https://www.soa.org/globalassets/assets/files/edu/2026/fall/syllabi/2026-12-exam-fm-syllabus.pdf
- note: The cited sources support the correct answer. One issue with the wording was found and corrected in this check.
