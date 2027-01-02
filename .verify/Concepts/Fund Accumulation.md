---
target: Concepts/Fund Accumulation.md
created: 2026-09-28
---

## [F-001] 'When deposits are level' the sum reduces to C s_n only for end-of-period deposits at t = 1..n
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-09-28T14:47Z/aa33
- date: 2026-09-28
- severity: minor
- status: open
- locus: second bullet (line 19)
- claim: 'When deposits are level, sum_t C_t(1+i)^{n-t} reduces to C s_{n|i}, the annuity accumulated value.'
- evidence: NOTE p.1: s_n is 'the accumulated value of an annuity-immediate with n payments of 1', and an annuity-immediate has 'payments made at the end of each period'; level deposits at the beginning of each period accumulate to C s-double-dot_n (NOTE p.1-2). The page's sum has no stated range for t, so 'level' alone does not give s_n (deposits at t = 0..n-1 give C(1+i)s_n). The link text points at [[Annuity Immediate]], which partly carries the condition.
- source_rank: 1
- proposed_action: Maintainer: state the timing ('level deposits C at the end of each of years 1..n').
- applied: false
- fingerprint: ab1cf0ff5aaa

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-09-28T14:47Z/aa33
- date: 2026-09-28
- status_set: verified
- confidence: medium
- checks_run: AV_n = F_0(1+i)^n + sum C_t(1+i)^{n-t} vs compound accumulation (Finan §6 p.41; NOTE p.1 s_n): match. Level-deposit reduction -> F-001 (minor, timing). Second-fund scenario ('common Exam FM scenario') vs SOA sample Q403 (p.170, Fund X interest reinvested in Fund Y; S403 p.106 uses 930.83 s_5|i) and Q280 (p.118, interest reinvested at 5%): supported. Examples recomputed: 2000(1.05)^6 = 2680.19, s_6|5% = 6.801913, 300 s_6 = 2040.57, AV = 4720.77 (page 4720.76, sum of the rounded parts — fine); Fund B 25 s_4|8% = 25(4.506112) = 112.65 = page. Note: 'fund accumulation' is not a term in SYL Topic 1 a) (p.2), though the vault's Exam FM page lists it among that outcome's terms — an exam-page matter, not this page's. Links resolve; figure exists; LaTeX ok. Examples are the vault's own -> medium.
- sources_checked: SOA, Notation and terminology used for Exam FM (rev. Dec 2025), PDF p.1, sha256:f6cfa778c3c08d8118ff41f1cda86eda553cf5542b73ade914082fa55a292a0c — https://www.soa.org/globalassets/assets/Files/Edu/2019/exam-fm-notation-terminology2.pdf; SOA, Notation and terminology used for Exam FM (rev. Dec 2025), PDF p.2, sha256:f6cfa778c3c08d8118ff41f1cda86eda553cf5542b73ade914082fa55a292a0c — https://www.soa.org/globalassets/assets/Files/Edu/2019/exam-fm-notation-terminology2.pdf; SOA Financial Mathematics Exam syllabus, December 2026, Topic 1 Time Value of Money (5-15%), learning outcomes a)-d), PDF p.2, sha256:b4189b65d60ab3c9250a8bf5ed48a28a8365c92ab7d673aba25d50ee339edb39 — https://www.soa.org/globalassets/assets/files/edu/2026/fall/syllabi/2026-12-exam-fm-syllabus.pdf; SOA Financial Mathematics Exam syllabus, December 2026, Topic 2 Annuities/cash flows with non-contingent payments, learning objective and outcome b), PDF p.3, sha256:b4189b65d60ab3c9250a8bf5ed48a28a8365c92ab7d673aba25d50ee339edb39 — https://www.soa.org/globalassets/assets/files/edu/2026/fall/syllabi/2026-12-exam-fm-syllabus.pdf; Finan, A Basic Course in the Theory of Interest and Derivatives Markets (Arkansas Tech, 2009), §6 Exponential Accumulation Functions: Compound Interest, PDF p.41, sha256:41664968f8b6dcf60e4af92ed71bad63eda94dded40bc63e619fd3c2755efa93 — https://departments.central.edu/actsci/files/2011/08/Exam_FM_Study_GuideFinan.pdf; SOA Exam FM Sample Questions (rev. Aug 2026), Q 403, questions PDF p.170, sha256:d20b5cf2b78cb4cddb3dc556e0df62c40b7d510b7941b546809cc58c4b71a069 — https://www.soa.org/globalassets/assets/files/edu/2018/2018-10-exam-fm-sample-questions.pdf; SOA Exam FM Sample Solutions (rev. Aug 2026), Q 403, solutions PDF p.106, sha256:ae4ec6082b43944a0c44cefaf02cdc24cf2e011dcd57366ea5f9cb32d3323f69 — https://www.soa.org/globalassets/assets/files/edu/2018/2018-10-exam-fm-sample-solutions.pdf; SOA Exam FM Sample Questions (rev. Aug 2026), Q 280, questions PDF p.118, sha256:d20b5cf2b78cb4cddb3dc556e0df62c40b7d510b7941b546809cc58c4b71a069 — https://www.soa.org/globalassets/assets/files/edu/2018/2018-10-exam-fm-sample-questions.pdf

