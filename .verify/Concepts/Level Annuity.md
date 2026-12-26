---
target: Concepts/Level Annuity.md
created: 2026-09-28
---

## [F-001] Annuity-due value carries rounding (3,723.3 vs 3,723.25)
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-09-28T14:47Z/aa33
- date: 2026-09-28
- severity: minor
- status: open
- locus: example 'Annuity-Immediate vs. Annuity-Due', second line
- claim: 'Due: 1000 × ä_4 = 3546.0 × 1.05 = 3723.3'
- evidence: Recomputed (python): a_4@5% = 3.545951, 1,000 a_4 = 3,545.95; ä_4 = 3.723248, 1,000 ä_4 = 3,723.25. 3,546.0 × 1.05 = 3,723.3 carries the rounding of 3,545.95 up to 3,546.0.
- source_rank: 5
- proposed_action: Maintainer: show 3,545.95 and 3,723.25.
- applied: false
- fingerprint: 18c16f9c533a

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-09-28T14:47Z/aa33
- date: 2026-09-28
- status_set: verified
- confidence: medium
- checks_run: Level annuity / level payment annuity and 'Level annuity, finite term' vs SYL p.3; immediate (end) and due (beginning) vs NOTE p.1 (image); a_n = (1-v^n)/i vs FIN p.144; ä_n = (1-v^n)/d vs FIN p.158; ä_n = (1+i)a_n vs FIN Thm 16.2 p.160. Example recomputed in python: 3,545.95 (page 3,546.0, fine at 1 d.p.) and 3,723.25 (F-001). Links, figure, LaTeX resolve. Medium: example is the vault's own.
- sources_checked: SOA, Notation and terminology used for Exam FM (rev. Dec 2025), PDF p.1, sha256:f6cfa778c3c08d8118ff41f1cda86eda553cf5542b73ade914082fa55a292a0c — https://www.soa.org/globalassets/assets/Files/Edu/2019/exam-fm-notation-terminology2.pdf; Finan, A Basic Course in the Theory of Interest and Derivatives Markets (Arkansas Tech, 2009), §15 Present and Accumulated Values of an Annuity-Immediate, PDF p.144-145, sha256:41664968f8b6dcf60e4af92ed71bad63eda94dded40bc63e619fd3c2755efa93 — https://departments.central.edu/actsci/files/2011/08/Exam_FM_Study_GuideFinan.pdf; Finan, A Basic Course in the Theory of Interest and Derivatives Markets (Arkansas Tech, 2009), §16 Annuity in Advance: Annuity Due, PDF p.157-160, sha256:41664968f8b6dcf60e4af92ed71bad63eda94dded40bc63e619fd3c2755efa93 — https://departments.central.edu/actsci/files/2011/08/Exam_FM_Study_GuideFinan.pdf; SOA Financial Mathematics Exam syllabus, December 2026, Topic 2 Annuities/cash flows with non-contingent payments (20-30%), learning outcomes a)-b), PDF p.3, sha256:b4189b65d60ab3c9250a8bf5ed48a28a8365c92ab7d673aba25d50ee339edb39 — https://www.soa.org/globalassets/assets/files/edu/2026/fall/syllabi/2026-12-exam-fm-syllabus.pdf

## [F-001/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-09-29T19:42Z/d7d3
- date: 2026-09-29
- resolves: F-001
- status: resolved
- note: Example rewritten as one align*: 1,000·a_4@5% = 1,000 × 3.545951 = 3,545.95 and 1,000·ä_4 = 1.05 × 3,545.951 = 3,723.25 (was 3,546.0 and 3,723.3, which carried the rounding). Python: a_4 = 3.5459505, ä_4 = 3.7232480.

