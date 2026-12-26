---
target: Concepts/Redington Immunization.md
created: 2026-09-28
---

## [F-001] Example's convexity values omit the (1+j)^-2 factor
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-09-28T14:47Z/aa33
- date: 2026-09-28
- severity: major
- status: open
- locus: example, 'Condition 3' paragraph
- claim: 'For zero-coupon bonds, convexity of the asset portfolio equals a weighted average of t(t+1) terms ... Asset convexity = ½[2(3) + 6(7)] = 24 > 20.'
- evidence: Convexity (modified, the FM default per NOTE p.2) of a zero-coupon payment at t is t(t+1)/(1+i)^2 — DUR (5.4) p.8; SOA S390 (solutions p.103) gives a 50-year zero's convexity as 2550/1.05^2 = 2313, not 2550. Recomputed at 5%: asset convexity = 24/1.05^2 = 21.77, liability 20/1.05^2 = 18.14. The comparison 24 > 20 still gives the right conclusion (the common factor cancels), but the values the page calls 'convexity' are 10% too high, and the stated rule would give wrong numbers if carried to a question that asks for a convexity.
- source_rank: 1
- proposed_action: Maintainer: divide by (1+j)^2 (21.77 > 18.14), or say explicitly that the comparison uses Σ t(t+1)-weights with the common v^2 factor cancelled.
- applied: false
- fingerprint: 3f872e5cfa94

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-09-28T14:47Z/aa33
- date: 2026-09-28
- status_set: verified
- confidence: low
- checks_run: Three conditions vs S268 p.69, S295 p.77 and Finan §55 p.480 (1)-(3) ✓ (Macaulay vs modified durations equivalent at equal PV, S106 p.30); small parallel shifts only vs S432 (E), S333 I ✓; rebalancing vs Finan p.480 (d) and S432 (B) ✓; ΔS ≈ ½(C_A − C_L)V(Δj)² from the second-order expansion, Finan p.480 ✓; less restrictive than matching vs S147 p.40 ✓. Example recomputed in python: Xv² = Yv⁶ = 5000v⁴, X = 4,535.15 (≈4,535 ✓), Y = 5,512.50 (≈5,513 ✓), PV and D = 4 check out; modified convexities 21.77 (assets) vs 18.14 (liability), not 24 vs 20 → F-001 (major, open). Links and figure resolve; linked only from Exam FM. Low: a major is open.
- sources_checked: Finan, A Basic Course in the Theory of Interest and Derivatives Markets (Arkansas Tech, 2009), §55 Redington Immunization and Convexity, PDF p.479, sha256:41664968f8b6dcf60e4af92ed71bad63eda94dded40bc63e619fd3c2755efa93 — https://departments.central.edu/actsci/files/2011/08/Exam_FM_Study_GuideFinan.pdf; Finan, A Basic Course in the Theory of Interest and Derivatives Markets (Arkansas Tech, 2009), §55 Redington Immunization and Convexity, PDF p.480, sha256:41664968f8b6dcf60e4af92ed71bad63eda94dded40bc63e619fd3c2755efa93 — https://departments.central.edu/actsci/files/2011/08/Exam_FM_Study_GuideFinan.pdf; SOA Exam FM Sample Questions (rev. Aug 2026), Q 268, questions PDF p.113, sha256:d20b5cf2b78cb4cddb3dc556e0df62c40b7d510b7941b546809cc58c4b71a069 — https://www.soa.org/globalassets/assets/files/edu/2018/2018-10-exam-fm-sample-questions.pdf; SOA Exam FM Sample Solutions (rev. Aug 2026), Q 268, solutions PDF p.69, sha256:ae4ec6082b43944a0c44cefaf02cdc24cf2e011dcd57366ea5f9cb32d3323f69 — https://www.soa.org/globalassets/assets/files/edu/2018/2018-10-exam-fm-sample-solutions.pdf; SOA Exam FM Sample Solutions (rev. Aug 2026), Q 295, solutions PDF p.77, sha256:ae4ec6082b43944a0c44cefaf02cdc24cf2e011dcd57366ea5f9cb32d3323f69 — https://www.soa.org/globalassets/assets/files/edu/2018/2018-10-exam-fm-sample-solutions.pdf; SOA Exam FM Sample Solutions (rev. Aug 2026), Q 333, solutions PDF p.88, sha256:ae4ec6082b43944a0c44cefaf02cdc24cf2e011dcd57366ea5f9cb32d3323f69 — https://www.soa.org/globalassets/assets/files/edu/2018/2018-10-exam-fm-sample-solutions.pdf; SOA Exam FM Sample Solutions (rev. Aug 2026), Q 432, solutions PDF p.112, sha256:ae4ec6082b43944a0c44cefaf02cdc24cf2e011dcd57366ea5f9cb32d3323f69 — https://www.soa.org/globalassets/assets/files/edu/2018/2018-10-exam-fm-sample-solutions.pdf; SOA Exam FM Sample Solutions (rev. Aug 2026), Q 106, solutions PDF p.30, sha256:ae4ec6082b43944a0c44cefaf02cdc24cf2e011dcd57366ea5f9cb32d3323f69 — https://www.soa.org/globalassets/assets/files/edu/2018/2018-10-exam-fm-sample-solutions.pdf; SOA Exam FM Sample Solutions (rev. Aug 2026), Q 390, solutions PDF p.103, sha256:ae4ec6082b43944a0c44cefaf02cdc24cf2e011dcd57366ea5f9cb32d3323f69 — https://www.soa.org/globalassets/assets/files/edu/2018/2018-10-exam-fm-sample-solutions.pdf; Alps, Using Duration and Convexity to Approximate Change in Present Value (SOA study note FM-24-17, 2017), §5, (5.4), PDF p.8, sha256:530436d4707ecadba3a7bef6e1a9661b8d9e9bb173486edfb6924bc4a4992040 — https://www.soa.org/globalassets/assets/Files/Edu/2017/fm-duration-convexity-present-value.pdf; SOA, Notation and terminology used for Exam FM (rev. Dec 2025), PDF p.2, sha256:f6cfa778c3c08d8118ff41f1cda86eda553cf5542b73ade914082fa55a292a0c — https://www.soa.org/globalassets/assets/Files/Edu/2019/exam-fm-notation-terminology2.pdf; SOA Financial Mathematics Exam syllabus, December 2026, Topic 5 General Cash Flows, Portfolios, and Asset Liability Management (20-30%), learning outcomes a)-c), PDF p.5, sha256:b4189b65d60ab3c9250a8bf5ed48a28a8365c92ab7d673aba25d50ee339edb39 — https://www.soa.org/globalassets/assets/files/edu/2026/fall/syllabi/2026-12-exam-fm-syllabus.pdf

