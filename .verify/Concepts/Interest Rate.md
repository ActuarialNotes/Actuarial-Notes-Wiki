---
target: Concepts/Interest Rate.md
created: 2026-09-28
---

## [F-001] Defines the effective annual rate as 'the rate compounded once per year'
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-09-28T14:47Z/aa33
- date: 2026-09-28
- severity: minor
- status: open
- locus: bullet 'The effective annual interest rate refers to the rate compounded once per year.' (line 22)
- claim: 'The effective annual interest rate refers to the rate compounded once per year.'
- evidence: SOA sample Q410 (questions p.173): an account that 'receives interest quarterly' and whose balance 'increases by 4.5% each year' — SOA's answer (solution p.108) is (A) annual effective interest rate: 'The percentage by which the balance accumulates each year is the effective interest rate.' So an effective annual rate is the actual one-year growth whatever the compounding frequency; Finan §3 p.22 defines it the same way ('the amount of interest earned in one period divided by the principal at the beginning of the period'). The page's wording invites a student to reject 'effective' on Q410 because interest there is credited quarterly. NOTE p.1 denotes the effective rate i and the nominal rate i^(m).
- source_rank: 1
- proposed_action: Maintainer: define the effective annual rate as the interest earned over a year per unit invested at the start of the year, however often interest is credited.
- applied: false
- fingerprint: bd8c4c444c50

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-09-28T14:47Z/aa33
- date: 2026-09-28
- status_set: verified
- confidence: medium
- checks_run: Definition ('interest earned per unit of principal per unit of time') vs Finan §1 p.10 and §3 p.22: match. FV = PV(1+i)^n, PV = FV/(1+i)^n vs Finan §7 p.50: match. Effective annual rate wording vs SOA Q410/S410 -> F-001 (minor). Related measures i^(m), d, δ vs NOTE p.1: consistent. Example recomputed: 6802.44/5000 = 1.360488, i = 1.360488^0.2 - 1 = 0.063504 -> 6.35% = page. Also linked from Exam 9 (CAS) LO B.3 ('selection of interest rates') — the generic definition fits that usage; no conflict. Links resolve; figure exists; LaTeX ok. Example is the vault's own -> medium.
- sources_checked: SOA, Notation and terminology used for Exam FM (rev. Dec 2025), PDF p.1, sha256:f6cfa778c3c08d8118ff41f1cda86eda553cf5542b73ade914082fa55a292a0c — https://www.soa.org/globalassets/assets/Files/Edu/2019/exam-fm-notation-terminology2.pdf; SOA Financial Mathematics Exam syllabus, December 2026, Topic 1 Time Value of Money (5-15%), learning outcomes a)-d), PDF p.2, sha256:b4189b65d60ab3c9250a8bf5ed48a28a8365c92ab7d673aba25d50ee339edb39 — https://www.soa.org/globalassets/assets/files/edu/2026/fall/syllabi/2026-12-exam-fm-syllabus.pdf; Finan, A Basic Course in the Theory of Interest and Derivatives Markets (Arkansas Tech, 2009), §1 The Meaning of Interest, PDF p.10, sha256:41664968f8b6dcf60e4af92ed71bad63eda94dded40bc63e619fd3c2755efa93 — https://departments.central.edu/actsci/files/2011/08/Exam_FM_Study_GuideFinan.pdf; Finan, A Basic Course in the Theory of Interest and Derivatives Markets (Arkansas Tech, 2009), §3 Effective Interest Rate (EIR), PDF p.22, sha256:41664968f8b6dcf60e4af92ed71bad63eda94dded40bc63e619fd3c2755efa93 — https://departments.central.edu/actsci/files/2011/08/Exam_FM_Study_GuideFinan.pdf; SOA Exam FM Sample Questions (rev. Aug 2026), Q 410, questions PDF p.173, sha256:d20b5cf2b78cb4cddb3dc556e0df62c40b7d510b7941b546809cc58c4b71a069 — https://www.soa.org/globalassets/assets/files/edu/2018/2018-10-exam-fm-sample-questions.pdf; SOA Exam FM Sample Solutions (rev. Aug 2026), Q 410, solutions PDF p.108, sha256:ae4ec6082b43944a0c44cefaf02cdc24cf2e011dcd57366ea5f9cb32d3323f69 — https://www.soa.org/globalassets/assets/files/edu/2018/2018-10-exam-fm-sample-solutions.pdf

