---
target: Concepts/Loans.md
created: 2026-09-28
---

## [F-001] Prospective/retrospective called loan repayment methods
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-09-28T14:47Z/aa33
- date: 2026-09-28
- severity: minor
- status: open
- locus: paragraph after the bullet list
- claim: 'Loan repayment methods on Exam FM are primarily the prospective method (PV of future payments) and retrospective method (accumulated value of past payments) for computing the Outstanding Balance.'
- evidence: FIN p.333 names the loan repayment methods as the amortization method and the sinking fund method; FIN §37 p.334 calls prospective and retrospective 'two approaches used in finding the amount of the outstanding balance'. The sentence conflates the two. (The descriptions of the two approaches are themselves right, and the 2026 syllabus lists no sinking-fund outcome, SYL p.3.)
- source_rank: 3
- proposed_action: Maintainer: call them the two methods of computing the outstanding balance, not repayment methods.
- applied: false
- fingerprint: fd62166b450d

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-09-28T14:47Z/aa33
- date: 2026-09-28
- status_set: verified
- confidence: medium
- checks_run: Loan definition vs FIN p.333; term list vs SYL p.3; principal vs FIN §1 p.10; OB 'remaining principal' vs FIN §37 p.334 ('outstanding loan balance or unpaid principal'); example recomputed: a_360@0.5% = 166.792, P = 1199.10. Notation: 'i/12' for the nominal rate is the vault's shorthand for i^(12)/12 (NOTE usage) — noted, not an error. Links, figure resolve.
- sources_checked: SOA Financial Mathematics Exam syllabus, December 2026, Topic 3 Loans (15-25%), learning outcomes a)-b), PDF p.3, sha256:b4189b65d60ab3c9250a8bf5ed48a28a8365c92ab7d673aba25d50ee339edb39 — https://www.soa.org/globalassets/assets/files/edu/2026/fall/syllabi/2026-12-exam-fm-syllabus.pdf; Finan, A Basic Course in the Theory of Interest and Derivatives Markets (Arkansas Tech, 2009), §1 The Meaning of Interest, PDF p.10, sha256:41664968f8b6dcf60e4af92ed71bad63eda94dded40bc63e619fd3c2755efa93 — https://departments.central.edu/actsci/files/2011/08/Exam_FM_Study_GuideFinan.pdf; Finan, A Basic Course in the Theory of Interest and Derivatives Markets (Arkansas Tech, 2009), Part 'Loan Repayment Methods' introduction, PDF p.333, sha256:41664968f8b6dcf60e4af92ed71bad63eda94dded40bc63e619fd3c2755efa93 — https://departments.central.edu/actsci/files/2011/08/Exam_FM_Study_GuideFinan.pdf; Finan, A Basic Course in the Theory of Interest and Derivatives Markets (Arkansas Tech, 2009), §37 Finding the Loan Balance Using Prospective and Retrospective Methods, PDF p.334-335, sha256:41664968f8b6dcf60e4af92ed71bad63eda94dded40bc63e619fd3c2755efa93 — https://departments.central.edu/actsci/files/2011/08/Exam_FM_Study_GuideFinan.pdf

## [F-002] Example has no question; nominal rate written i/12
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-09-29T19:42Z/d7d3
- date: 2026-09-29
- severity: nit
- status: open
- locus: example 'Monthly Mortgage Payment'
- claim: Prompt ends without asking for anything; answer writes the monthly rate as 'i/12 = 0.5%'.
- evidence: SOA, Notation and terminology used for Exam FM, p.1: the nominal rate payable m times per period is i^(m); i denotes the effective rate. i/12 with i = 6% effective would be a different monthly rate (1.06^(1/12) - 1 = 0.4868%). The prompt describes the loan but asks for nothing.
- source_rank: 1
- proposed_action: Add 'Find the monthly payment.'; write i^(12)/12 = 0.06/12 = 0.5%.
- applied: true
- fingerprint: 299db63f91eb

## [F-001/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-09-29T19:42Z/d7d3
- date: 2026-09-29
- resolves: F-001
- status: resolved
- note: Paragraph rewritten per Finan p.334: prospective and retrospective are now 'two equivalent methods' of computing the outstanding balance, not loan repayment methods; the retrospective description, which read only 'accumulated value of past payments', now states Finan's definition (the loan accumulated to that date less the accumulated value of the payments already made). The term list gained Final Payment (drop/balloon) so it matches the syllabus's Topic 3 terms (SYL p.3: principal, interest, term of loan, outstanding balance, final payment (drop payment, balloon payment), amortization).

## [F-002/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-09-29T19:42Z/d7d3
- date: 2026-09-29
- resolves: F-002
- status: resolved
- note: Prompt now asks 'Find the monthly payment.'; the rate reads i^(12)/12 = 0.06/12 = 0.5% (NOTE p.1 notation). Payment recomputed in python: a_360@0.5% = 166.7916, 200000/166.7916 = 1,199.10.