## [F-001/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-09-29T19:42Z/d7d3
- date: 2026-09-29
- resolves: F-001
- status: resolved
- note: Condition 3 of the example now uses modified convexity t(t+1)/(1+j)^2 for a zero-coupon payment (FM-24-17 (5.4) PDF p.8; SOA S390 p.103, 2550/1.05^2): C_A = ½[2(3) + 6(7)]/1.05^2 = 24/1.1025 = 21.77 and C_L = 20/1.1025 = 18.14, so 21.77 > 18.14 (python, also by direct sum t(t+1)C_t v^(t+2)/P). Conditions 1-2 are laid out as an align* solve: Xv^2 = Yv^6 = 5,000v^4 = 4,113.51, X = 4,535.15, Y = 5,512.50 (python). Condition 2 in the list now notes that equal Macaulay durations are equivalent to equal modified durations at the same rate (S106 p.30; FM-24-17 (3.3)).

## [C-002] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-09-29T19:42Z/d7d3
- date: 2026-09-29
- status_set: verified
- confidence: medium
- checks_run: Three conditions (PV equal, durations equal, asset convexity > liability convexity) vs S268, S295 and Finan p.480 (1)-(3) ✓; Macaulay vs modified duration equivalence at one rate vs S106 and FM-24-17 (3.3) ✓; small parallel shifts only and rebalancing vs S432 (E, B) and Finan p.480 (d) ✓; dS ≈ ½(C_A - C_L)V(dj)^2 from the second-order expansion, Finan p.480 and FM-24-17 (6.1) ✓; less restrictive than matching vs S147 ✓. Example recomputed: Xv^2 = Yv^6 = 5,000v^4 = 4,113.51, X = 4,535.15, Y = 5,512.50, PV 8,227.02 both sides, D_A = 4.0 ✓; modified convexity C_A = 24/1.1025 = 21.77 > C_L = 20/1.1025 = 18.14 (zero-coupon convexity t(t+1)/(1+i)^2 per FM-24-17 (5.4), S390) ✓. Links and figure resolve. Medium: example is the vault's own.
- sources_checked: SOA Exam FM Sample Solutions (rev. Aug 2026), Q 268, solutions PDF pp.69-70, sha256:ae4ec6082b43944a0c44cefaf02cdc24cf2e011dcd57366ea5f9cb32d3323f69 — https://www.soa.org/globalassets/assets/files/edu/2018/2018-10-exam-fm-sample-solutions.pdf; SOA Exam FM Sample Solutions (rev. Aug 2026), Q 295, solutions PDF p.77, sha256:ae4ec6082b43944a0c44cefaf02cdc24cf2e011dcd57366ea5f9cb32d3323f69 — https://www.soa.org/globalassets/assets/files/edu/2018/2018-10-exam-fm-sample-solutions.pdf; SOA Exam FM Sample Solutions (rev. Aug 2026), Q 106, solutions PDF p.30, sha256:ae4ec6082b43944a0c44cefaf02cdc24cf2e011dcd57366ea5f9cb32d3323f69 — https://www.soa.org/globalassets/assets/files/edu/2018/2018-10-exam-fm-sample-solutions.pdf; SOA Exam FM Sample Solutions (rev. Aug 2026), Q 432, solutions PDF pp.112-113, sha256:ae4ec6082b43944a0c44cefaf02cdc24cf2e011dcd57366ea5f9cb32d3323f69 — https://www.soa.org/globalassets/assets/files/edu/2018/2018-10-exam-fm-sample-solutions.pdf; SOA Exam FM Sample Solutions (rev. Aug 2026), Q 390, solutions PDF pp.103-104, sha256:ae4ec6082b43944a0c44cefaf02cdc24cf2e011dcd57366ea5f9cb32d3323f69 — https://www.soa.org/globalassets/assets/files/edu/2018/2018-10-exam-fm-sample-solutions.pdf; SOA study note FM-24-17, Alps, Using Duration and Convexity to Approximate Change in Present Value (2017), pp.5-8, sha256:530436d4707ecadba3a7bef6e1a9661b8d9e9bb173486edfb6924bc4a4992040 — https://www.soa.org/globalassets/assets/Files/Edu/2017/fm-duration-convexity-present-value.pdf; Finan, A Basic Course in the Theory of Interest and Derivatives Markets, pp.479-480, sha256:41664968f8b6dcf60e4af92ed71bad63eda94dded40bc63e619fd3c2755efa93 — https://departments.central.edu/actsci/files/2011/08/Exam_FM_Study_GuideFinan.pdf