## [F-001/R] Level-deposit reduction states its timing
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-09-29T19:42Z/d7d3
- date: 2026-09-29
- resolves: F-001
- status: resolved
- note: Bullet now: level deposits C at the end of each period (t = 1..n) reduce the sum to C s_n|i, the annuity-immediate accumulated value; level deposits at the start of each period (t = 0..n−1) give C s̈_n|i (annuity-due). SOA notation note p.1: s_n is the accumulated value of an annuity-immediate (payments at the end of each period), s̈_n that of an annuity-due (payments at the beginning), p.1-2. Checked in python at C = 300, i = 5%, n = 6: Σ_{t=1..6} 300(1.05)^(6−t) = 2040.57 = 300 s_6; Σ_{t=0..5} = 2142.60 = 300(1.05)s_6 = 300 s̈_6.

## [C-002] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-09-29T19:42Z/d7d3
- date: 2026-09-29
- status_set: verified
- confidence: medium
- checks_run: Re-verified after resolving F-001. AV_n = F_0(1+i)^n + Σ C_t(1+i)^(n−t) vs compound accumulation (Finan §6 p.41): match. Level-deposit bullet vs NOTE p.1-2 (s_n annuity-immediate, s̈_n annuity-due): match, checked numerically (2040.57 vs 2142.60). Second-fund scenario vs SOA Q403/S403 (Fund X interest reinvested in Fund Y; 930.83 s_5|i = 5461, i = 8.00%): supported. Examples recomputed in python: 2000(1.05)^6 = 2680.19, s_6|5% = 6.801913, 300 s_6 = 2040.57, AV = 4720.77 (page 4720.76 = sum of the two rounded parts, consistent); Fund B 25 s_4|8% = 25(4.506112) = 112.65 = page. Links [[Accumulation Function]], [[Annuity Immediate]], [[Annuity Due]], [[Accumulated Value]], [[Future Value]] resolve; figure exists. Examples are the vault's own -> medium.
- sources_checked: SOA, Notation and terminology used for Exam FM, p.1, sha256:f6cfa778c3c08d8118ff41f1cda86eda553cf5542b73ade914082fa55a292a0c — https://www.soa.org/globalassets/assets/Files/Edu/2019/exam-fm-notation-terminology2.pdf; SOA, Notation and terminology used for Exam FM, p.2, sha256:f6cfa778c3c08d8118ff41f1cda86eda553cf5542b73ade914082fa55a292a0c — https://www.soa.org/globalassets/assets/Files/Edu/2019/exam-fm-notation-terminology2.pdf; Finan, A Basic Course in the Theory of Interest and Derivatives Markets, p.41, sha256:41664968f8b6dcf60e4af92ed71bad63eda94dded40bc63e619fd3c2755efa93 — https://departments.central.edu/actsci/files/2011/08/Exam_FM_Study_GuideFinan.pdf; SOA Exam FM Sample Questions (rev. Aug 2026), Q 403, questions PDF pp.170-171, sha256:d20b5cf2b78cb4cddb3dc556e0df62c40b7d510b7941b546809cc58c4b71a069 — https://www.soa.org/globalassets/assets/files/edu/2018/2018-10-exam-fm-sample-questions.pdf; SOA Exam FM Sample Solutions (rev. Aug 2026), Q 403, solutions PDF p.106, sha256:ae4ec6082b43944a0c44cefaf02cdc24cf2e011dcd57366ea5f9cb32d3323f69 — https://www.soa.org/globalassets/assets/files/edu/2018/2018-10-exam-fm-sample-solutions.pdf

