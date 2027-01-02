---
target: Concepts/Continuous Annuity.md
created: 2026-09-28
---

## [F-001] Second example's AV off by 1 cent
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-09-28T14:47Z/aa33
- date: 2026-09-28
- severity: minor
- status: open
- locus: example 'Accumulated Value of a Continuous Annuity', last two lines
- claim: '0.47746/0.048790 ≈ 9.7859' and 'AV = 500 × 9.7859 ≈ $4,892.94'
- evidence: Recomputed (python): δ = ln 1.05 = 0.0487902, 1.05^8 = 1.477455, s̄_8 = 0.477455/0.0487902 = 9.785895, AV = 4,892.95 (numerical integral of 500e^{δ(8-t)} over [0,8] = 4,892.95). 500 × 9.7859 = 4,892.95, not 4,892.94. FIN Example 25.4 p.230 uses the same s̄_n = ((1+i)^n - 1)/δ.
- source_rank: 5
- proposed_action: Maintainer: show AV ≈ $4,892.95.
- applied: false
- fingerprint: e50bf782df1c

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-09-28T14:47Z/aa33
- date: 2026-09-28
- status_set: verified
- confidence: medium
- checks_run: ā_n = ∫v^t dt = (1-v^n)/δ = (1-e^{-δn})/δ vs FIN §25 p.228 and SOA-S Q115 p.33 (image); s̄_n = ((1+i)^n-1)/δ = (e^{δn}-1)/δ and s̄_n = (1+i)^n ā_n vs FIN p.229 and SOA-S Q115; ā_n = (i/δ)a_n > a_n vs FIN p.228; v = e^{-δ}, δ = ln(1+i) vs FIN p.228; δ symbol vs NOTE p.1. Example 1 recomputed: e^{-0.6} = 0.548812, ā_10 = 7.519806, PV = 7,519.81 (matches). Example 2 (F-001, 1 cent). Links, figure resolve; one-line $$\begin{align*}…$$ blocks are the shape vaultMath promotes to display. Medium: examples are the vault's own.
- sources_checked: SOA Exam FM Sample Solutions (rev. Aug 2026), Q 115, solutions PDF p.33, sha256:ae4ec6082b43944a0c44cefaf02cdc24cf2e011dcd57366ea5f9cb32d3323f69 — https://www.soa.org/globalassets/assets/files/edu/2018/2018-10-exam-fm-sample-solutions.pdf; Finan, A Basic Course in the Theory of Interest and Derivatives Markets (Arkansas Tech, 2009), §25 Continuous Annuities, PDF p.228-230, sha256:41664968f8b6dcf60e4af92ed71bad63eda94dded40bc63e619fd3c2755efa93 — https://departments.central.edu/actsci/files/2011/08/Exam_FM_Study_GuideFinan.pdf; SOA, Notation and terminology used for Exam FM (rev. Dec 2025), PDF p.1, sha256:f6cfa778c3c08d8118ff41f1cda86eda553cf5542b73ade914082fa55a292a0c — https://www.soa.org/globalassets/assets/Files/Edu/2019/exam-fm-notation-terminology2.pdf; SOA Financial Mathematics Exam syllabus, December 2026, Topic 2 Annuities/cash flows with non-contingent payments (20-30%), learning outcomes a)-b), PDF p.3, sha256:b4189b65d60ab3c9250a8bf5ed48a28a8365c92ab7d673aba25d50ee339edb39 — https://www.soa.org/globalassets/assets/files/edu/2026/fall/syllabi/2026-12-exam-fm-syllabus.pdf

## [F-002] First example's last digit does not follow from its own rounded factor
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-09-29T19:42Z/d7d3
- date: 2026-09-29
- severity: nit
- status: open
- locus: example 'Present Value of a Continuous Annuity'
- claim: '0.45119/0.06 ≈ 7.5198' then 'PV = 1,000 × 7.5198 ≈ $7,519.81'
- evidence: 1,000 × 7.5198 = 7,519.80; the 7,519.81 (correct: python (1-e^-0.6)/0.06 × 1000 = 7,519.806) needs the factor to 6 d.p., 7.519807.
- source_rank: 5
- proposed_action: Carry e^-0.6 = 0.5488116 and ā_10 = 7.519807 so the line resolves to 7,519.81.
- applied: true
- fingerprint: a8521bba9601

