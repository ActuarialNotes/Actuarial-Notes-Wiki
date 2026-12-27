---
target: Concepts/Bond Price.md
created: 2026-09-28
---

## [F-001] Example price off by one cent from rounded intermediates
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-09-28T14:47Z/aa33
- date: 2026-09-28
- severity: minor
- status: open
- locus: example 'Bond Price Calculation', answer lines 29-31
- claim: 'v^{20} = (1.03)^{-20} = 0.5537 … a = 14.877 … P = 40(14.877) + 1000(0.5537) = 595.08 + 553.70 = $1,148.78'
- evidence: Recomputed: v^20 at 3% = 0.553676, a_20|3% = 14.877475, 40a = 595.0990, 1000v^20 = 553.6758, P = 1148.7747 → 1,148.77. The page carries v^20 to four places and a to three, so both intermediates and the final cent are off. The method (basic formula, per-period rates 4%/3%, n = 20) matches FIN §43 p.385 and BA2 p.19.
- source_rank: 5
- proposed_action: Show 40(14.877475) + 1000(0.553676) = 595.10 + 553.68 = 1,148.77.
- applied: false
- fingerprint: b6d10580e7b9

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-09-28T14:47Z/aa33
- date: 2026-09-28
- status_set: verified
- confidence: medium
- checks_run: Basic formula P = Fr·a_n + Cv^n and premium/discount formula P = C + (Fr − Cj)a_n vs FIN §43 p.385 and BA2 p.19 (bond price 100v^40 + 5a_40 at 2.5%); price as PV of remaining payments vs SOA S7 p.5; premium iff Fr > Cj (P > C) vs FIN §44 p.396 and SOA S421 p.110 (premium means P > C); symbol definitions vs FIN p.384 and NOTE p.1-2. Example recomputed in one python script (work/c-bonds.py): 1148.7747 vs page 1148.78 (F-001, minor). Links/figure resolve; LaTeX fine. Example is the vault's own, so medium.
- sources_checked: SOA Financial Mathematics Exam syllabus, December 2026, Topic 4 Bonds (15-25%), learning outcome a)-b), PDF p.4, sha256:b4189b65d60ab3c9250a8bf5ed48a28a8365c92ab7d673aba25d50ee339edb39 — https://www.soa.org/globalassets/assets/files/edu/2026/fall/syllabi/2026-12-exam-fm-syllabus.pdf; SOA, Notation and terminology used for Exam FM (rev. Dec 2025), PDF p.1, sha256:f6cfa778c3c08d8118ff41f1cda86eda553cf5542b73ade914082fa55a292a0c — https://www.soa.org/globalassets/assets/Files/Edu/2019/exam-fm-notation-terminology2.pdf; SOA, Notation and terminology used for Exam FM (rev. Dec 2025), PDF p.2, sha256:f6cfa778c3c08d8118ff41f1cda86eda553cf5542b73ade914082fa55a292a0c — https://www.soa.org/globalassets/assets/Files/Edu/2019/exam-fm-notation-terminology2.pdf; Finan, A Basic Course in the Theory of Interest and Derivatives Markets (Arkansas Tech, 2009), §43 The Various Pricing Formulas of a Bond, PDF p.384-385, sha256:41664968f8b6dcf60e4af92ed71bad63eda94dded40bc63e619fd3c2755efa93 — https://departments.central.edu/actsci/files/2011/08/Exam_FM_Study_GuideFinan.pdf; Finan, A Basic Course in the Theory of Interest and Derivatives Markets (Arkansas Tech, 2009), §44 Amortization of Premium or Discount, PDF p.396, sha256:41664968f8b6dcf60e4af92ed71bad63eda94dded40bc63e619fd3c2755efa93 — https://departments.central.edu/actsci/files/2011/08/Exam_FM_Study_GuideFinan.pdf; Broverman, Review of Calculator Functions for the Texas Instruments BA II Plus (SOA study note FM-23-05), PDF p.19, sha256:1b71586cc1b08d7bc36c04ecb3d4e6b367fce30f394e63efafc879e6b6e466fa — https://www.soa.org/globalassets/assets/files/edu/FM-23-05.pdf; SOA Exam FM Sample Solutions (rev. Aug 2026), Q 7, solutions PDF p.5, sha256:ae4ec6082b43944a0c44cefaf02cdc24cf2e011dcd57366ea5f9cb32d3323f69 — https://www.soa.org/globalassets/assets/files/edu/2018/2018-10-exam-fm-sample-solutions.pdf; SOA Exam FM Sample Questions (rev. Aug 2026), Q 421, questions PDF p.178, sha256:d20b5cf2b78cb4cddb3dc556e0df62c40b7d510b7941b546809cc58c4b71a069 — https://www.soa.org/globalassets/assets/files/edu/2018/2018-10-exam-fm-sample-questions.pdf; SOA Exam FM Sample Solutions (rev. Aug 2026), Q 421, solutions PDF p.110, sha256:ae4ec6082b43944a0c44cefaf02cdc24cf2e011dcd57366ea5f9cb32d3323f69 — https://www.soa.org/globalassets/assets/files/edu/2018/2018-10-exam-fm-sample-solutions.pdf

