---
target: Concepts/Annuity Due.md
created: 2026-09-28
---

## [F-001] Example PV carries rounding from the 4-digit factor
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-09-28T14:47Z/aa33
- date: 2026-09-28
- severity: minor
- status: open
- locus: example 'Present Value of a 4-Year Annuity-Due', last line
- claim: 'PV = 800 × 3.7233 ≈ $2,978.64'
- evidence: Recomputed (python): v^4 = 0.822702, a_4@5% = 3.545951, ä_4 = 1.05 a_4 = 3.723248, PV = 800 × 3.723248 = 2,978.60 (brute-force sum 800(1 + v + v^2 + v^3) = 2,978.60). 800 × 3.7233 = 2,978.64 only because ä was rounded to 4 d.p. Method matches FIN §16 p.158-160 (ä_n = (1-v^n)/d = (1+i)a_n).
- source_rank: 5
- proposed_action: Maintainer: show PV ≈ $2,978.60 (carry ä_4 = 3.723248).
- applied: false
- fingerprint: e5e6eee3ae03

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-09-28T14:47Z/aa33
- date: 2026-09-28
- status_set: verified
- confidence: medium
- checks_run: Definition (payments at the beginning of each period) and symbol ä_n vs NOTE p.1 (image); ä_n = (1+i)a_n and s̈_n = (1+i)s_n vs FIN Thm 16.2 p.160; ä_n = (1-v^n)/d and s̈_n = ((1+i)^n-1)/d vs FIN p.158; 'accumulated value one period after the final payment' vs FIN p.157 (Fig 16.1/16.3 text); d = i/(1+i) vs NOTE p.1. Example recomputed in python (F-001, 4 cents). Links, figure, LaTeX (\$$800$ shape handled by vaultMath) resolve. Medium: example is the vault's own; formulas rest on rank 3 plus NOTE notation.
- sources_checked: SOA, Notation and terminology used for Exam FM (rev. Dec 2025), PDF p.1, sha256:f6cfa778c3c08d8118ff41f1cda86eda553cf5542b73ade914082fa55a292a0c — https://www.soa.org/globalassets/assets/Files/Edu/2019/exam-fm-notation-terminology2.pdf; Finan, A Basic Course in the Theory of Interest and Derivatives Markets (Arkansas Tech, 2009), §16 Annuity in Advance: Annuity Due, PDF p.157-160, sha256:41664968f8b6dcf60e4af92ed71bad63eda94dded40bc63e619fd3c2755efa93 — https://departments.central.edu/actsci/files/2011/08/Exam_FM_Study_GuideFinan.pdf; SOA Financial Mathematics Exam syllabus, December 2026, Topic 2 Annuities/cash flows with non-contingent payments (20-30%), learning outcomes a)-b), PDF p.3, sha256:b4189b65d60ab3c9250a8bf5ed48a28a8365c92ab7d673aba25d50ee339edb39 — https://www.soa.org/globalassets/assets/files/edu/2026/fall/syllabi/2026-12-exam-fm-syllabus.pdf

## [F-001/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-09-29T19:42Z/d7d3
- date: 2026-09-29
- resolves: F-001
- status: resolved
- note: Example rewritten as one align* carrying six decimals: v^4=0.822702, a_4@5%=3.545951, ä_4=1.05·a_4=3.723248, PV=800×3.723248=2,978.60 (was 2,978.64 from the 4-d.p. factor). Python: 800(1+v+v^2+v^3)=2,978.598, agreeing.

## [C-002] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-09-29T19:42Z/d7d3
- date: 2026-09-29
- status_set: verified
- confidence: medium
- checks_run: Re-checked on the new bytes: definition and ä/s̈ symbols vs notation note p.1; ä_n=(1+i)a_n=(1-v^n)/d and s̈_n=(1+i)s_n=((1+i)^n-1)/d vs Finan p.158-160; d=i/(1+i) vs notation note p.1. Example recomputed in python: v^4=0.822702, a_4=3.545951, ä_4=3.723248, PV=2,978.60 (brute-force sum 2,978.598). 11 math nodes typeset in KaTeX; links and figure resolve.
- sources_checked: SOA, Notation and terminology used for Exam FM, p.1, sha256:f6cfa778c3c08d8118ff41f1cda86eda553cf5542b73ade914082fa55a292a0c — https://www.soa.org/globalassets/assets/Files/Edu/2019/exam-fm-notation-terminology2.pdf; Finan, A Basic Course in the Theory of Interest and Derivatives Markets, p.157-160, sha256:41664968f8b6dcf60e4af92ed71bad63eda94dded40bc63e619fd3c2755efa93 — https://departments.central.edu/actsci/files/2011/08/Exam_FM_Study_GuideFinan.pdf

