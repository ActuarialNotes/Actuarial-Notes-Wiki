---
target: Concepts/Arithmetic Increasing Annuity.md
created: 2026-09-28
---

## [F-001] Example PV off by 2 cents from intermediate rounding
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-09-28T14:47Z/aa33
- date: 2026-09-28
- severity: minor
- status: open
- locus: example 'Present Value of Payments 1, 2, 3, 4, 5', last two lines
- claim: '(Ia)_5 = 0.7288/0.06 ≈ 12.1467' and 'PV = 100 × 12.1467 ≈ $1,214.67'
- evidence: Recomputed (python): ä_5@6% = 4.465106, 5v^5 = 3.736291, (Ia)_5 = 0.728815/0.06 = 12.146912, PV = 1,214.69; brute-force sum 100t·1.06^-t, t = 1..5 = 1,214.69. The page's 1,214.67 comes from rounding the numerator to 0.7288. Formula (Ia)_n = (ä_n - n v^n)/i per SOA-S Q4 p.4 and Q118 p.33.
- source_rank: 5
- proposed_action: Maintainer: show (Ia)_5 ≈ 12.1469 and PV ≈ $1,214.69.
- applied: false
- fingerprint: eab874c96302

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-09-28T14:47Z/aa33
- date: 2026-09-28
- status_set: verified
- confidence: medium
- checks_run: (Ia)_n = (ä_n - n v^n)/i vs SOA-S Q4 p.4 and Q118 p.33 (images) and FIN (26.5) p.235; (Is)_n = (1+i)^n (Ia)_n vs FIN p.235; general P, Q formula PV = P a_n + (Q/i)(a_n - n v^n) vs FIN (26.3) p.234 (and recomputed: P = Q = 100 gives 1,214.69, matching 100(Ia)_5). Example recomputed in python (F-001, 2 cents). Links, figure, LaTeX (\$$100,\,\$200…$ promoted by vaultMath) resolve. Medium: example is the vault's own.
- sources_checked: SOA Exam FM Sample Solutions (rev. Aug 2026), Q 4, solutions PDF p.4, sha256:ae4ec6082b43944a0c44cefaf02cdc24cf2e011dcd57366ea5f9cb32d3323f69 — https://www.soa.org/globalassets/assets/files/edu/2018/2018-10-exam-fm-sample-solutions.pdf; SOA Exam FM Sample Solutions (rev. Aug 2026), Q 118, solutions PDF p.33, sha256:ae4ec6082b43944a0c44cefaf02cdc24cf2e011dcd57366ea5f9cb32d3323f69 — https://www.soa.org/globalassets/assets/files/edu/2018/2018-10-exam-fm-sample-solutions.pdf; Finan, A Basic Course in the Theory of Interest and Derivatives Markets (Arkansas Tech, 2009), §26 Varying Annuity-Immediate, arithmetic progression, PDF p.234-237, sha256:41664968f8b6dcf60e4af92ed71bad63eda94dded40bc63e619fd3c2755efa93 — https://departments.central.edu/actsci/files/2011/08/Exam_FM_Study_GuideFinan.pdf; SOA Financial Mathematics Exam syllabus, December 2026, Topic 2 Annuities/cash flows with non-contingent payments (20-30%), learning outcomes a)-b), PDF p.3, sha256:b4189b65d60ab3c9250a8bf5ed48a28a8365c92ab7d673aba25d50ee339edb39 — https://www.soa.org/globalassets/assets/files/edu/2026/fall/syllabi/2026-12-exam-fm-syllabus.pdf

## [F-001/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-09-29T19:42Z/d7d3
- date: 2026-09-29
- resolves: F-001
- status: resolved
- note: Example rewritten as one align* carrying six-decimal factors: v^5=0.747258, ä_5=4.465106, (Ia)_5=(4.465106-3.736291)/0.06=0.728815/0.06=12.1469, PV=100×12.1469=1,214.69 (was 12.1467 and 1,214.67 from a numerator rounded to 0.7288). Python brute force Σ100t·1.06^-t = 1,214.691. The stem's '$$100,\,$200…$' inline-math list became plain text with escaped dollars.

## [C-002] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-09-29T19:42Z/d7d3
- date: 2026-09-29
- status_set: verified
- confidence: medium
- checks_run: Re-checked on the new bytes: (Ia)_n=(ä_n-nv^n)/i vs SOA solution Q4 p.4 (page image) and Finan (26.5) p.235; (Is)_n=(1+i)^n(Ia)_n vs Finan p.235; P,Q form PV=P a_n+(Q/i)(a_n-nv^n) vs Finan (26.3) p.234 (P=Q=100 gives 1,214.69 = 100(Ia)_5). Example recomputed in python: v^5=0.747258, ä_5=4.465106, (Ia)_5=12.146912, PV=1,214.69, brute-force sum 1,214.691. KaTeX typesets every math node; links and figure resolve.
- sources_checked: SOA Exam FM Sample Solutions (rev. Aug 2026), Q 4, solutions PDF p.4, sha256:ae4ec6082b43944a0c44cefaf02cdc24cf2e011dcd57366ea5f9cb32d3323f69 — https://www.soa.org/globalassets/assets/files/edu/2018/2018-10-exam-fm-sample-solutions.pdf; Finan, A Basic Course in the Theory of Interest and Derivatives Markets, p.234-235, sha256:41664968f8b6dcf60e4af92ed71bad63eda94dded40bc63e619fd3c2755efa93 — https://departments.central.edu/actsci/files/2011/08/Exam_FM_Study_GuideFinan.pdf