## [F-001/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-09-29T19:42Z/d7d3
- date: 2026-09-29
- resolves: F-001
- status: resolved
- note: Example answer rewritten with intermediates carried far enough that the last line resolves: v^20 = 0.5536758, a_20|3% = (1 − v^20)/0.03 = 14.877475, P = 40(14.877475) + 1000(0.5536758) = 595.0990 + 553.6758 = 1148.7748 ≈ 1,148.77 (python: 1148.774749). Did not use the finding's proposed two-decimal line: 595.10 + 553.68 adds to 1148.78, so it would reintroduce the cent. Split the side-by-side Fr/v^20 formula (\quad) into stacked blocks with blank callout lines so each renders on its own line; the closing sentence now names Fr = 40 > Cj = 30 (C = F) and 'redemption value'.

## [C-002] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-09-29T19:42Z/d7d3
- date: 2026-09-29
- status_set: verified
- confidence: medium
- checks_run: New version re-read. Basic formula P = Fr a_n|j + Cv^n and premium/discount formula P = C + (Fr − Cj)a_n|j vs FIN p.385 and FM-23-05 p.19; premium iff Fr > Cj (P > C) vs FIN p.396 and SOA S421 p.110; C = F by default vs NOTE p.2. Example recomputed in python: v^20 = 0.553675754, a_20|3% = 14.877474860, 40a = 595.098994, 1000v^20 = 553.675754, P = 1148.774749 → every displayed figure (0.5536758, 14.877475, 595.0990, 553.6758, 1148.7748, 1,148.77) matches; 40 × 14.877475 = 595.0990 and 1000 × 0.5536758 = 553.6758 exactly. align* has its 22298 fences on their own lines. Figure and links resolve; validate_links.py --studiable clean. Example is the vault's own, so medium.
- sources_checked: Finan, A Basic Course in the Theory of Interest and Derivatives Markets, p.384-385, p.396, sha256:41664968f8b6dcf60e4af92ed71bad63eda94dded40bc63e619fd3c2755efa93 — https://departments.central.edu/actsci/files/2011/08/Exam_FM_Study_GuideFinan.pdf; SOA study note FM-23-05, Broverman, Review of Calculator Functions for the Texas Instruments BA II Plus, p.19, sha256:1b71586cc1b08d7bc36c04ecb3d4e6b367fce30f394e63efafc879e6b6e466fa — https://www.soa.org/globalassets/assets/files/edu/FM-23-05.pdf; SOA Exam FM Sample Solutions (rev. Aug 2026), Q 421, solutions PDF p.110, sha256:ae4ec6082b43944a0c44cefaf02cdc24cf2e011dcd57366ea5f9cb32d3323f69 — https://www.soa.org/globalassets/assets/files/edu/2018/2018-10-exam-fm-sample-solutions.pdf; SOA, Notation and terminology used for Exam FM, p.2, sha256:f6cfa778c3c08d8118ff41f1cda86eda553cf5542b73ade914082fa55a292a0c — https://www.soa.org/globalassets/assets/Files/Edu/2019/exam-fm-notation-terminology2.pdf

## [F-002] Premium and discount linked to the amortization pages, not to Premium and Discount
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-11T14:12Z/7a88
- date: 2026-12-11
- severity: minor
- status: open
- locus: Premium/discount formula, paragraph after the bullet
- claim: [[Amortization of Premium|premium]] ... [[Accumulation of Discount|discount]]
- evidence: Finan pp.396-397: premium P - C and discount C - P are defined terms, amortization of premium and accumulation of discount are the write-down and write-up processes; the vault has Concepts/Premium.md and Concepts/Discount.md for the terms
- proposed_action: Link [[Premium|premium]] and [[Discount|discount]].
- applied: true
- fingerprint: a9a37b56788b