## [C-003] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-10-30T19:35Z/57a4
- date: 2026-10-30
- status_set: verified
- confidence: medium
- checks_run: Diff vs HEAD additions only (section "Interest paid out on level deposits and reinvested"); prior bytes unchanged. End-of-period deposits AV=n+i(Is)_{n-1|j} vs Finan p.293 verbatim (scaled by D); start-of-period case AV=nD+iD(Is)_{n|j} derived (deposit at t-1 earns iD at t..n, balance kD) - algebra consistent with Finan p.292-293; (Is)_m=(s̈_m-m)/j vs Finan p.235. No question numbers; LaTeX well-formed.
- sources_checked: SOA, Notation and terminology used for Exam FM, p.1, sha256:f6cfa778c3c08d8118ff41f1cda86eda553cf5542b73ade914082fa55a292a0c — https://www.soa.org/globalassets/assets/Files/Edu/2019/exam-fm-notation-terminology2.pdf; SOA, Notation and terminology used for Exam FM, p.2, sha256:f6cfa778c3c08d8118ff41f1cda86eda553cf5542b73ade914082fa55a292a0c — https://www.soa.org/globalassets/assets/Files/Edu/2019/exam-fm-notation-terminology2.pdf; Finan, A Basic Course in the Theory of Interest and Derivatives Markets, p.41, sha256:41664968f8b6dcf60e4af92ed71bad63eda94dded40bc63e619fd3c2755efa93 — https://departments.central.edu/actsci/files/2011/08/Exam_FM_Study_GuideFinan.pdf; SOA Exam FM Sample Questions (rev. Aug 2026), Q 403, questions PDF pp.170-171, sha256:d20b5cf2b78cb4cddb3dc556e0df62c40b7d510b7941b546809cc58c4b71a069 — https://www.soa.org/globalassets/assets/files/edu/2018/2018-10-exam-fm-sample-questions.pdf; SOA Exam FM Sample Solutions (rev. Aug 2026), Q 403, solutions PDF p.106, sha256:ae4ec6082b43944a0c44cefaf02cdc24cf2e011dcd57366ea5f9cb32d3323f69 — https://www.soa.org/globalassets/assets/files/edu/2018/2018-10-exam-fm-sample-solutions.pdf; Finan, A Basic Course in the Theory of Interest and Derivatives Markets (Arkansas Tech, 2009), §32 interest reinvested at a different rate, PDF p.292-293, sha256:41664968f8b6dcf60e4af92ed71bad63eda94dded40bc63e619fd3c2755efa93 — https://departments.central.edu/actsci/files/2011/08/Exam_FM_Study_GuideFinan.pdf; Finan, A Basic Course in the Theory of Interest and Derivatives Markets (Arkansas Tech, 2009), §26 (Is)_n, PDF p.235, sha256:41664968f8b6dcf60e4af92ed71bad63eda94dded40bc63e619fd3c2755efa93 — https://departments.central.edu/actsci/files/2011/08/Exam_FM_Study_GuideFinan.pdf
- note: G8 re-check after writer addition: Fund Accumulation (Exam FM answerability gaps)

