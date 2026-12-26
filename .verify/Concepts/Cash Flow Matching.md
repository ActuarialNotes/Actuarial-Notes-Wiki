---
target: Concepts/Cash Flow Matching.md
created: 2026-09-28
---

## [F-001] 'Excess carries forward' contradicts the exact-matching definition and SOA's method
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-09-28T14:47Z/aa33
- date: 2026-09-28
- severity: minor
- status: open
- locus: fourth bullet
- claim: 'Any asset cash flow exceeding the liability at a given date carries forward as an offset to the next liability.'
- evidence: The page's own definition says asset cash flows 'exactly equal liability cash flows at every future date' with no reinvestment risk; an excess carried forward must be reinvested, the risk Finan §56 p.489 (item 2) says exact matching avoids. SOA's worked method runs the other way: S37 (solutions PDF p.12), S192 (p.49) and S346 (p.92) fund the latest liability first and subtract that bond's coupons from the *earlier* liabilities. (SOA Q39, questions p.19, does add reinvestment at a stated forward rate, so the sentence is not wrong in every setting — hence minor.)
- source_rank: 1
- proposed_action: Maintainer: replace with SOA's rule (coupons of the bonds bought for later liabilities reduce the amount needed for earlier ones) or delete the bullet.
- applied: false
- fingerprint: ba9110d50582

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-09-28T14:47Z/aa33
- date: 2026-09-28
- status_set: verified
- confidence: medium
- checks_run: 'Dedication' vs Finan §56 p.489 ('dedication or absolute matching') ✓; eliminates price and reinvestment risk vs Finan p.489 ('full protection against any movement in interest rates') ✓; Redington only small parallel shifts vs S333 I and S432 (E) ✓; needs no rebalancing vs S432 (B: Redington 'requires more rebalancing' than cash-flow matching) and Finan p.480 (d) ✓; more expensive / less flexible vs Finan p.489 item 3 and S147 ✓; backwards construction vs S37, S192, S346 ✓; excess-carried-forward bullet → F-001 (minor). Example: face 10,000 two-year and 5,000 one-year zeros exactly match (cf. S157 statement I, p.41); cost formula with spot rates ✓. Links ([[Price Risk]], [[Reinvestment Risk]], [[Redington Immunization]]) resolve; no figure. Medium: example is the vault's own; some claims rest on Finan (rank 3).
- sources_checked: Finan, A Basic Course in the Theory of Interest and Derivatives Markets (Arkansas Tech, 2009), §56 Full Immunization and Dedication, PDF p.489, sha256:41664968f8b6dcf60e4af92ed71bad63eda94dded40bc63e619fd3c2755efa93 — https://departments.central.edu/actsci/files/2011/08/Exam_FM_Study_GuideFinan.pdf; Finan, A Basic Course in the Theory of Interest and Derivatives Markets (Arkansas Tech, 2009), §55 Redington Immunization and Convexity, PDF p.480, sha256:41664968f8b6dcf60e4af92ed71bad63eda94dded40bc63e619fd3c2755efa93 — https://departments.central.edu/actsci/files/2011/08/Exam_FM_Study_GuideFinan.pdf; SOA Exam FM Sample Solutions (rev. Aug 2026), Q 147, solutions PDF p.40, sha256:ae4ec6082b43944a0c44cefaf02cdc24cf2e011dcd57366ea5f9cb32d3323f69 — https://www.soa.org/globalassets/assets/files/edu/2018/2018-10-exam-fm-sample-solutions.pdf; SOA Exam FM Sample Solutions (rev. Aug 2026), Q 432, solutions PDF p.112, sha256:ae4ec6082b43944a0c44cefaf02cdc24cf2e011dcd57366ea5f9cb32d3323f69 — https://www.soa.org/globalassets/assets/files/edu/2018/2018-10-exam-fm-sample-solutions.pdf; SOA Exam FM Sample Solutions (rev. Aug 2026), Q 333, solutions PDF p.88, sha256:ae4ec6082b43944a0c44cefaf02cdc24cf2e011dcd57366ea5f9cb32d3323f69 — https://www.soa.org/globalassets/assets/files/edu/2018/2018-10-exam-fm-sample-solutions.pdf; SOA Exam FM Sample Solutions (rev. Aug 2026), Q 37, solutions PDF p.12, sha256:ae4ec6082b43944a0c44cefaf02cdc24cf2e011dcd57366ea5f9cb32d3323f69 — https://www.soa.org/globalassets/assets/files/edu/2018/2018-10-exam-fm-sample-solutions.pdf; SOA Exam FM Sample Solutions (rev. Aug 2026), Q 192, solutions PDF p.49, sha256:ae4ec6082b43944a0c44cefaf02cdc24cf2e011dcd57366ea5f9cb32d3323f69 — https://www.soa.org/globalassets/assets/files/edu/2018/2018-10-exam-fm-sample-solutions.pdf; SOA Exam FM Sample Solutions (rev. Aug 2026), Q 346, solutions PDF p.92, sha256:ae4ec6082b43944a0c44cefaf02cdc24cf2e011dcd57366ea5f9cb32d3323f69 — https://www.soa.org/globalassets/assets/files/edu/2018/2018-10-exam-fm-sample-solutions.pdf; SOA Exam FM Sample Solutions (rev. Aug 2026), Q 157, solutions PDF p.41, sha256:ae4ec6082b43944a0c44cefaf02cdc24cf2e011dcd57366ea5f9cb32d3323f69 — https://www.soa.org/globalassets/assets/files/edu/2018/2018-10-exam-fm-sample-solutions.pdf; SOA Exam FM Sample Questions (rev. Aug 2026), Q 39, questions PDF p.19, sha256:d20b5cf2b78cb4cddb3dc556e0df62c40b7d510b7941b546809cc58c4b71a069 — https://www.soa.org/globalassets/assets/files/edu/2018/2018-10-exam-fm-sample-questions.pdf; SOA Financial Mathematics Exam syllabus, December 2026, Topic 5 General Cash Flows, Portfolios, and Asset Liability Management (20-30%), learning outcomes a)-c), PDF p.5, sha256:b4189b65d60ab3c9250a8bf5ed48a28a8365c92ab7d673aba25d50ee339edb39 — https://www.soa.org/globalassets/assets/files/edu/2026/fall/syllabi/2026-12-exam-fm-syllabus.pdf