## [F-003] Present value unlinked in the definition; v bullet not a sentence
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-11T14:12Z/7a88
- date: 2026-12-11
- severity: nit
- status: open
- locus: Definition and the first box's bullets
- claim: The Bond Price is the present value of ...; - v = 1/(1+i).
- evidence: Skill checklist: every named term with a page is linked; bullets are full sentences. Finan p.50: v is the discount factor
- proposed_action: Link [[Present Value|present value]]; write the bullet as 'v = 1/(1+i) is the discount factor.'
- applied: true
- fingerprint: 2c08f767ee81

## [C-003] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-11T14:12Z/7a88
- date: 2026-12-11
- status_set: verified
- confidence: medium
- checks_run: Recomputed in python: a_20 at 3% = 14.877475, 1.03^-20 = 0.553676, price 1148.77; a_5 at 6% = 4.212364, 1000 - 20 x 4.212364 = 915.75, discount 84.25; trap 80 a_10 + 1000 v^10 at 6% = 1147.20. Basic formula, premium/discount formula P = C + (Fr - Ci)a_n, g = Fr/C, premium/discount/par conditions vs Finan pp.384-386, 396; C = F default vs SOA notation sheet p.2. All recorded requirements taught on the page or its linked Present Value page (zero-coupon price). Links clean.
- sources_checked: Finan, A Basic Course in the Theory of Interest and Derivatives Markets, p.384-385, p.396, sha256:41664968f8b6dcf60e4af92ed71bad63eda94dded40bc63e619fd3c2755efa93 — https://departments.central.edu/actsci/files/2011/08/Exam_FM_Study_GuideFinan.pdf; SOA study note FM-23-05, Broverman, Review of Calculator Functions for the Texas Instruments BA II Plus, p.19, sha256:1b71586cc1b08d7bc36c04ecb3d4e6b367fce30f394e63efafc879e6b6e466fa — https://www.soa.org/globalassets/assets/files/edu/FM-23-05.pdf; SOA Exam FM Sample Solutions (rev. Aug 2026), Q 421, solutions PDF p.110, sha256:ae4ec6082b43944a0c44cefaf02cdc24cf2e011dcd57366ea5f9cb32d3323f69 — https://www.soa.org/globalassets/assets/files/edu/2018/2018-10-exam-fm-sample-solutions.pdf; SOA, Notation and terminology used for Exam FM, p.2, sha256:f6cfa778c3c08d8118ff41f1cda86eda553cf5542b73ade914082fa55a292a0c — https://www.soa.org/globalassets/assets/Files/Edu/2019/exam-fm-notation-terminology2.pdf; SOA, Notation and terminology used for Exam FM, pp.1-2, sha256:f6cfa778c3c08d8118ff41f1cda86eda553cf5542b73ade914082fa55a292a0c — https://www.soa.org/globalassets/assets/Files/Edu/2019/exam-fm-notation-terminology2.pdf; Finan, A Basic Course in the Theory of Interest and Derivatives Markets, pp.384-386 (basic and premium/discount formulas), sha256:41664968f8b6dcf60e4af92ed71bad63eda94dded40bc63e619fd3c2755efa93 — https://departments.central.edu/actsci/files/2011/08/Exam_FM_Study_GuideFinan.pdf; Finan, A Basic Course in the Theory of Interest and Derivatives Markets, pp.396-397 (premium, discount, book value, amortization of premium, accumulation of discount), sha256:41664968f8b6dcf60e4af92ed71bad63eda94dded40bc63e619fd3c2755efa93 — https://departments.central.edu/actsci/files/2011/08/Exam_FM_Study_GuideFinan.pdf

## [C-004] Finan's citation moved to the author's own copy
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-26T00:21Z/c8b2
- date: 2026-12-26
- locus: sources
- note: The citations of Finan's A Basic Course in the Theory of Interest and Derivatives Markets linked to a copy on Central College's site. They now link to the file as its author posted it at faculty.atu.edu/mfinan (Internet Archive capture of 15 May 2011, https://web.archive.org/web/20110515191344/http://faculty.atu.edu/mfinan/actuarieshall/mainf.pdf). The two files are the same bytes (sha256:41664968f8b6dcf60e4af92ed71bad63eda94dded40bc63e619fd3c2755efa93, the edition of February 27, 2011), so the page numbers and earlier checks stand. Nothing else was checked.

## [F-002/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-27T06:17Z/edaf
- date: 2026-12-27
- resolves: F-002
- status: resolved
- note: Applied and confirmed on the page: premium and discount link to their own pages.

## [F-003/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-27T06:17Z/edaf
- date: 2026-12-27
- resolves: F-003
- status: resolved
- note: Applied and confirmed on the page: present value is linked and the bullet is a sentence.