## [C-004] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-11T14:20Z/7228
- date: 2026-12-11
- status_set: verified
- confidence: medium
- checks_run: Reinvestment formulas 1 + i s_n|j, n + i(s_n|j - n)/j, n + i(s_{n+1}|j - (n+1))/j vs Finan pp.292-294; examples recomputed (4,720.76; 612.65; 5,624.48; K = 2,504.56, AV 13,839.30, 6.71%); fm-171 r3, fm-178 r3, fm-209 r2 taught
- sources_checked: SOA, Notation and terminology used for Exam FM, p.1, sha256:f6cfa778c3c08d8118ff41f1cda86eda553cf5542b73ade914082fa55a292a0c — https://www.soa.org/globalassets/assets/Files/Edu/2019/exam-fm-notation-terminology2.pdf; SOA, Notation and terminology used for Exam FM, p.2, sha256:f6cfa778c3c08d8118ff41f1cda86eda553cf5542b73ade914082fa55a292a0c — https://www.soa.org/globalassets/assets/Files/Edu/2019/exam-fm-notation-terminology2.pdf; Finan, A Basic Course in the Theory of Interest and Derivatives Markets, p.41, sha256:41664968f8b6dcf60e4af92ed71bad63eda94dded40bc63e619fd3c2755efa93 — https://departments.central.edu/actsci/files/2011/08/Exam_FM_Study_GuideFinan.pdf; SOA Exam FM Sample Questions (rev. Aug 2026), Q 403, questions PDF pp.170-171, sha256:d20b5cf2b78cb4cddb3dc556e0df62c40b7d510b7941b546809cc58c4b71a069 — https://www.soa.org/globalassets/assets/files/edu/2018/2018-10-exam-fm-sample-questions.pdf; SOA Exam FM Sample Solutions (rev. Aug 2026), Q 403, solutions PDF p.106, sha256:ae4ec6082b43944a0c44cefaf02cdc24cf2e011dcd57366ea5f9cb32d3323f69 — https://www.soa.org/globalassets/assets/files/edu/2018/2018-10-exam-fm-sample-solutions.pdf; Finan, A Basic Course in the Theory of Interest and Derivatives Markets (Arkansas Tech, 2009), §32 interest reinvested at a different rate, PDF p.292-293, sha256:41664968f8b6dcf60e4af92ed71bad63eda94dded40bc63e619fd3c2755efa93 — https://departments.central.edu/actsci/files/2011/08/Exam_FM_Study_GuideFinan.pdf; Finan, A Basic Course in the Theory of Interest and Derivatives Markets (Arkansas Tech, 2009), §26 (Is)_n, PDF p.235, sha256:41664968f8b6dcf60e4af92ed71bad63eda94dded40bc63e619fd3c2755efa93 — https://departments.central.edu/actsci/files/2011/08/Exam_FM_Study_GuideFinan.pdf; Finan, A Basic Course in the Theory of Interest and Derivatives Markets, pp.292-294, sha256:41664968f8b6dcf60e4af92ed71bad63eda94dded40bc63e619fd3c2755efa93 — https://departments.central.edu/actsci/files/2011/08/Exam_FM_Study_GuideFinan.pdf