## [C-002] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-09-29T19:42Z/d7d3
- date: 2026-09-29
- status_set: verified
- confidence: medium
- checks_run: Re-checked on the new bytes: level annuity = level payment annuity and 'Level annuity, finite term' vs syllabus p.3; level payments at equal intervals vs Finan p.143; immediate (end) / due (beginning) vs notation note p.1; a_n = (1-v^n)/i vs Finan p.144; ä_n = (1-v^n)/d vs Finan p.158; ä_n = (1+i)a_n vs Finan p.160. Example recomputed in python: a_4@5% = 3.545951, 3,545.95; ä_4 = 3.723248, 3,723.25. 6 math nodes typeset in KaTeX; links and figure resolve.
- sources_checked: SOA, Notation and terminology used for Exam FM, p.1, sha256:f6cfa778c3c08d8118ff41f1cda86eda553cf5542b73ade914082fa55a292a0c — https://www.soa.org/globalassets/assets/Files/Edu/2019/exam-fm-notation-terminology2.pdf; Finan, A Basic Course in the Theory of Interest and Derivatives Markets, p.143-144, 158-160, sha256:41664968f8b6dcf60e4af92ed71bad63eda94dded40bc63e619fd3c2755efa93 — https://departments.central.edu/actsci/files/2011/08/Exam_FM_Study_GuideFinan.pdf; SOA Financial Mathematics Exam syllabus, December 2026, p.3, sha256:b4189b65d60ab3c9250a8bf5ed48a28a8365c92ab7d673aba25d50ee339edb39 — https://www.soa.org/globalassets/assets/files/edu/2026/fall/syllabi/2026-12-exam-fm-syllabus.pdf

## [F-002] Unsupported claim that no formula gives i for n > 2
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-11T14:23Z/b5ca
- date: 2026-12-11
- severity: minor
- status: open
- locus: Finding the interest rate
- claim: Page said no formula gives i when n > 2; a polynomial of degree 3 or 4 has algebraic roots, and Finan says algebraic solution is practical for small n
- evidence: Finan, A Basic Course in the Theory of Interest and Derivatives Markets, p.192
- proposed_action: Reword: polynomial in v of degree n, algebraic for small n, else numerical
- applied: true
- fingerprint: 9f995a9cc178

## [C-003] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-11T14:23Z/b5ca
- date: 2026-12-11
- status_set: verified
- confidence: medium
- checks_run: Every formula re-derived against Finan and the SOA notation sheet; every example number recomputed in Python; answerability requirements placed or resolved here checked as taught (re-homing findings left open for the coordinator); links validated.
- sources_checked: SOA, Notation and terminology used for Exam FM, p.1, sha256:f6cfa778c3c08d8118ff41f1cda86eda553cf5542b73ade914082fa55a292a0c — https://www.soa.org/globalassets/assets/Files/Edu/2019/exam-fm-notation-terminology2.pdf; Finan, A Basic Course in the Theory of Interest and Derivatives Markets, p.143-144, 158-160, sha256:41664968f8b6dcf60e4af92ed71bad63eda94dded40bc63e619fd3c2755efa93 — https://departments.central.edu/actsci/files/2011/08/Exam_FM_Study_GuideFinan.pdf; SOA Financial Mathematics Exam syllabus, December 2026, p.3, sha256:b4189b65d60ab3c9250a8bf5ed48a28a8365c92ab7d673aba25d50ee339edb39 — https://www.soa.org/globalassets/assets/files/edu/2026/fall/syllabi/2026-12-exam-fm-syllabus.pdf; Finan, A Basic Course in the Theory of Interest and Derivatives Markets, p.144-147, 157-161, 168, 176-178, 184, 192, 210-213, 218-220, 228-232, 237-239, 268, sha256:41664968f8b6dcf60e4af92ed71bad63eda94dded40bc63e619fd3c2755efa93 — https://departments.central.edu/actsci/files/2011/08/Exam_FM_Study_GuideFinan.pdf; SOA, Notation and terminology used for Exam FM, p.1-2, sha256:f6cfa778c3c08d8118ff41f1cda86eda553cf5542b73ade914082fa55a292a0c — https://www.soa.org/globalassets/assets/Files/Edu/2019/exam-fm-notation-terminology2.pdf

## [F-002/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-11T14:23Z/b5ca
- date: 2026-12-11
- resolves: F-002
- status: resolved
- note: Reworded: the equation is a polynomial in v of degree n, solved algebraically for small n (n = 2), otherwise numerically (Finan p.192).

## [C-004] Finan's citation moved to the author's own copy
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-26T00:21Z/c8b2
- date: 2026-12-26
- locus: sources
- note: The citations of Finan's A Basic Course in the Theory of Interest and Derivatives Markets linked to a copy on Central College's site. They now link to the file as its author posted it at faculty.atu.edu/mfinan (Internet Archive capture of 15 May 2011, https://web.archive.org/web/20110515191344/http://faculty.atu.edu/mfinan/actuarieshall/mainf.pdf). The two files are the same bytes (sha256:41664968f8b6dcf60e4af92ed71bad63eda94dded40bc63e619fd3c2755efa93, the edition of February 27, 2011), so the page numbers and earlier checks stand. Nothing else was checked.