## [F-001/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-09-29T19:42Z/d7d3
- date: 2026-09-29
- resolves: F-001
- status: resolved
- note: The 'excess carries forward' bullet is replaced with SOA's rule: coupons from a bond bought for a later liability arrive on earlier dates and reduce the amount still to be funded there (SOA S37 p.12, S192 p.49, S346 p.92, each funding the latest liability first and netting its coupons from the earlier ones). A second worked example, 'Matching with a Coupon Bond', shows the rule: 1.05F = 2,000 so F = 1,904.76, coupon 95.24 at time 1, zero-coupon face 904.76 (python).

## [C-002] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-09-29T19:42Z/d7d3
- date: 2026-09-29
- status_set: verified
- confidence: medium
- checks_run: Dedication / exact matching with full protection against rate movements vs Finan p.489 ✓; no rebalancing vs Redington's periodic rebalancing vs S432 (B false: Redington requires more rebalancing) ✓; fewer choices / lower yield vs S147 (B) and Finan p.489 item 3 ✓; backward construction and coupon netting vs S37, S192, S346 ✓ (replaces the carry-forward bullet); example 1: zero-coupon faces 10,000 and 5,000 match exactly, cost with spot rates ✓; example 2 recomputed: F = 2000/1.05 = 1,904.76, coupon 95.24, zero face 904.76 ✓; links resolve. Medium: examples are the vault's own.
- sources_checked: SOA Exam FM Sample Solutions (rev. Aug 2026), Q 37, solutions PDF p.12, sha256:ae4ec6082b43944a0c44cefaf02cdc24cf2e011dcd57366ea5f9cb32d3323f69 — https://www.soa.org/globalassets/assets/files/edu/2018/2018-10-exam-fm-sample-solutions.pdf; SOA Exam FM Sample Solutions (rev. Aug 2026), Q 192, solutions PDF p.49, sha256:ae4ec6082b43944a0c44cefaf02cdc24cf2e011dcd57366ea5f9cb32d3323f69 — https://www.soa.org/globalassets/assets/files/edu/2018/2018-10-exam-fm-sample-solutions.pdf; SOA Exam FM Sample Solutions (rev. Aug 2026), Q 346, solutions PDF p.92, sha256:ae4ec6082b43944a0c44cefaf02cdc24cf2e011dcd57366ea5f9cb32d3323f69 — https://www.soa.org/globalassets/assets/files/edu/2018/2018-10-exam-fm-sample-solutions.pdf; SOA Exam FM Sample Solutions (rev. Aug 2026), Q 432, solutions PDF pp.112-113, sha256:ae4ec6082b43944a0c44cefaf02cdc24cf2e011dcd57366ea5f9cb32d3323f69 — https://www.soa.org/globalassets/assets/files/edu/2018/2018-10-exam-fm-sample-solutions.pdf; SOA Exam FM Sample Solutions (rev. Aug 2026), Q 147, solutions PDF p.40, sha256:ae4ec6082b43944a0c44cefaf02cdc24cf2e011dcd57366ea5f9cb32d3323f69 — https://www.soa.org/globalassets/assets/files/edu/2018/2018-10-exam-fm-sample-solutions.pdf; Finan, A Basic Course in the Theory of Interest and Derivatives Markets, pp.489-490, sha256:41664968f8b6dcf60e4af92ed71bad63eda94dded40bc63e619fd3c2755efa93 — https://departments.central.edu/actsci/files/2011/08/Exam_FM_Study_GuideFinan.pdf