## [F-002/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-09-29T19:42Z/d7d3
- date: 2026-09-29
- resolves: F-002
- status: resolved
- note: Example 1 now carries e^-0.6 = 0.5488116, ā_10 = 0.4511884/0.06 = 7.519807, PV = 7,519.81 (python 7,519.806), in one align* with the $$ fences on their own lines.

## [F-001/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-09-29T19:42Z/d7d3
- date: 2026-09-29
- resolves: F-001
- status: resolved
- note: Example 2 now carries δ = ln 1.05 = 0.04879016, 1.05^8 = 1.4774554, s̄_8 = 0.4774554/0.04879016 = 9.785895, AV = 500 × 9.785895 = 4,892.95 (was 4,892.94); python ((1.05^8-1)/ln1.05)·500 = 4,892.948. Both align* blocks moved onto their own $$ lines; 'the discount rate i' reworded to 'the interest rate i in the denominator'.

## [C-002] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-09-29T19:42Z/d7d3
- date: 2026-09-29
- status_set: verified
- confidence: medium
- checks_run: Re-checked on the new bytes: ā_n = ∫_0^n v^t dt = (1-v^n)/δ = (1-e^{-nδ})/δ and ā_n = (i/δ)a_n vs Finan p.228; s̄_n = ((1+i)^n-1)/δ and s̄_n = (1+i)^n ā_n vs Finan p.229-230 and SOA solution Q115; δ symbol vs notation note p.1. Examples recomputed in python: e^-0.6 = 0.5488116, ā_10@δ=0.06 = 7.519807, PV = 7,519.81; δ = ln1.05 = 0.04879016, 1.05^8 = 1.4774554, s̄_8 = 9.785895, AV = 4,892.95. 25 math nodes typeset in KaTeX; links and figure resolve.
- sources_checked: Finan, A Basic Course in the Theory of Interest and Derivatives Markets, p.228-230, sha256:41664968f8b6dcf60e4af92ed71bad63eda94dded40bc63e619fd3c2755efa93 — https://departments.central.edu/actsci/files/2011/08/Exam_FM_Study_GuideFinan.pdf; SOA Exam FM Sample Solutions (rev. Aug 2026), Q 115, solutions PDF p.33, sha256:ae4ec6082b43944a0c44cefaf02cdc24cf2e011dcd57366ea5f9cb32d3323f69 — https://www.soa.org/globalassets/assets/files/edu/2018/2018-10-exam-fm-sample-solutions.pdf; SOA, Notation and terminology used for Exam FM, p.1, sha256:f6cfa778c3c08d8118ff41f1cda86eda553cf5542b73ade914082fa55a292a0c — https://www.soa.org/globalassets/assets/Files/Edu/2019/exam-fm-notation-terminology2.pdf

## [C-003] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-10-30T19:35Z/57a4
- date: 2026-10-30
- status_set: verified
- confidence: medium
- checks_run: Diff vs HEAD additions only (section "Payments growing continuously"); prior bytes unchanged. PV=∫f(t)e^{-δt}dt vs Finan eq 29.1 p.268 (constant force); (1+g)^t e^{-δt}=e^{-(δ-ln(1+g))t} and closed form (1-e^{-(δ-ln(1+g))n})/(δ-ln(1+g)), perpetuity 1/(δ-ln(1+g)) finite iff δ>ln(1+g): integrated by hand. No question numbers; LaTeX well-formed.
- sources_checked: Finan, A Basic Course in the Theory of Interest and Derivatives Markets, p.228-230, sha256:41664968f8b6dcf60e4af92ed71bad63eda94dded40bc63e619fd3c2755efa93 — https://departments.central.edu/actsci/files/2011/08/Exam_FM_Study_GuideFinan.pdf; SOA Exam FM Sample Solutions (rev. Aug 2026), Q 115, solutions PDF p.33, sha256:ae4ec6082b43944a0c44cefaf02cdc24cf2e011dcd57366ea5f9cb32d3323f69 — https://www.soa.org/globalassets/assets/files/edu/2018/2018-10-exam-fm-sample-solutions.pdf; SOA, Notation and terminology used for Exam FM, p.1, sha256:f6cfa778c3c08d8118ff41f1cda86eda553cf5542b73ade914082fa55a292a0c — https://www.soa.org/globalassets/assets/Files/Edu/2019/exam-fm-notation-terminology2.pdf; Finan, A Basic Course in the Theory of Interest and Derivatives Markets (Arkansas Tech, 2009), §29 continuous varying annuities eq. 29.1, PDF p.268, sha256:41664968f8b6dcf60e4af92ed71bad63eda94dded40bc63e619fd3c2755efa93 — https://departments.central.edu/actsci/files/2011/08/Exam_FM_Study_GuideFinan.pdf
- note: G8 re-check after writer addition: Continuous Annuity (Exam FM answerability gaps)

