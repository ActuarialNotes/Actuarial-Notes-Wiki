---
target: Concepts/Accumulated Value.md
created: 2026-09-28
---

## [F-001] Multi-cash-flow formula a(t)/a(t_k) stated without the compound-interest condition; contradicts SOA's simple-interest convention
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-09-28T14:47Z/aa33
- date: 2026-09-28
- severity: major
- status: open
- locus: formula block 'AV = sum_k C_{t_k} a(t)/a(t_k)' (lines 20-22) and the accumulation-factor bullet (line 26)
- claim: For cash flows C_{t_k} at times t_k <= t, 'the total accumulated value at time t is AV = sum_k C_{t_k} a(t)/a(t_k)', with a(t)/a(s) called the accumulation factor, stated for any accumulation function.
- evidence: SOA's notation note (NOTE p.2, read as page image) states: 'If an examination question specifies simple interest, the accumulation function for each cash flow is given by a(t) = 1 + ti, with t measured from the moment that cash flow occurs.' Finan Remark 4.3 (p.31) contrasts exactly this with the a(t)/a(s) approach of §2 (p.16): 'According to the SOA/CAS, simple interest is generally understood to mean that the linear function starts all over again from the date of each deposit or withdrawal.' SOA sample solution 112 (solutions PDF p.32) applies it: Gomer's deposit at time 3 accumulates by 'accumulation function from time 3 is 1 + yt', i.e. 1000(1 + 2y) at time 5, not 1000 a(5)/a(3). Recomputation: 100 deposited at t=1 at 10% simple, valued at t=3 — SOA convention 100(1 + 0.1*2) = 120.00; the page's a(t)/a(t_k) with a(t) = 1 + it (the form the linked [[Accumulation Function]] page lists for simple interest) gives 100(1.3/1.1) = 118.18. The formula is right for compound interest and any force of interest, but the page states it without that condition, and an FM student applying it to a simple-interest question gets a different number from SOA's.
- source_rank: 1
- proposed_action: Maintainer: state that a(t)/a(t_k) holds under compound interest (or a force of interest), and that under simple interest SOA accumulates each cash flow by 1 + i(t - t_k) from its own date (NOTE p.2).
- applied: false
- fingerprint: fa2d4d453b0c

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-09-28T14:47Z/aa33
- date: 2026-09-28
- status_set: verified
- confidence: low
- checks_run: Definition vs NOTE p.1 ('future value' when all cash flows are accumulated) and SYL Topic 1/2 (p.2-3): consistent. AV = PV*a(t) and the accumulation factor a(t)/a(s) vs Finan §2 p.16: match; compound form (1+i)^(t-t_k) vs Finan §6 p.41: match. Simple-interest case vs NOTE p.2 (page image) and SOA S112 p.32: the general a(t)/a(t_k) form conflicts -> F-001 (major, open). Worked example recomputed in python: 500(1.05)^4 = 607.753, 800(1.05)^2 = 882.000, total 1489.75 = page. Links [[Accumulation Function]], [[Present Value]] resolve; figure Media/Figures/Accumulated_Value.svg exists; LaTeX renders (\$$500$ is the vault's escaped-dollar pattern). Example is the vault's own.
- sources_checked: SOA, Notation and terminology used for Exam FM (rev. Dec 2025), PDF p.1, sha256:f6cfa778c3c08d8118ff41f1cda86eda553cf5542b73ade914082fa55a292a0c — https://www.soa.org/globalassets/assets/Files/Edu/2019/exam-fm-notation-terminology2.pdf; SOA, Notation and terminology used for Exam FM (rev. Dec 2025), PDF p.2, sha256:f6cfa778c3c08d8118ff41f1cda86eda553cf5542b73ade914082fa55a292a0c — https://www.soa.org/globalassets/assets/Files/Edu/2019/exam-fm-notation-terminology2.pdf; SOA Financial Mathematics Exam syllabus, December 2026, Topic 1 Time Value of Money (5-15%), learning outcomes a)-d), PDF p.2, sha256:b4189b65d60ab3c9250a8bf5ed48a28a8365c92ab7d673aba25d50ee339edb39 — https://www.soa.org/globalassets/assets/files/edu/2026/fall/syllabi/2026-12-exam-fm-syllabus.pdf; SOA Financial Mathematics Exam syllabus, December 2026, Topic 2 Annuities/cash flows with non-contingent payments, learning objective and outcome b), PDF p.3, sha256:b4189b65d60ab3c9250a8bf5ed48a28a8365c92ab7d673aba25d50ee339edb39 — https://www.soa.org/globalassets/assets/files/edu/2026/fall/syllabi/2026-12-exam-fm-syllabus.pdf; Finan, A Basic Course in the Theory of Interest and Derivatives Markets (Arkansas Tech, 2009), §2 Accumulation and Amount Functions (Remark 2.1, accumulation factor), PDF p.16, sha256:41664968f8b6dcf60e4af92ed71bad63eda94dded40bc63e619fd3c2755efa93 — https://departments.central.edu/actsci/files/2011/08/Exam_FM_Study_GuideFinan.pdf; Finan, A Basic Course in the Theory of Interest and Derivatives Markets (Arkansas Tech, 2009), §4 Linear Accumulation Functions: Simple Interest (Remark 4.3, SOA/CAS convention), PDF p.31, sha256:41664968f8b6dcf60e4af92ed71bad63eda94dded40bc63e619fd3c2755efa93 — https://departments.central.edu/actsci/files/2011/08/Exam_FM_Study_GuideFinan.pdf; Finan, A Basic Course in the Theory of Interest and Derivatives Markets (Arkansas Tech, 2009), §6 Exponential Accumulation Functions: Compound Interest, PDF p.41, sha256:41664968f8b6dcf60e4af92ed71bad63eda94dded40bc63e619fd3c2755efa93 — https://departments.central.edu/actsci/files/2011/08/Exam_FM_Study_GuideFinan.pdf; SOA Exam FM Sample Solutions (rev. Aug 2026), Q 112, solutions PDF p.32, sha256:ae4ec6082b43944a0c44cefaf02cdc24cf2e011dcd57366ea5f9cb32d3323f69 — https://www.soa.org/globalassets/assets/files/edu/2018/2018-10-exam-fm-sample-solutions.pdf

## [F-001/R] Accumulation-factor sum restricted; SOA's simple-interest rule added
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-09-29T19:42Z/d7d3
- date: 2026-09-29
- resolves: F-001
- status: resolved
- note: The multi-cash-flow formula AV = Σ C a(t)/a(t_k) is now stated for compound interest, a force of interest or a given accumulation function other than simple interest (Finan §2 Remark 2.1 p.16: k deposited at s grows to k a(t)/a(s); §10 Example 10.7 p.82: 10 a(5)/a(2) = 10 exp(∫_2^5 δ)), with the compound form Σ C (1+i)^(t−t_k) as its own block. Added a bullet and block for simple interest: AV = Σ C [1 + i(t − t_k)], each cash flow's clock starting at its own date — SOA notation note p.2 ('the accumulation function for each cash flow is given by a(t) = 1 + ti, with t measured from the moment that cash flow occurs'), Finan Remark 4.3 p.31 and Example 4.5 (100(1.2) − 50(1.1) = 65). The AV = PV(1+i)^t line is now labelled compound interest. New worked example (the vault's own): 100 at t=0 and 100 at t=1, 10% simple, valued at t=3 — recomputed in python: 100(1.3) + 100(1.2) = 250.00 (SOA convention) vs 100(1.3) + 100(1.3/1.1) = 248.18 by the ratio, which the example names as the wrong route.