## [C-003] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-10-30T19:35Z/57a4
- date: 2026-10-30
- status_set: verified
- confidence: medium
- checks_run: Diff vs HEAD additions only (section "Annuity-due as a payment now plus an annuity-immediate"); prior bytes unchanged. ä_n=1+a_{n-1} vs Finan Thm 16.3(a) p.161; s̈_n=s_{n+1}-1 vs Thm 16.3(b) s_n=s̈_{n-1}+1 (index shifted). No question numbers; LaTeX well-formed.
- sources_checked: SOA, Notation and terminology used for Exam FM, p.1, sha256:f6cfa778c3c08d8118ff41f1cda86eda553cf5542b73ade914082fa55a292a0c — https://www.soa.org/globalassets/assets/Files/Edu/2019/exam-fm-notation-terminology2.pdf; Finan, A Basic Course in the Theory of Interest and Derivatives Markets, p.157-160, sha256:41664968f8b6dcf60e4af92ed71bad63eda94dded40bc63e619fd3c2755efa93 — https://departments.central.edu/actsci/files/2011/08/Exam_FM_Study_GuideFinan.pdf; Finan, A Basic Course in the Theory of Interest and Derivatives Markets (Arkansas Tech, 2009), §16 Theorem 16.3, PDF p.161, sha256:41664968f8b6dcf60e4af92ed71bad63eda94dded40bc63e619fd3c2755efa93 — https://departments.central.edu/actsci/files/2011/08/Exam_FM_Study_GuideFinan.pdf
- note: G8 re-check after writer addition: Annuity Due (Exam FM answerability gaps)

## [F-002] Requirement statements misstate the annuity-due valuation date
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-11T14:23Z/b5ca
- date: 2026-12-11
- severity: minor
- status: open
- locus: answerability record fm-182:r2, fm-334:r4
- claim: Both statements say ä_n is valued one period before the first payment; ä_n = 1 + v + ... + v^(n-1) is the value at the first payment, as the page says
- evidence: Finan, A Basic Course in the Theory of Interest and Derivatives Markets, p.157; SOA Exam FM notation sheet p.1
- proposed_action: Reword the two requirement statements when re-quoted; page unchanged
- applied: false
- fingerprint: 09e245ac42a3

## [F-003] Geometric annuity-due formula not taught here
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-11T14:23Z/b5ca
- date: 2026-12-11
- severity: minor
- status: open
- locus: The idea
- claim: fm-420:r2 needs P(1+i)[1-((1+k)/(1+i))^n]/(i-k); the page gives only the (1+i) rule, not the geometric annuity-immediate formula
- evidence: page text
- proposed_action: Re-home fm-420:r2 to Geometric Increasing Annuity
- applied: false
- fingerprint: e97fdd69f7cb

## [F-004] Annuity-due duration not taught here
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-11T14:23Z/b5ca
- date: 2026-12-11
- severity: minor
- status: open
- locus: opening
- claim: fm-100:r2 needs the Macaulay duration sum over t = 0..n-1; the page teaches only the payment times
- evidence: page text
- proposed_action: Re-home fm-100:r2 to Macaulay Duration
- applied: false
- fingerprint: 0f2a3e40b015

## [F-005] FAM premium requirements only partly taught
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-11T14:23Z/b5ca
- date: 2026-12-11
- severity: minor
- status: open
- locus: Life annuities
- claim: faml-6-17:r4 (EPV of two premiums P(1 + v p_x)) and faml-7-41:r3 (commission-adjusted premiums) are placed here; survival-weighted EPVs are not taught on this page
- evidence: page text
- proposed_action: Re-home to the FAM premium/life annuity pages
- applied: false
- fingerprint: 14fb399de4bf

## [F-006] Deposit balance per year not stated
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-11T14:23Z/b5ca
- date: 2026-12-11
- severity: minor
- status: open
- locus: Accumulated value
- claim: fm-363:r1 says the balance during year k of deposits at times 0..n-1 is k deposits (before interest); the page does not state it
- evidence: page text
- proposed_action: Re-home or reword fm-363:r1
- applied: false
- fingerprint: 1eee582446d7