## [F-003] Geometric continuous perpetuity not taught
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-11T14:23Z/b5ca
- date: 2026-12-11
- severity: major
- status: open
- locus: Continuous perpetuity
- claim: fm-085:r5 is resolved to this page: PV of a continuous perpetuity with rate (1+g)^t is 1/(delta - ln(1+g)); the page did not state it
- evidence: Finan, A Basic Course in the Theory of Interest and Derivatives Markets, p.268 (29.1) and p.230
- proposed_action: Add the formula with its condition
- applied: true
- fingerprint: ed7f9b01e49e

## [F-004] Continuous increasing life annuity not taught here
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-11T14:23Z/b5ca
- date: 2026-12-11
- severity: minor
- status: open
- locus: Life annuities
- claim: faml-5-03:r1 ((Ibar abar)_{x:t} integral with survival) is placed here; the page teaches the varying-rate integral but not survival weights
- evidence: page text
- proposed_action: Re-home faml-5-03:r1 to a FAM life-annuity page
- applied: false
- fingerprint: 1fbc36ad9885

## [C-004] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-11T14:23Z/b5ca
- date: 2026-12-11
- status_set: verified
- confidence: medium
- checks_run: Every formula re-derived against Finan and the SOA notation sheet; every example number recomputed in Python; answerability requirements placed or resolved here checked as taught (re-homing findings left open for the coordinator); links validated.
- sources_checked: Finan, A Basic Course in the Theory of Interest and Derivatives Markets, p.228-230, sha256:41664968f8b6dcf60e4af92ed71bad63eda94dded40bc63e619fd3c2755efa93 — https://departments.central.edu/actsci/files/2011/08/Exam_FM_Study_GuideFinan.pdf; SOA Exam FM Sample Solutions (rev. Aug 2026), Q 115, solutions PDF p.33, sha256:ae4ec6082b43944a0c44cefaf02cdc24cf2e011dcd57366ea5f9cb32d3323f69 — https://www.soa.org/globalassets/assets/files/edu/2018/2018-10-exam-fm-sample-solutions.pdf; SOA, Notation and terminology used for Exam FM, p.1, sha256:f6cfa778c3c08d8118ff41f1cda86eda553cf5542b73ade914082fa55a292a0c — https://www.soa.org/globalassets/assets/Files/Edu/2019/exam-fm-notation-terminology2.pdf; Finan, A Basic Course in the Theory of Interest and Derivatives Markets (Arkansas Tech, 2009), §29 continuous varying annuities eq. 29.1, PDF p.268, sha256:41664968f8b6dcf60e4af92ed71bad63eda94dded40bc63e619fd3c2755efa93 — https://departments.central.edu/actsci/files/2011/08/Exam_FM_Study_GuideFinan.pdf; Finan, A Basic Course in the Theory of Interest and Derivatives Markets, p.144-147, 157-161, 168, 176-178, 184, 192, 210-213, 218-220, 228-232, 237-239, 268, sha256:41664968f8b6dcf60e4af92ed71bad63eda94dded40bc63e619fd3c2755efa93 — https://departments.central.edu/actsci/files/2011/08/Exam_FM_Study_GuideFinan.pdf; SOA, Notation and terminology used for Exam FM, p.1-2, sha256:f6cfa778c3c08d8118ff41f1cda86eda553cf5542b73ade914082fa55a292a0c — https://www.soa.org/globalassets/assets/Files/Edu/2019/exam-fm-notation-terminology2.pdf

## [F-003/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-11T14:23Z/b5ca
- date: 2026-12-11
- resolves: F-003
- status: resolved
- note: Added the growing continuous perpetuity: integral of (1+g)^t v^t = 1/(delta - ln(1+g)), for ln(1+g) < delta (Finan eq. 29.1, p.268, with n to infinity); checked numerically in Python (33.115 at delta 0.05, g 0.02).