## [C-002] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-09-29T19:42Z/d7d3
- date: 2026-09-29
- status_set: verified
- confidence: medium
- checks_run: Re-verified after resolving F-001. Definition vs NOTE p.1 ('future value' when all cash flows are accumulated): consistent. AV = PV a(t) and accumulation factor a(t)/a(s) = value at t of 1 deposited at s vs Finan Remark 2.1 p.16: match; compound (1+i)^(t−s) vs Finan §7 p.50-51: match; force of interest a(t)/a(s) = exp(∫_s^t δ_r dr) vs Finan Example 10.7 p.82 (10 a(5)/a(2) = 10 e^{∫_2^5 δ}): match. Multi-cash-flow Σ C a(t)/a(t_k) now carries its condition; simple-interest block Σ C[1 + i(t − t_k)] vs NOTE p.2, Finan Remark 4.3/Example 4.5 p.31 and SOA S112 p.32 (Gomer's deposit at time 3 accumulates by 1 + 2y to time 5): match. Syllabus Topic 1 b) p.2 asks for these values under simple or compound interest. Examples recomputed in python: 500(1.05)^4 = 607.753, 800(1.05)^2 = 882.000, total 1489.75 = page; simple-interest example 100(1.3) + 100(1.2) = 250.00, ratio route 248.18 = page. Links [[Accumulation Function]], [[Present Value]], [[Compound Interest]], [[Variable Force of Interest]], [[Simple Interest]] resolve; figure exists; align* fenced on its own lines. Examples are the vault's own -> medium.
- sources_checked: SOA, Notation and terminology used for Exam FM, p.1, sha256:f6cfa778c3c08d8118ff41f1cda86eda553cf5542b73ade914082fa55a292a0c — https://www.soa.org/globalassets/assets/Files/Edu/2019/exam-fm-notation-terminology2.pdf; SOA, Notation and terminology used for Exam FM, p.2, sha256:f6cfa778c3c08d8118ff41f1cda86eda553cf5542b73ade914082fa55a292a0c — https://www.soa.org/globalassets/assets/Files/Edu/2019/exam-fm-notation-terminology2.pdf; Finan, A Basic Course in the Theory of Interest and Derivatives Markets, p.16, sha256:41664968f8b6dcf60e4af92ed71bad63eda94dded40bc63e619fd3c2755efa93 — https://departments.central.edu/actsci/files/2011/08/Exam_FM_Study_GuideFinan.pdf; Finan, A Basic Course in the Theory of Interest and Derivatives Markets, p.31, sha256:41664968f8b6dcf60e4af92ed71bad63eda94dded40bc63e619fd3c2755efa93 — https://departments.central.edu/actsci/files/2011/08/Exam_FM_Study_GuideFinan.pdf; Finan, A Basic Course in the Theory of Interest and Derivatives Markets, p.82, sha256:41664968f8b6dcf60e4af92ed71bad63eda94dded40bc63e619fd3c2755efa93 — https://departments.central.edu/actsci/files/2011/08/Exam_FM_Study_GuideFinan.pdf; SOA Exam FM Sample Solutions (rev. Aug 2026), Q 112, solutions PDF p.32, sha256:ae4ec6082b43944a0c44cefaf02cdc24cf2e011dcd57366ea5f9cb32d3323f69 — https://www.soa.org/globalassets/assets/files/edu/2018/2018-10-exam-fm-sample-solutions.pdf; SOA Financial Mathematics Exam syllabus, December 2026, p.2, sha256:b4189b65d60ab3c9250a8bf5ed48a28a8365c92ab7d673aba25d50ee339edb39 — https://www.soa.org/globalassets/assets/files/edu/2026/fall/syllabi/2026-12-exam-fm-syllabus.pdf

## [F-002] Product of accumulation factors under a changing rate not on the page
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-11T14:23Z/be12
- date: 2026-12-11
- severity: major
- status: open
- locus: opening section
- claim: Requirement fm-321:r1 (accumulated value under a rate that changes each period is the deposit times the product of the period factors) is placed on this page, which no longer said it.
- evidence: Finan, A Basic Course in the Theory of Interest and Derivatives Markets, p.93 (11.1) and p.23: A(n) = (1+i_1)...(1+i_n)A(0).
- proposed_action: Add a sentence linking to the Accumulation Function section.
- applied: true
- fingerprint: 94adeb0d02bb

## [F-003] Requirements fm-332:r4, fm-215:r4 and fm-443:r5 belong on annuity pages
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-11T14:23Z/be12
- date: 2026-12-11
- severity: minor
- status: open
- locus: answerability record
- claim: exam-fm fm-332:r4 (a later-starting payment stream as a separate annuity) is taught only as the general sum rule; fm-215:r4 and fm-443:r5 (geometric annuity accumulated value and annuity-due conversion) are taught only in their 'AV = PV times (1+i)^n' part.
- evidence: Writer's handoff G1 and a read of the page this session: the page does not teach it; it is another page's subject.
- proposed_action: Re-home the annuity parts to Annuity Due / Geometric Annuity.
- applied: false
- fingerprint: 2191f40167a7

## [C-003] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-11T14:23Z/be12
- date: 2026-12-11
- status_set: verified
- confidence: medium
- checks_run: Every definition, formula and condition re-checked against the cited pages; every number in every example (and the intermediate figures) recomputed in Python; every answerability requirement placed on or resolved to the page read against it (gaps added from the source or recorded for re-homing); FM notation table; validate_links clean.
- sources_checked: SOA, Notation and terminology used for Exam FM, p.1, sha256:f6cfa778c3c08d8118ff41f1cda86eda553cf5542b73ade914082fa55a292a0c — https://www.soa.org/globalassets/assets/Files/Edu/2019/exam-fm-notation-terminology2.pdf; SOA, Notation and terminology used for Exam FM, p.2, sha256:f6cfa778c3c08d8118ff41f1cda86eda553cf5542b73ade914082fa55a292a0c — https://www.soa.org/globalassets/assets/Files/Edu/2019/exam-fm-notation-terminology2.pdf; Finan, A Basic Course in the Theory of Interest and Derivatives Markets, p.16, sha256:41664968f8b6dcf60e4af92ed71bad63eda94dded40bc63e619fd3c2755efa93 — https://departments.central.edu/actsci/files/2011/08/Exam_FM_Study_GuideFinan.pdf; Finan, A Basic Course in the Theory of Interest and Derivatives Markets, p.31, sha256:41664968f8b6dcf60e4af92ed71bad63eda94dded40bc63e619fd3c2755efa93 — https://departments.central.edu/actsci/files/2011/08/Exam_FM_Study_GuideFinan.pdf; Finan, A Basic Course in the Theory of Interest and Derivatives Markets, p.82, sha256:41664968f8b6dcf60e4af92ed71bad63eda94dded40bc63e619fd3c2755efa93 — https://departments.central.edu/actsci/files/2011/08/Exam_FM_Study_GuideFinan.pdf; SOA Exam FM Sample Solutions (rev. Aug 2026), Q 112, solutions PDF p.32, sha256:ae4ec6082b43944a0c44cefaf02cdc24cf2e011dcd57366ea5f9cb32d3323f69 — https://www.soa.org/globalassets/assets/files/edu/2018/2018-10-exam-fm-sample-solutions.pdf; SOA Financial Mathematics Exam syllabus, December 2026, p.2, sha256:b4189b65d60ab3c9250a8bf5ed48a28a8365c92ab7d673aba25d50ee339edb39 — https://www.soa.org/globalassets/assets/files/edu/2026/fall/syllabi/2026-12-exam-fm-syllabus.pdf; Finan, A Basic Course in the Theory of Interest and Derivatives Markets, p.93, sha256:41664968f8b6dcf60e4af92ed71bad63eda94dded40bc63e619fd3c2755efa93 — https://departments.central.edu/actsci/files/2011/08/Exam_FM_Study_GuideFinan.pdf

## [F-002/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-11T14:23Z/be12
- date: 2026-12-11
- resolves: F-002
- status: resolved
- note: Fixed on the page in this run, as the finding's proposed action says; re-read against the cited source.

## [C-004] Finan's citation moved to the author's own copy
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-26T00:21Z/c8b2
- date: 2026-12-26
- locus: sources
- note: The citations of Finan's A Basic Course in the Theory of Interest and Derivatives Markets linked to a copy on Central College's site. They now link to the file as its author posted it at faculty.atu.edu/mfinan (Internet Archive capture of 15 May 2011, https://web.archive.org/web/20110515191344/http://faculty.atu.edu/mfinan/actuarieshall/mainf.pdf). The two files are the same bytes (sha256:41664968f8b6dcf60e4af92ed71bad63eda94dded40bc63e619fd3c2755efa93, the edition of February 27, 2011), so the page numbers and earlier checks stand. Nothing else was checked.

## [F-003/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-27T06:17Z/edaf
- date: 2026-12-27
- resolves: F-003
- status: resolved
- note: The answerability record now quotes the passage on the page that teaches it: fm-332:r4 on Annuity Due, fm-215:r4 on Geometric Increasing Annuity, fm-443:r5 on Geometric Increasing Perpetuity. Checked in code: each quote is on its page today and within the question's reach. Nothing on this page was wrong.