## [C-002] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-09-29T19:42Z/d7d3
- date: 2026-09-29
- status_set: verified
- confidence: medium
- checks_run: Loan definition vs Finan p.333; term list vs SYL p.3 Topic 3 outcome a (now includes final payment with drop/balloon, per Finan p.184-185); outstanding balance = unpaid principal vs Finan p.334; prospective/retrospective as the two equivalent balance methods, with Finan's definitions, vs Finan p.334-335; nominal-rate notation i^(12) vs NOTE p.1. Example recomputed in python: a_360@0.5% = 166.7916, P = 1,199.10. Links (incl. Final Payment, Drop Payment, Balloon Payment) and figure resolve; validate_links clean. Medium: the worked example is the vault's own.
- sources_checked: SOA Financial Mathematics Exam syllabus, December 2026, p.3, sha256:b4189b65d60ab3c9250a8bf5ed48a28a8365c92ab7d673aba25d50ee339edb39 — https://www.soa.org/globalassets/assets/files/edu/2026/fall/syllabi/2026-12-exam-fm-syllabus.pdf; SOA, Notation and terminology used for Exam FM, p.1, sha256:f6cfa778c3c08d8118ff41f1cda86eda553cf5542b73ade914082fa55a292a0c — https://www.soa.org/globalassets/assets/Files/Edu/2019/exam-fm-notation-terminology2.pdf; Finan, A Basic Course in the Theory of Interest and Derivatives Markets, p.333, sha256:41664968f8b6dcf60e4af92ed71bad63eda94dded40bc63e619fd3c2755efa93 — https://departments.central.edu/actsci/files/2011/08/Exam_FM_Study_GuideFinan.pdf; Finan, A Basic Course in the Theory of Interest and Derivatives Markets, p.334-335, sha256:41664968f8b6dcf60e4af92ed71bad63eda94dded40bc63e619fd3c2755efa93 — https://departments.central.edu/actsci/files/2011/08/Exam_FM_Study_GuideFinan.pdf; Finan, A Basic Course in the Theory of Interest and Derivatives Markets, p.184-185, sha256:41664968f8b6dcf60e4af92ed71bad63eda94dded40bc63e619fd3c2755efa93 — https://departments.central.edu/actsci/files/2011/08/Exam_FM_Study_GuideFinan.pdf

## [C-003] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-11T14:19Z/919a
- date: 2026-12-11
- status_set: verified
- confidence: medium
- checks_run: Recomputed the mortgage example (a=166.791614, K=1,199.10); checked L=sum K_t v^t, i^(m)/m, prospective/retrospective definitions and the two repayment methods against Finan; requirements in the answerability record all taught
- sources_checked: SOA Financial Mathematics Exam syllabus, December 2026, p.3, sha256:b4189b65d60ab3c9250a8bf5ed48a28a8365c92ab7d673aba25d50ee339edb39 — https://www.soa.org/globalassets/assets/files/edu/2026/fall/syllabi/2026-12-exam-fm-syllabus.pdf; SOA, Notation and terminology used for Exam FM, p.1, sha256:f6cfa778c3c08d8118ff41f1cda86eda553cf5542b73ade914082fa55a292a0c — https://www.soa.org/globalassets/assets/Files/Edu/2019/exam-fm-notation-terminology2.pdf; Finan, A Basic Course in the Theory of Interest and Derivatives Markets, p.333, sha256:41664968f8b6dcf60e4af92ed71bad63eda94dded40bc63e619fd3c2755efa93 — https://departments.central.edu/actsci/files/2011/08/Exam_FM_Study_GuideFinan.pdf; Finan, A Basic Course in the Theory of Interest and Derivatives Markets, p.334-335, sha256:41664968f8b6dcf60e4af92ed71bad63eda94dded40bc63e619fd3c2755efa93 — https://departments.central.edu/actsci/files/2011/08/Exam_FM_Study_GuideFinan.pdf; Finan, A Basic Course in the Theory of Interest and Derivatives Markets, p.184-185, sha256:41664968f8b6dcf60e4af92ed71bad63eda94dded40bc63e619fd3c2755efa93 — https://departments.central.edu/actsci/files/2011/08/Exam_FM_Study_GuideFinan.pdf; Finan, A Basic Course in the Theory of Interest and Derivatives Markets, p.371-372, sha256:41664968f8b6dcf60e4af92ed71bad63eda94dded40bc63e619fd3c2755efa93 — https://departments.central.edu/actsci/files/2011/08/Exam_FM_Study_GuideFinan.pdf

## [C-004] Finan's citation moved to the author's own copy
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-26T00:21Z/c8b2
- date: 2026-12-26
- locus: sources
- note: The citations of Finan's A Basic Course in the Theory of Interest and Derivatives Markets linked to a copy on Central College's site. They now link to the file as its author posted it at faculty.atu.edu/mfinan (Internet Archive capture of 15 May 2011, https://web.archive.org/web/20110515191344/http://faculty.atu.edu/mfinan/actuarieshall/mainf.pdf). The two files are the same bytes (sha256:41664968f8b6dcf60e4af92ed71bad63eda94dded40bc63e619fd3c2755efa93, the edition of February 27, 2011), so the page numbers and earlier checks stand. Nothing else was checked.