## [F-001/R] Effective annual rate defined by the year's growth, not by crediting frequency
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-09-29T19:42Z/d7d3
- date: 2026-09-29
- resolves: F-001
- status: resolved
- note: Bullet now: the effective annual interest rate is the interest earned over a year per unit invested at the start of the year, however often interest is credited during the year — with SOA Q410's case as the illustration (credited quarterly, balance grows 4.5% a year -> 4.5% is the annual effective rate; SOA S410 p.108: 'The percentage by which the balance accumulates each year is the effective interest rate'). Definition per Finan §3 p.22 ('the amount of money that one unit invested at the beginning of a period will earn during the period'; 'the amount of interest earned in one period divided by the principal at the beginning of the period'). Notation i and i^(m) per SOA notation note p.1.

## [C-002] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-09-29T19:42Z/d7d3
- date: 2026-09-29
- status_set: verified
- confidence: medium
- checks_run: Re-verified after resolving F-001. Definition (interest per unit of principal per unit of time) vs Finan §3 p.22: match. FV = PV(1+i)^n and PV = FV/(1+i)^n under compound interest vs Finan §7 p.50: match. Effective annual rate bullet vs Finan §3 p.22 and SOA Q410/S410 (4.5% growth with quarterly crediting is the annual effective rate, answer A): match. Notation i, i^(m), d, δ vs NOTE p.1: match. Example recomputed in python: 6802.44/5000 = 1.360488, 1.360488^0.2 − 1 = 0.063504 -> 6.35% = page. Links [[Compound Interest]], [[Present Value]], [[Future Value]], [[Nominal Interest Rate]], [[Discount Rate]], [[Force of Interest]] resolve; figure exists. Example is the vault's own -> medium.
- sources_checked: SOA, Notation and terminology used for Exam FM, p.1, sha256:f6cfa778c3c08d8118ff41f1cda86eda553cf5542b73ade914082fa55a292a0c — https://www.soa.org/globalassets/assets/Files/Edu/2019/exam-fm-notation-terminology2.pdf; Finan, A Basic Course in the Theory of Interest and Derivatives Markets, p.22, sha256:41664968f8b6dcf60e4af92ed71bad63eda94dded40bc63e619fd3c2755efa93 — https://departments.central.edu/actsci/files/2011/08/Exam_FM_Study_GuideFinan.pdf; Finan, A Basic Course in the Theory of Interest and Derivatives Markets, p.50, sha256:41664968f8b6dcf60e4af92ed71bad63eda94dded40bc63e619fd3c2755efa93 — https://departments.central.edu/actsci/files/2011/08/Exam_FM_Study_GuideFinan.pdf; SOA Exam FM Sample Questions (rev. Aug 2026), Q 410, questions PDF pp.173-174, sha256:d20b5cf2b78cb4cddb3dc556e0df62c40b7d510b7941b546809cc58c4b71a069 — https://www.soa.org/globalassets/assets/files/edu/2018/2018-10-exam-fm-sample-questions.pdf; SOA Exam FM Sample Solutions (rev. Aug 2026), Q 410, solutions PDF p.108, sha256:ae4ec6082b43944a0c44cefaf02cdc24cf2e011dcd57366ea5f9cb32d3323f69 — https://www.soa.org/globalassets/assets/files/edu/2018/2018-10-exam-fm-sample-solutions.pdf