## [F-002] Cash-flow-matched portfolio 'needs no rebalancing' not in the sources
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-11T14:24Z/c01c
- date: 2026-12-11
- severity: minor
- status: open
- locus: Limits of Redington immunization
- claim: 'more often than a cash-flow-matched portfolio, which needs no rebalancing'
- evidence: SOA Exam FM Sample Solutions Q432 p.112: Redington 'Requires more rebalancing'; Finan p.480 (d) frequent rebalancing is required
- proposed_action: State frequent rebalancing is needed, more than for a cash-flow-matched portfolio.
- applied: true
- fingerprint: de2f44795eed

## [F-003] Portfolio averages for duration and convexity not taught
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-11T14:24Z/c01c
- date: 2026-12-11
- severity: major
- status: open
- locus: Finding the asset amounts
- claim: Requirement fm-106:r6 (asset duration and convexity are value-weighted averages of each asset's) was not stated on the page.
- evidence: Finan p.474-475 (portfolio duration as weighted average), p.483 (convexity)
- proposed_action: Add a sentence linking Portfolio#Duration of a portfolio.
- applied: true
- fingerprint: 81a0a0c13dc4

## [C-003] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-11T14:24Z/c01c
- date: 2026-12-11
- status_set: verified
- confidence: medium
- checks_run: Recomputed 8,227.02, X=Y=4,113.51, faces 4,535.15 and 5,512.50, convexities 20>16; conditions and limits against Finan pp.479-480, SOA Q147, Q432.
- sources_checked: SOA Exam FM Sample Solutions (rev. Aug 2026), Q 268, solutions PDF pp.69-70, sha256:ae4ec6082b43944a0c44cefaf02cdc24cf2e011dcd57366ea5f9cb32d3323f69 — https://www.soa.org/globalassets/assets/files/edu/2018/2018-10-exam-fm-sample-solutions.pdf; SOA Exam FM Sample Solutions (rev. Aug 2026), Q 295, solutions PDF p.77, sha256:ae4ec6082b43944a0c44cefaf02cdc24cf2e011dcd57366ea5f9cb32d3323f69 — https://www.soa.org/globalassets/assets/files/edu/2018/2018-10-exam-fm-sample-solutions.pdf; SOA Exam FM Sample Solutions (rev. Aug 2026), Q 106, solutions PDF p.30, sha256:ae4ec6082b43944a0c44cefaf02cdc24cf2e011dcd57366ea5f9cb32d3323f69 — https://www.soa.org/globalassets/assets/files/edu/2018/2018-10-exam-fm-sample-solutions.pdf; SOA Exam FM Sample Solutions (rev. Aug 2026), Q 432, solutions PDF pp.112-113, sha256:ae4ec6082b43944a0c44cefaf02cdc24cf2e011dcd57366ea5f9cb32d3323f69 — https://www.soa.org/globalassets/assets/files/edu/2018/2018-10-exam-fm-sample-solutions.pdf; SOA Exam FM Sample Solutions (rev. Aug 2026), Q 390, solutions PDF pp.103-104, sha256:ae4ec6082b43944a0c44cefaf02cdc24cf2e011dcd57366ea5f9cb32d3323f69 — https://www.soa.org/globalassets/assets/files/edu/2018/2018-10-exam-fm-sample-solutions.pdf; SOA study note FM-24-17, Alps, Using Duration and Convexity to Approximate Change in Present Value (2017), pp.5-8, sha256:530436d4707ecadba3a7bef6e1a9661b8d9e9bb173486edfb6924bc4a4992040 — https://www.soa.org/globalassets/assets/Files/Edu/2017/fm-duration-convexity-present-value.pdf; Finan, A Basic Course in the Theory of Interest and Derivatives Markets, pp.479-480, sha256:41664968f8b6dcf60e4af92ed71bad63eda94dded40bc63e619fd3c2755efa93 — https://departments.central.edu/actsci/files/2011/08/Exam_FM_Study_GuideFinan.pdf; SOA Exam FM Sample Solutions (rev. Aug 2026), Q 147, p.40; Q 432, p.112, sha256:156a906e6f00cff0091d214d132c6a6fcb3346331a3debbfa047daeefcc0fe5d — https://www.soa.org/globalassets/assets/files/edu/2018/2018-10-exam-fm-sample-solutions.pdf

## [F-002/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-11T14:24Z/c01c
- date: 2026-12-11
- resolves: F-002
- status: resolved
- note: Now: frequent rebalancing is needed, more than for a cash-flow-matched portfolio (Finan p.480 (d), SOA Q432).

## [F-003/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-11T14:24Z/c01c
- date: 2026-12-11
- resolves: F-003
- status: resolved
- note: Added: asset duration and convexity are the averages of each asset's, weighted by the amount invested, linked to Portfolio.

## [C-004] Finan's citation moved to the author's own copy
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-26T00:21Z/c8b2
- date: 2026-12-26
- locus: sources
- note: The citations of Finan's A Basic Course in the Theory of Interest and Derivatives Markets linked to a copy on Central College's site. They now link to the file as its author posted it at faculty.atu.edu/mfinan (Internet Archive capture of 15 May 2011, https://web.archive.org/web/20110515191344/http://faculty.atu.edu/mfinan/actuarieshall/mainf.pdf). The two files are the same bytes (sha256:41664968f8b6dcf60e4af92ed71bad63eda94dded40bc63e619fd3c2755efa93, the edition of February 27, 2011), so the page numbers and earlier checks stand. Nothing else was checked.