## [C-005] Finan's citation moved to the author's own copy
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-26T00:21Z/c8b2
- date: 2026-12-26
- locus: sources
- note: The citations of Finan's A Basic Course in the Theory of Interest and Derivatives Markets linked to a copy on Central College's site. They now link to the file as its author posted it at faculty.atu.edu/mfinan (Internet Archive capture of 15 May 2011, https://web.archive.org/web/20110515191344/http://faculty.atu.edu/mfinan/actuarieshall/mainf.pdf). The two files are the same bytes (sha256:41664968f8b6dcf60e4af92ed71bad63eda94dded40bc63e619fd3c2755efa93, the edition of February 27, 2011), so the page numbers and earlier checks stand. Nothing else was checked.

## [F-004/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-27T06:17Z/edaf
- date: 2026-12-27
- resolves: F-004
- status: superseded
- note: A gap in Exam FAM's record, not in this page: faml-5-03:r1 needs survival-weighted values, which this page rightly doesn't teach. It is outside FM and stays open in Exam FAM's own answerability check (`answerability_lib.py status --exam FAM`).

## [C-006] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2027-01-02T02:33Z/b791
- date: 2027-01-02
- status_set: verified
- confidence: medium
- checks_run: Diff re-pass: the growing continuous perpetuity now says 'for g < i'. Under a constant force of interest, (1 + g)^t v^t = e^(−(δ − ln(1 + g))t), whose integral converges only when ln(1 + g) < ln(1 + i) = δ, which is g < i. Recomputed numerically at i = 7% and g = 3%: 26.2468 both ways. The earlier Finan citations are kept from earlier passes; its archive copy could not be reopened today. Whole page read.
- sources_checked: Finan, A Basic Course in the Theory of Interest and Derivatives Markets, p.228-230, sha256:41664968f8b6dcf60e4af92ed71bad63eda94dded40bc63e619fd3c2755efa93 — https://web.archive.org/web/20110515191344/http://faculty.atu.edu/mfinan/actuarieshall/mainf.pdf; SOA Exam FM Sample Solutions (rev. Aug 2026), Q 115, solutions PDF p.33, sha256:ae4ec6082b43944a0c44cefaf02cdc24cf2e011dcd57366ea5f9cb32d3323f69 — https://www.soa.org/globalassets/assets/files/edu/2018/2018-10-exam-fm-sample-solutions.pdf; SOA, Notation and terminology used for Exam FM, p.1, sha256:f6cfa778c3c08d8118ff41f1cda86eda553cf5542b73ade914082fa55a292a0c — https://www.soa.org/globalassets/assets/Files/Edu/2019/exam-fm-notation-terminology2.pdf; Finan, A Basic Course in the Theory of Interest and Derivatives Markets (Arkansas Tech, 2011), §29 continuous varying annuities eq. 29.1, PDF p.268, sha256:41664968f8b6dcf60e4af92ed71bad63eda94dded40bc63e619fd3c2755efa93 — https://web.archive.org/web/20110515191344/http://faculty.atu.edu/mfinan/actuarieshall/mainf.pdf; Finan, A Basic Course in the Theory of Interest and Derivatives Markets, p.144-147, 157-161, 168, 176-178, 184, 192, 210-213, 218-220, 228-232, 237-239, 268, sha256:41664968f8b6dcf60e4af92ed71bad63eda94dded40bc63e619fd3c2755efa93 — https://web.archive.org/web/20110515191344/http://faculty.atu.edu/mfinan/actuarieshall/mainf.pdf; SOA, Notation and terminology used for Exam FM, p.1-2, sha256:f6cfa778c3c08d8118ff41f1cda86eda553cf5542b73ade914082fa55a292a0c — https://www.soa.org/globalassets/assets/Files/Edu/2019/exam-fm-notation-terminology2.pdf; Alghamdi, ACTU 371 (King Saud University), Chapter 2: Annuities, Continuous annuities: ∫ v^t dt with v^t = e^(t ln v), δ = ln(1 + i) (PDF pp.37-38), read 2027-01-02, sha256:8f8f11da08f1858aae9b2c613448d9def5a89335f820f838a18b6413e5a02fa4 — https://faculty.ksu.edu.sa/sites/default/files/__ACTU371_CH2MN_5.pdf