## [F-002] Interest earned in a year with several credits not taught
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-11T14:23Z/be12
- date: 2026-12-11
- severity: major
- status: open
- locus: opening section
- claim: Requirement fm-166:r4 (interest in a year with m credits is the start-of-year balance times (1+j)^m - 1) resolves to this page but was not on it.
- evidence: Finan, A Basic Course in the Theory of Interest and Derivatives Markets, p.22 (effective rate = interest in the period / amount at its start) and p.67 ((1+i^(m)/m)^m = 1+i).
- proposed_action: Add one sentence.
- applied: true
- fingerprint: a52a5c14b3e2

## [F-003] Requirement fm-094:r5 belongs on Annuity Immediate
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-11T14:23Z/be12
- date: 2026-12-11
- severity: minor
- status: open
- locus: answerability record
- claim: exam-fm fm-094:r5 (PV of a level annuity-immediate is the payment times a_n) is placed on this page, which does not teach it.
- evidence: Writer's handoff G1 and a read of the page this session: the page does not teach it; it is another page's subject.
- proposed_action: Re-home to Annuity Immediate.
- applied: false
- fingerprint: f93311f3630a

## [C-003] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-11T14:23Z/be12
- date: 2026-12-11
- status_set: verified
- confidence: medium
- checks_run: Every definition, formula and condition re-checked against the cited pages; every number in every example (and the intermediate figures) recomputed in Python; every answerability requirement placed on or resolved to the page read against it (gaps added from the source or recorded for re-homing); FM notation table; validate_links clean.
- sources_checked: SOA, Notation and terminology used for Exam FM, p.1, sha256:f6cfa778c3c08d8118ff41f1cda86eda553cf5542b73ade914082fa55a292a0c — https://www.soa.org/globalassets/assets/Files/Edu/2019/exam-fm-notation-terminology2.pdf; Finan, A Basic Course in the Theory of Interest and Derivatives Markets, p.22, sha256:41664968f8b6dcf60e4af92ed71bad63eda94dded40bc63e619fd3c2755efa93 — https://departments.central.edu/actsci/files/2011/08/Exam_FM_Study_GuideFinan.pdf; Finan, A Basic Course in the Theory of Interest and Derivatives Markets, p.50, sha256:41664968f8b6dcf60e4af92ed71bad63eda94dded40bc63e619fd3c2755efa93 — https://departments.central.edu/actsci/files/2011/08/Exam_FM_Study_GuideFinan.pdf; SOA Exam FM Sample Questions (rev. Aug 2026), Q 410, questions PDF pp.173-174, sha256:d20b5cf2b78cb4cddb3dc556e0df62c40b7d510b7941b546809cc58c4b71a069 — https://www.soa.org/globalassets/assets/files/edu/2018/2018-10-exam-fm-sample-questions.pdf; SOA Exam FM Sample Solutions (rev. Aug 2026), Q 410, solutions PDF p.108, sha256:ae4ec6082b43944a0c44cefaf02cdc24cf2e011dcd57366ea5f9cb32d3323f69 — https://www.soa.org/globalassets/assets/files/edu/2018/2018-10-exam-fm-sample-solutions.pdf; Finan, A Basic Course in the Theory of Interest and Derivatives Markets, p.66, sha256:41664968f8b6dcf60e4af92ed71bad63eda94dded40bc63e619fd3c2755efa93 — https://departments.central.edu/actsci/files/2011/08/Exam_FM_Study_GuideFinan.pdf; Finan, A Basic Course in the Theory of Interest and Derivatives Markets, p.454, sha256:41664968f8b6dcf60e4af92ed71bad63eda94dded40bc63e619fd3c2755efa93 — https://departments.central.edu/actsci/files/2011/08/Exam_FM_Study_GuideFinan.pdf; CIA, Education Syllabus – ACIA Capstone Exam and Modules (2026), A2.8 Determinants of interest rates, p.12, sha256:e3e6880bcaff3cb33be3ce086fe055ced060d6f0770750d2132b5eb3bec95559 — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=608114&fid=627235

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
- note: The answerability record now quotes the passage on the page that teaches it: fm-094:r5 on Annuity Immediate and Loans. Checked in code: each quote is on its page today and within the question's reach. Nothing on this page was wrong.