## [C-005] Finan's citation moved to the author's own copy
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-26T00:21Z/c8b2
- date: 2026-12-26
- locus: sources
- note: The citations of Finan's A Basic Course in the Theory of Interest and Derivatives Markets linked to a copy on Central College's site. They now link to the file as its author posted it at faculty.atu.edu/mfinan (Internet Archive capture of 15 May 2011, https://web.archive.org/web/20110515191344/http://faculty.atu.edu/mfinan/actuarieshall/mainf.pdf). The two files are the same bytes (sha256:41664968f8b6dcf60e4af92ed71bad63eda94dded40bc63e619fd3c2755efa93, the edition of February 27, 2011), so the page numbers and earlier checks stand. Nothing else was checked.

## [C-006] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2027-01-02T02:33Z/b791
- date: 2027-01-02
- status_set: verified
- confidence: medium
- checks_run: Diff re-pass: the two totals for level deposits now say when the deposits are made. SOA's Q171 is the end-of-year case, with s_n − n over j, and Q178 the start-of-year case, with s_(n+1) − (n + 1) over j. Recomputed by adding every interest payment, for 4,000 random cases: both agree to 10⁻¹³. The earlier Finan citations are kept from earlier passes; its archive copy could not be reopened today. Whole page read.
- sources_checked: SOA, Notation and terminology used for Exam FM, p.1, sha256:f6cfa778c3c08d8118ff41f1cda86eda553cf5542b73ade914082fa55a292a0c — https://www.soa.org/globalassets/assets/Files/Edu/2019/exam-fm-notation-terminology2.pdf; SOA, Notation and terminology used for Exam FM, p.2, sha256:f6cfa778c3c08d8118ff41f1cda86eda553cf5542b73ade914082fa55a292a0c — https://www.soa.org/globalassets/assets/Files/Edu/2019/exam-fm-notation-terminology2.pdf; Finan, A Basic Course in the Theory of Interest and Derivatives Markets, p.41, sha256:41664968f8b6dcf60e4af92ed71bad63eda94dded40bc63e619fd3c2755efa93 — https://web.archive.org/web/20110515191344/http://faculty.atu.edu/mfinan/actuarieshall/mainf.pdf; SOA Exam FM Sample Questions (rev. Aug 2026), Q 403, questions PDF pp.170-171, sha256:d20b5cf2b78cb4cddb3dc556e0df62c40b7d510b7941b546809cc58c4b71a069 — https://www.soa.org/globalassets/assets/files/edu/2018/2018-10-exam-fm-sample-questions.pdf; SOA Exam FM Sample Solutions (rev. Aug 2026), Q 403, solutions PDF p.106, sha256:ae4ec6082b43944a0c44cefaf02cdc24cf2e011dcd57366ea5f9cb32d3323f69 — https://www.soa.org/globalassets/assets/files/edu/2018/2018-10-exam-fm-sample-solutions.pdf; Finan, A Basic Course in the Theory of Interest and Derivatives Markets (Arkansas Tech, 2011), §32 interest reinvested at a different rate, PDF p.292-293, sha256:41664968f8b6dcf60e4af92ed71bad63eda94dded40bc63e619fd3c2755efa93 — https://web.archive.org/web/20110515191344/http://faculty.atu.edu/mfinan/actuarieshall/mainf.pdf; Finan, A Basic Course in the Theory of Interest and Derivatives Markets (Arkansas Tech, 2011), §26 (Is)_n, PDF p.235, sha256:41664968f8b6dcf60e4af92ed71bad63eda94dded40bc63e619fd3c2755efa93 — https://web.archive.org/web/20110515191344/http://faculty.atu.edu/mfinan/actuarieshall/mainf.pdf; Finan, A Basic Course in the Theory of Interest and Derivatives Markets, pp.292-294, sha256:41664968f8b6dcf60e4af92ed71bad63eda94dded40bc63e619fd3c2755efa93 — https://web.archive.org/web/20110515191344/http://faculty.atu.edu/mfinan/actuarieshall/mainf.pdf; SOA Exam FM Sample Solutions, Q171: deposits at the end of each year, 100(25) + 9(s_25|0.08 − 25)/0.08 (PDF p.45), read 2027-01-02, sha256:076a1d2dc907b35831c761e49bd4f2541cbaa513f63ad9e635c68c70aec195f5 — https://www.soa.org/globalassets/assets/files/edu/2018/2018-10-exam-fm-sample-solutions.pdf; SOA Exam FM Sample Solutions, Q178: deposits at the start of each year, 10X + 0.12X(s_11|0.08 − 11)/0.08 (PDF p.47), read 2027-01-02, sha256:076a1d2dc907b35831c761e49bd4f2541cbaa513f63ad9e635c68c70aec195f5 — https://www.soa.org/globalassets/assets/files/edu/2018/2018-10-exam-fm-sample-solutions.pdf