## [C-003] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-10-30T19:35Z/57a4
- date: 2026-10-30
- status_set: verified
- confidence: medium
- checks_run: Diff vs HEAD additions only (section "Increasing annuity as a stack of level annuities"); prior bytes unchanged. (Ia)_n=Σ_{k=1}^n v^{k-1}a_{n-k+1} vs Finan Ex 26.2 Σ_{t=0}^{n-1} v^t a_{n-t} (reindexed); (Is)_n=Σ s_{n-k+1} = (1+i)^n times that (algebra); (Is)_n=(s̈_n-n)/i vs Finan p.235. No question numbers; LaTeX well-formed.
- sources_checked: SOA Exam FM Sample Solutions (rev. Aug 2026), Q 4, solutions PDF p.4, sha256:ae4ec6082b43944a0c44cefaf02cdc24cf2e011dcd57366ea5f9cb32d3323f69 — https://www.soa.org/globalassets/assets/files/edu/2018/2018-10-exam-fm-sample-solutions.pdf; Finan, A Basic Course in the Theory of Interest and Derivatives Markets, p.234-235, sha256:41664968f8b6dcf60e4af92ed71bad63eda94dded40bc63e619fd3c2755efa93 — https://departments.central.edu/actsci/files/2011/08/Exam_FM_Study_GuideFinan.pdf; Finan, A Basic Course in the Theory of Interest and Derivatives Markets (Arkansas Tech, 2009), §26 Example 26.2 and (Is)_n, PDF p.235-236, sha256:41664968f8b6dcf60e4af92ed71bad63eda94dded40bc63e619fd3c2755efa93 — https://departments.central.edu/actsci/files/2011/08/Exam_FM_Study_GuideFinan.pdf
- note: G8 re-check after writer addition: Arithmetic Increasing Annuity (Exam FM answerability gaps)

## [C-004] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-11T14:19Z/b33b
- date: 2026-12-11
- status_set: verified
- confidence: medium
- checks_run: Recomputed all five examples and the trap in Python (direct sums and formulas); checked (Ia), (Is), P/Q forms, (Iä) and the level-layer sums against Finan p.234-236, 249; answerability requirements (21 place, 7 resolution) all taught.
- sources_checked: SOA Exam FM Sample Solutions (rev. Aug 2026), Q 4, solutions PDF p.4, sha256:ae4ec6082b43944a0c44cefaf02cdc24cf2e011dcd57366ea5f9cb32d3323f69 — https://www.soa.org/globalassets/assets/files/edu/2018/2018-10-exam-fm-sample-solutions.pdf; Finan, A Basic Course in the Theory of Interest and Derivatives Markets, p.234-235, sha256:41664968f8b6dcf60e4af92ed71bad63eda94dded40bc63e619fd3c2755efa93 — https://departments.central.edu/actsci/files/2011/08/Exam_FM_Study_GuideFinan.pdf; Finan, A Basic Course in the Theory of Interest and Derivatives Markets (Arkansas Tech, 2009), §26 Example 26.2 and (Is)_n, PDF p.235-236, sha256:41664968f8b6dcf60e4af92ed71bad63eda94dded40bc63e619fd3c2755efa93 — https://departments.central.edu/actsci/files/2011/08/Exam_FM_Study_GuideFinan.pdf; Finan, A Basic Course in the Theory of Interest and Derivatives Markets, §26 Varying Annuity-Immediate, PDF p.234-237, sha256:41664968f8b6dcf60e4af92ed71bad63eda94dded40bc63e619fd3c2755efa93 — https://departments.central.edu/actsci/files/2011/08/Exam_FM_Study_GuideFinan.pdf; Finan, A Basic Course in the Theory of Interest and Derivatives Markets, §27 Varying Annuity-Due, PDF p.249, 251, sha256:41664968f8b6dcf60e4af92ed71bad63eda94dded40bc63e619fd3c2755efa93 — https://departments.central.edu/actsci/files/2011/08/Exam_FM_Study_GuideFinan.pdf; SOA, Notation and terminology used for Exam FM, p.1-2, sha256:f6cfa778c3c08d8118ff41f1cda86eda553cf5542b73ade914082fa55a292a0c — https://www.soa.org/globalassets/assets/Files/Edu/2019/exam-fm-notation-terminology2.pdf

## [C-005] Finan's citation moved to the author's own copy
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-26T00:21Z/c8b2
- date: 2026-12-26
- locus: sources
- note: The citations of Finan's A Basic Course in the Theory of Interest and Derivatives Markets linked to a copy on Central College's site. They now link to the file as its author posted it at faculty.atu.edu/mfinan (Internet Archive capture of 15 May 2011, https://web.archive.org/web/20110515191344/http://faculty.atu.edu/mfinan/actuarieshall/mainf.pdf). The two files are the same bytes (sha256:41664968f8b6dcf60e4af92ed71bad63eda94dded40bc63e619fd3c2755efa93, the edition of February 27, 2011), so the page numbers and earlier checks stand. Nothing else was checked.