## [C-004] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-11T14:23Z/b5ca
- date: 2026-12-11
- status_set: verified
- confidence: medium
- checks_run: Every formula re-derived against Finan and the SOA notation sheet; every example number recomputed in Python; answerability requirements placed or resolved here checked as taught (re-homing findings left open for the coordinator); links validated.
- sources_checked: SOA, Notation and terminology used for Exam FM, p.1, sha256:f6cfa778c3c08d8118ff41f1cda86eda553cf5542b73ade914082fa55a292a0c — https://www.soa.org/globalassets/assets/Files/Edu/2019/exam-fm-notation-terminology2.pdf; Finan, A Basic Course in the Theory of Interest and Derivatives Markets, p.157-160, sha256:41664968f8b6dcf60e4af92ed71bad63eda94dded40bc63e619fd3c2755efa93 — https://departments.central.edu/actsci/files/2011/08/Exam_FM_Study_GuideFinan.pdf; Finan, A Basic Course in the Theory of Interest and Derivatives Markets (Arkansas Tech, 2009), §16 Theorem 16.3, PDF p.161, sha256:41664968f8b6dcf60e4af92ed71bad63eda94dded40bc63e619fd3c2755efa93 — https://departments.central.edu/actsci/files/2011/08/Exam_FM_Study_GuideFinan.pdf; Finan, A Basic Course in the Theory of Interest and Derivatives Markets, p.144-147, 157-161, 168, 176-178, 184, 192, 210-213, 218-220, 228-232, 237-239, 268, sha256:41664968f8b6dcf60e4af92ed71bad63eda94dded40bc63e619fd3c2755efa93 — https://departments.central.edu/actsci/files/2011/08/Exam_FM_Study_GuideFinan.pdf; SOA, Notation and terminology used for Exam FM, p.1-2, sha256:f6cfa778c3c08d8118ff41f1cda86eda553cf5542b73ade914082fa55a292a0c — https://www.soa.org/globalassets/assets/Files/Edu/2019/exam-fm-notation-terminology2.pdf

## [C-005] Finan's citation moved to the author's own copy
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-26T00:21Z/c8b2
- date: 2026-12-26
- locus: sources
- note: The citations of Finan's A Basic Course in the Theory of Interest and Derivatives Markets linked to a copy on Central College's site. They now link to the file as its author posted it at faculty.atu.edu/mfinan (Internet Archive capture of 15 May 2011, https://web.archive.org/web/20110515191344/http://faculty.atu.edu/mfinan/actuarieshall/mainf.pdf). The two files are the same bytes (sha256:41664968f8b6dcf60e4af92ed71bad63eda94dded40bc63e619fd3c2755efa93, the edition of February 27, 2011), so the page numbers and earlier checks stand. Nothing else was checked.

## [F-005/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-27T06:17Z/edaf
- date: 2026-12-27
- resolves: F-005
- status: superseded
- note: A gap in Exam FAM's record, not in this page: faml-6-17:r4 needs survival-weighted values, which this page rightly doesn't teach. It is outside FM and stays open in Exam FAM's own answerability check (`answerability_lib.py status --exam FAM`).

## [F-002/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-27T06:17Z/edaf
- date: 2026-12-27
- resolves: F-002
- status: wontfix
- note: The page is right: it values the annuity-due at the time of its first payment (SOA notation sheet p.1). The loose wording is in the record's own statements for fm-182:r2 and fm-334:r4, which no reader of the page sees, and the passages quoted for both are correct.

## [F-003/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-27T06:17Z/edaf
- date: 2026-12-27
- resolves: F-003
- status: resolved
- note: The answerability record now quotes the passage on the page that teaches it: fm-420:r2 on Geometric Increasing Annuity. Checked in code: each quote is on its page today and within the question's reach. Nothing on this page was wrong.

## [F-004/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-27T06:17Z/edaf
- date: 2026-12-27
- resolves: F-004
- status: resolved
- note: The answerability record now quotes the passage on the page that teaches it: fm-100:r2 on Macaulay Duration, with the payment times 0 to n-1 on this page. Checked in code: each quote is on its page today and within the question's reach. Nothing on this page was wrong.

## [F-006/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-27T06:17Z/edaf
- date: 2026-12-27
- resolves: F-006
- status: wontfix
- note: fm-363:r1's definition of an annuity-due and its payment times are quoted from this page. That k deposits have been made by year k follows from those times, so no sentence is missing.
