---
target: Concepts/Discount Factor.md
created: 2026-09-28
---

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-09-28T14:47Z/aa33
- date: 2026-09-28
- status_set: verified
- confidence: medium
- checks_run: v = 1/(1+i) vs NOTE p.1; v = 1 - d vs FIN §8 p.57 eq.(8.4); v^n and PV = C v^n = C/(1+i)^n compound-interest discounting (FIN §8 p.57, §10 p.79: 1000(1+i)^-8 = 1000e^-8delta); v = e^-delta under constant force vs FIN §10 p.79. Worked example (vault's own) recomputed: 1.04^-5 = 0.8219271, PV = 8219.27 - correct (the displayed line 10,000 x 0.82193 would give 8219.30; the page carries the unrounded factor, result right, no finding). Figure (v per step back to v^4) consistent. Cross-exam: linked from cas6c-2017s-q16 and Concepts/Insurance Cash Flows.md (v = 1/(1+r)) - same meaning, no conflict. Links resolve; LaTeX fine.
- sources_checked: SOA, Notation and terminology used for Exam FM (rev. Dec 2025), PDF p.1, sha256:f6cfa778c3c08d8118ff41f1cda86eda553cf5542b73ade914082fa55a292a0c — https://www.soa.org/globalassets/assets/Files/Edu/2019/exam-fm-notation-terminology2.pdf; SOA Financial Mathematics Exam syllabus, December 2026, Topic 1 Time Value of Money, learning outcomes a)-c), PDF p.2, sha256:b4189b65d60ab3c9250a8bf5ed48a28a8365c92ab7d673aba25d50ee339edb39 — https://www.soa.org/globalassets/assets/files/edu/2026/fall/syllabi/2026-12-exam-fm-syllabus.pdf; Finan, A Basic Course in the Theory of Interest and Derivatives Markets (Arkansas Tech, 2009), §8, PDF p.57, sha256:41664968f8b6dcf60e4af92ed71bad63eda94dded40bc63e619fd3c2755efa93 — https://departments.central.edu/actsci/files/2011/08/Exam_FM_Study_GuideFinan.pdf; Finan, A Basic Course in the Theory of Interest and Derivatives Markets (Arkansas Tech, 2009), §10, PDF p.79, sha256:41664968f8b6dcf60e4af92ed71bad63eda94dded40bc63e619fd3c2755efa93 — https://departments.central.edu/actsci/files/2011/08/Exam_FM_Study_GuideFinan.pdf

## [F-001] Requirement fm-090:r5 belongs on Annuity Immediate
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-11T14:23Z/be12
- date: 2026-12-11
- severity: minor
- status: open
- locus: answerability record
- claim: exam-fm fm-090:r5 (PV of n level end-of-year payments is the payment times a_n) is placed on this page, which teaches only the single-payment discount.
- evidence: Writer's handoff G1 and a read of the page this session: the page does not teach it; it is another page's subject.
- proposed_action: Re-home to Annuity Immediate.
- applied: false
- fingerprint: c22a99f2a782

## [F-002] Requirement fm-441:r2 belongs on a perpetuity page
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-11T14:23Z/be12
- date: 2026-12-11
- severity: minor
- status: open
- locus: answerability record
- claim: exam-fm fm-441:r2 (a perpetuity-due paying every n periods has PV X/(1-v^n)): the page teaches v^n for a period n times as long, not the perpetuity formula.
- evidence: Writer's handoff G1 and a read of the page this session: the page does not teach it; it is another page's subject.
- proposed_action: Re-home the perpetuity part to the perpetuity page.
- applied: false
- fingerprint: f6bb2bd8bea6

## [C-002] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-11T14:23Z/be12
- date: 2026-12-11
- status_set: verified
- confidence: medium
- checks_run: Every definition, formula and condition re-checked against the cited pages; every number in every example (and the intermediate figures) recomputed in Python; every answerability requirement placed on or resolved to the page read against it (gaps added from the source or recorded for re-homing); FM notation table; validate_links clean.
- sources_checked: SOA, Notation and terminology used for Exam FM (rev. Dec 2025), PDF p.1, sha256:f6cfa778c3c08d8118ff41f1cda86eda553cf5542b73ade914082fa55a292a0c — https://www.soa.org/globalassets/assets/Files/Edu/2019/exam-fm-notation-terminology2.pdf; SOA Financial Mathematics Exam syllabus, December 2026, Topic 1 Time Value of Money, learning outcomes a)-c), PDF p.2, sha256:b4189b65d60ab3c9250a8bf5ed48a28a8365c92ab7d673aba25d50ee339edb39 — https://www.soa.org/globalassets/assets/files/edu/2026/fall/syllabi/2026-12-exam-fm-syllabus.pdf; Finan, A Basic Course in the Theory of Interest and Derivatives Markets (Arkansas Tech, 2009), §8, PDF p.57, sha256:41664968f8b6dcf60e4af92ed71bad63eda94dded40bc63e619fd3c2755efa93 — https://departments.central.edu/actsci/files/2011/08/Exam_FM_Study_GuideFinan.pdf; Finan, A Basic Course in the Theory of Interest and Derivatives Markets (Arkansas Tech, 2009), §10, PDF p.79, sha256:41664968f8b6dcf60e4af92ed71bad63eda94dded40bc63e619fd3c2755efa93 — https://departments.central.edu/actsci/files/2011/08/Exam_FM_Study_GuideFinan.pdf; SOA, Notation and terminology used for Exam FM, p.1, sha256:f6cfa778c3c08d8118ff41f1cda86eda553cf5542b73ade914082fa55a292a0c — https://www.soa.org/globalassets/assets/Files/Edu/2019/exam-fm-notation-terminology2.pdf; Finan, A Basic Course in the Theory of Interest and Derivatives Markets, p.57, sha256:41664968f8b6dcf60e4af92ed71bad63eda94dded40bc63e619fd3c2755efa93 — https://departments.central.edu/actsci/files/2011/08/Exam_FM_Study_GuideFinan.pdf

## [C-003] Finan's citation moved to the author's own copy
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-26T00:21Z/c8b2
- date: 2026-12-26
- locus: sources
- note: The citations of Finan's A Basic Course in the Theory of Interest and Derivatives Markets linked to a copy on Central College's site. They now link to the file as its author posted it at faculty.atu.edu/mfinan (Internet Archive capture of 15 May 2011, https://web.archive.org/web/20110515191344/http://faculty.atu.edu/mfinan/actuarieshall/mainf.pdf). The two files are the same bytes (sha256:41664968f8b6dcf60e4af92ed71bad63eda94dded40bc63e619fd3c2755efa93, the edition of February 27, 2011), so the page numbers and earlier checks stand. Nothing else was checked.

## [F-001/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-27T06:17Z/edaf
- date: 2026-12-27
- resolves: F-001
- status: resolved
- note: The answerability record now quotes the passage on the page that teaches it: fm-090:r5 on Loans and Level Payment Annuity. Checked in code: each quote is on its page today and within the question's reach. Nothing on this page was wrong.

## [F-002/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-27T06:17Z/edaf
- date: 2026-12-27
- resolves: F-002
- status: resolved
- note: The answerability record now quotes the passage on the page that teaches it: fm-441:r2 on Perpetuity and Level Perpetuity. Checked in code: each quote is on its page today and within the question's reach. Nothing on this page was wrong.

## [C-004] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2027-01-02T02:33Z/b791
- date: 2027-01-02
- status_set: verified
- confidence: medium
- checks_run: Diff re-pass: a new box gives the rate from a discount factor c = vⁿ, i = c^(−1/n) − 1, and v = e^(−δ) now says 'for constant δ'. With v = 1/(1 + i), c^(−1/n) = 1 + i. Recomputed for 4,000 random rates and terms: the rate and the time both come back to 10⁻¹³; 0.6^(−1/10) = 1.052410. Under a varying force the one-year factor is e to minus the integral of the force, so the condition is needed. The earlier Finan citations are kept from earlier passes; its archive copy could not be reopened today. Whole page read.
- sources_checked: SOA, Notation and terminology used for Exam FM (rev. Dec 2025), PDF p.1, sha256:f6cfa778c3c08d8118ff41f1cda86eda553cf5542b73ade914082fa55a292a0c — https://www.soa.org/globalassets/assets/Files/Edu/2019/exam-fm-notation-terminology2.pdf; SOA Financial Mathematics Exam syllabus, December 2026, Topic 1 Time Value of Money, learning outcomes a)-c), PDF p.2, sha256:b4189b65d60ab3c9250a8bf5ed48a28a8365c92ab7d673aba25d50ee339edb39 — https://www.soa.org/globalassets/assets/files/edu/2026/fall/syllabi/2026-12-exam-fm-syllabus.pdf; Finan, A Basic Course in the Theory of Interest and Derivatives Markets (Arkansas Tech, 2011), §8, PDF p.57, sha256:41664968f8b6dcf60e4af92ed71bad63eda94dded40bc63e619fd3c2755efa93 — https://web.archive.org/web/20110515191344/http://faculty.atu.edu/mfinan/actuarieshall/mainf.pdf; Finan, A Basic Course in the Theory of Interest and Derivatives Markets (Arkansas Tech, 2011), §10, PDF p.79, sha256:41664968f8b6dcf60e4af92ed71bad63eda94dded40bc63e619fd3c2755efa93 — https://web.archive.org/web/20110515191344/http://faculty.atu.edu/mfinan/actuarieshall/mainf.pdf; SOA, Notation and terminology used for Exam FM, p.1, sha256:f6cfa778c3c08d8118ff41f1cda86eda553cf5542b73ade914082fa55a292a0c — https://www.soa.org/globalassets/assets/Files/Edu/2019/exam-fm-notation-terminology2.pdf; Finan, A Basic Course in the Theory of Interest and Derivatives Markets, p.57, sha256:41664968f8b6dcf60e4af92ed71bad63eda94dded40bc63e619fd3c2755efa93 — https://web.archive.org/web/20110515191344/http://faculty.atu.edu/mfinan/actuarieshall/mainf.pdf; SOA, Notation and terminology used for Exam FM, v = 1/(1 + i); a constant force of interest is δ (p.1), read 2027-01-02, sha256:f6cfa778c3c08d8118ff41f1cda86eda553cf5542b73ade914082fa55a292a0c — https://www.soa.org/globalassets/assets/Files/Edu/2019/exam-fm-notation-terminology2.pdf; Wikipedia, Actuarial notation, (1 + i) = e^δ, read 2027-01-02, sha256:200b6d2015455b3abfe793578de554cc779beae5ccf775f9dbdd1006b081232d — https://en.wikipedia.org/wiki/Actuarial_notation