## [F-002] Redington and rebalancing comparisons stated beyond the sources
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-11T14:24Z/c01c
- date: 2026-12-11
- severity: minor
- status: open
- locus: Cash flow matching and immunization; opening paragraph
- claim: 'cash flow matching restricts the choice to far fewer' and 'a matched one does not need to be [rebalanced]' / 'needs no rebalancing'.
- evidence: SOA Exam FM Sample Solutions Q147 p.40: 'Cash-flow matching limits the number of investment choices available to the portfolio manager to a subset of the choices available for immunization'; Q432 p.112 (B): Redington 'Requires more rebalancing' than cash-flow matched; Finan p.489: dedication gives 'full protection against any movement in interest rates'
- proposed_action: Say exactly that: a subset of the choices; Redington requires more rebalancing; full protection against any movement in rates. No claim that the strict convexity condition holds.
- applied: true
- fingerprint: c87b1d6d670f

## [F-003] Two requirements not taught: over-paying assets and netting a matched liability
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-11T14:24Z/c01c
- date: 2026-12-11
- severity: major
- status: open
- locus: opening paragraph; Cash flow matching and immunization
- claim: Page did not say an asset paying when the liabilities are already met cannot be in an exact match (fm-148:r4), nor that an asset paying on a liability date is netted from it before immunizing the rest (fm-304:r3).
- evidence: Finan p.489 (cash inflow exactly matches outflow); SOA Exam FM Sample Solutions Q148 p.40 (feasible combinations only); Q304 p.79 (Asset Y's 250,000 applied to reduce the liability to 500,000, the rest immunized)
- proposed_action: Add a sentence for each.
- applied: true
- fingerprint: ed3aefdf1b6b

## [C-003] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-11T14:24Z/c01c
- date: 2026-12-11
- status_set: verified
- confidence: medium
- checks_run: Recomputed 4,644.17; faces 5,660.38, 7,365.75, 4,365.75 and 634.25; Redington and rebalancing comparisons now say exactly what SOA Q147 and Q432 say; Finan pp.489-490.
- sources_checked: SOA Exam FM Sample Solutions (rev. Aug 2026), Q 37, solutions PDF p.12, sha256:ae4ec6082b43944a0c44cefaf02cdc24cf2e011dcd57366ea5f9cb32d3323f69 — https://www.soa.org/globalassets/assets/files/edu/2018/2018-10-exam-fm-sample-solutions.pdf; SOA Exam FM Sample Solutions (rev. Aug 2026), Q 192, solutions PDF p.49, sha256:ae4ec6082b43944a0c44cefaf02cdc24cf2e011dcd57366ea5f9cb32d3323f69 — https://www.soa.org/globalassets/assets/files/edu/2018/2018-10-exam-fm-sample-solutions.pdf; SOA Exam FM Sample Solutions (rev. Aug 2026), Q 346, solutions PDF p.92, sha256:ae4ec6082b43944a0c44cefaf02cdc24cf2e011dcd57366ea5f9cb32d3323f69 — https://www.soa.org/globalassets/assets/files/edu/2018/2018-10-exam-fm-sample-solutions.pdf; SOA Exam FM Sample Solutions (rev. Aug 2026), Q 432, solutions PDF pp.112-113, sha256:ae4ec6082b43944a0c44cefaf02cdc24cf2e011dcd57366ea5f9cb32d3323f69 — https://www.soa.org/globalassets/assets/files/edu/2018/2018-10-exam-fm-sample-solutions.pdf; SOA Exam FM Sample Solutions (rev. Aug 2026), Q 147, solutions PDF p.40, sha256:ae4ec6082b43944a0c44cefaf02cdc24cf2e011dcd57366ea5f9cb32d3323f69 — https://www.soa.org/globalassets/assets/files/edu/2018/2018-10-exam-fm-sample-solutions.pdf; Finan, A Basic Course in the Theory of Interest and Derivatives Markets, pp.489-490, sha256:41664968f8b6dcf60e4af92ed71bad63eda94dded40bc63e619fd3c2755efa93 — https://departments.central.edu/actsci/files/2011/08/Exam_FM_Study_GuideFinan.pdf; SOA Exam FM Sample Solutions (rev. Aug 2026), Q 147, p.40; Q 148, p.40; Q 304, p.79; Q 432, p.112, sha256:156a906e6f00cff0091d214d132c6a6fcb3346331a3debbfa047daeefcc0fe5d — https://www.soa.org/globalassets/assets/files/edu/2018/2018-10-exam-fm-sample-solutions.pdf

## [F-002/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-11T14:24Z/c01c
- date: 2026-12-11
- resolves: F-002
- status: resolved
- note: Now: full protection against any movement in interest rates (Finan p.489); matching limits the choices to a subset of those meeting Redington's conditions (SOA Q147); Redington requires more rebalancing than a matched portfolio (SOA Q432). No claim either way on the strict convexity condition.

## [F-003/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-11T14:24Z/c01c
- date: 2026-12-11
- resolves: F-003
- status: resolved
- note: Added both sentences (no asset paying when the liabilities are already met; net a same-date asset payment from the liability and immunize the rest, SOA Q304).

## [C-004] Finan's citation moved to the author's own copy
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-26T00:21Z/c8b2
- date: 2026-12-26
- locus: sources
- note: The citations of Finan's A Basic Course in the Theory of Interest and Derivatives Markets linked to a copy on Central College's site. They now link to the file as its author posted it at faculty.atu.edu/mfinan (Internet Archive capture of 15 May 2011, https://web.archive.org/web/20110515191344/http://faculty.atu.edu/mfinan/actuarieshall/mainf.pdf). The two files are the same bytes (sha256:41664968f8b6dcf60e4af92ed71bad63eda94dded40bc63e619fd3c2755efa93, the edition of February 27, 2011), so the page numbers and earlier checks stand. Nothing else was checked.
