---
target: Concepts/Amortization of Premium.md
created: 2026-09-28
---

## [F-001] Premium described as excess of price over face value, not redemption value
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-09-28T14:47Z/aa33
- date: 2026-09-28
- severity: minor
- status: open
- locus: opening paragraph, line 14
- claim: '…gradual reduction of a bond premium (excess of price over [[Face Value]])… (price P > C, the [[Face Value]]/redemption value)…'
- evidence: SOA S421 (solutions PDF p.110): 'The definition of "purchased at premium" is P > C; purchase price greater than redemption value' — Q421 (questions PDF p.178) is built on separating face amount from redemption value. FIN §44 p.396: premium = P − C = C(g − i)a_n, arising when g = Fr/C exceeds i. Comparing price with face value, and coupon rate with yield, gives the same answer only when C = F — FM's default (NOTE p.2 'Unless otherwise stated … the redemption value of a bond is equal to the face amount'), but they differ in SOA Q138 (questions PDF p.58: face 7500; redemption value 7660.15 per S138, solutions PDF p.38) and Q139 (questions PDF p.59: face 3000, redemption 2800). The page's own formula (Fr − Cj)v^{n−t+1} and its C = F example are correct.
- source_rank: 1
- proposed_action: Maintainer: describe the premium as P − C (excess over the redemption value) and stop equating face value with redemption value; C = F is only the FM default.
- applied: false
- fingerprint: b9ff192613c7

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-09-28T14:47Z/aa33
- date: 2026-09-28
- status_set: verified
- confidence: medium
- checks_run: Formula (Fr − Cj)v^{n−t+1} vs SOA S326 p.86 (image read) and FIN p.397 P_t = C(g − i)v^{n−t+1}; SOA Q138/S138 use 'amount for amortization of premium' as the drop in book value between coupons, consistent; book value falls to C (FIN p.396). Example recomputed in one python script (work/c-bonds.py): P = 1041.0020, I_1 = 72.8701, amortized 7.1299 (= (80 − 70)v^5 cross-check), BV_1 = 1033.8721 — page's 1041.00 / 72.87 / 7.13 / 1033.87 all correct. `\$$1041.00$` is the vault's escaped-dollar pattern that vaultMath.ts handles. Links and figure resolve. Open minor F-001 (premium measured against face value in the prose). Example is the vault's own, so medium.
- sources_checked: SOA Financial Mathematics Exam syllabus, December 2026, Topic 4 Bonds (15-25%), learning outcome a)-b), PDF p.4, sha256:b4189b65d60ab3c9250a8bf5ed48a28a8365c92ab7d673aba25d50ee339edb39 — https://www.soa.org/globalassets/assets/files/edu/2026/fall/syllabi/2026-12-exam-fm-syllabus.pdf; SOA Exam FM Sample Solutions (rev. Aug 2026), Q 326, solutions PDF p.86, sha256:ae4ec6082b43944a0c44cefaf02cdc24cf2e011dcd57366ea5f9cb32d3323f69 — https://www.soa.org/globalassets/assets/files/edu/2018/2018-10-exam-fm-sample-solutions.pdf; SOA Exam FM Sample Questions (rev. Aug 2026), Q 138, questions PDF p.58, sha256:d20b5cf2b78cb4cddb3dc556e0df62c40b7d510b7941b546809cc58c4b71a069 — https://www.soa.org/globalassets/assets/files/edu/2018/2018-10-exam-fm-sample-questions.pdf; SOA Exam FM Sample Solutions (rev. Aug 2026), Q 138, solutions PDF p.38, sha256:ae4ec6082b43944a0c44cefaf02cdc24cf2e011dcd57366ea5f9cb32d3323f69 — https://www.soa.org/globalassets/assets/files/edu/2018/2018-10-exam-fm-sample-solutions.pdf; SOA Exam FM Sample Solutions (rev. Aug 2026), Q 421, solutions PDF p.110, sha256:ae4ec6082b43944a0c44cefaf02cdc24cf2e011dcd57366ea5f9cb32d3323f69 — https://www.soa.org/globalassets/assets/files/edu/2018/2018-10-exam-fm-sample-solutions.pdf; SOA Exam FM Sample Solutions (rev. Aug 2026), Q 7, solutions PDF p.5, sha256:ae4ec6082b43944a0c44cefaf02cdc24cf2e011dcd57366ea5f9cb32d3323f69 — https://www.soa.org/globalassets/assets/files/edu/2018/2018-10-exam-fm-sample-solutions.pdf; Finan, A Basic Course in the Theory of Interest and Derivatives Markets (Arkansas Tech, 2009), §44 Amortization of Premium or Discount, PDF p.396-397, sha256:41664968f8b6dcf60e4af92ed71bad63eda94dded40bc63e619fd3c2755efa93 — https://departments.central.edu/actsci/files/2011/08/Exam_FM_Study_GuideFinan.pdf; SOA, Notation and terminology used for Exam FM (rev. Dec 2025), PDF p.2, sha256:f6cfa778c3c08d8118ff41f1cda86eda553cf5542b73ade914082fa55a292a0c — https://www.soa.org/globalassets/assets/Files/Edu/2019/exam-fm-notation-terminology2.pdf

## [F-001/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-09-29T19:42Z/d7d3
- date: 2026-09-29
- resolves: F-001
- status: resolved
- note: Rewrote the opening: amortization of premium is the write-down of a premium bond's book value from P to the redemption value C; a bond is at a premium when P > C and the premium is P − C (SOA S421 p.110; FIN §44 p.396-397). Face value is no longer equated with redemption value — the page says C = F only unless a question says otherwise (NOTE p.2) and that the premium is always measured against C. The example now says the bond is redeemable at par (its numbers assume C = F). Formula (Fr − Cj)v^{n−t+1} unchanged (already correct per S326 and FIN p.397).

## [C-002] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-09-29T19:42Z/d7d3
- date: 2026-09-29
- status_set: verified
- confidence: medium
- checks_run: New version re-read. Definition (book value written down from P to C; premium P − C when P > C) vs SOA S421 p.110 and FIN p.396-397; C = F only as default vs NOTE p.2. Formula (Fr − Cj)v^{n−t+1} vs FIN p.397 (P_t = C(g − i)v^{n−t+1}) and SOA S326 pp.86-87; Q138/S138 use 'amount for amortization of premium' as the drop in book value, consistent. Example recomputed in python: P = 1041.001974, I_1 = 0.07P = 72.870138, amortized 7.129862 (= (80 − 70)v^5 = 7.129862), BV_1 = 1033.872113 → 1041.00 / 72.87 / 7.13 / 1033.87 as printed. Links resolve (Premium, Book Value, Redemption Value, Face Value); figure exists; validate_links.py --studiable clean. Example is the vault's own, so medium.
- sources_checked: SOA Exam FM Sample Solutions (rev. Aug 2026), Q 421, solutions PDF p.110, sha256:ae4ec6082b43944a0c44cefaf02cdc24cf2e011dcd57366ea5f9cb32d3323f69 — https://www.soa.org/globalassets/assets/files/edu/2018/2018-10-exam-fm-sample-solutions.pdf; SOA Exam FM Sample Solutions (rev. Aug 2026), Q 326, solutions PDF pp.86-87, sha256:ae4ec6082b43944a0c44cefaf02cdc24cf2e011dcd57366ea5f9cb32d3323f69 — https://www.soa.org/globalassets/assets/files/edu/2018/2018-10-exam-fm-sample-solutions.pdf; SOA Exam FM Sample Questions (rev. Aug 2026), Q 138, questions PDF pp.58-59, sha256:d20b5cf2b78cb4cddb3dc556e0df62c40b7d510b7941b546809cc58c4b71a069 — https://www.soa.org/globalassets/assets/files/edu/2018/2018-10-exam-fm-sample-questions.pdf; SOA Exam FM Sample Solutions (rev. Aug 2026), Q 138, solutions PDF p.38, sha256:ae4ec6082b43944a0c44cefaf02cdc24cf2e011dcd57366ea5f9cb32d3323f69 — https://www.soa.org/globalassets/assets/files/edu/2018/2018-10-exam-fm-sample-solutions.pdf; SOA, Notation and terminology used for Exam FM, p.2, sha256:f6cfa778c3c08d8118ff41f1cda86eda553cf5542b73ade914082fa55a292a0c — https://www.soa.org/globalassets/assets/Files/Edu/2019/exam-fm-notation-terminology2.pdf; Finan, A Basic Course in the Theory of Interest and Derivatives Markets, p.396-397, sha256:41664968f8b6dcf60e4af92ed71bad63eda94dded40bc63e619fd3c2755efa93 — https://departments.central.edu/actsci/files/2011/08/Exam_FM_Study_GuideFinan.pdf

## [F-002] Closed-form box unintroduced; total over t coupons not tied to the first amount
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-11T14:20Z/d67b
- date: 2026-12-11
- severity: minor
- status: open
- locus: opening formulas; section on several coupons
- claim: The second formula box followed the first with no sentence ending in 'is', and the bullets explaining BV_{t-1} sat under the wrong box; the sum over the first t coupons was boxed without saying it is the first coupon's amount times s_t, the form requirements fm-437:r2 and fm-453:r3 rely on.
- evidence: Finan, A Basic Course in the Theory of Interest and Derivatives Markets, §44, PDF p.397: P_t = C(g-i)v^(n-t+1), B_t = B_0 - sum P_k
- proposed_action: Introduce the second box with its own sentence, put each bullet under its box, and state the total as the first coupon's amount (sign per page) v^n times s_t.
- applied: true
- fingerprint: b4cd467a1515

## [C-003] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-11T14:20Z/d67b
- date: 2026-12-11
- status_set: verified
- confidence: medium
- checks_run: P_t = C(g-i)v^(n-t+1), premium formula (Finan pp.396-397); recomputed Finan Ex 44.2 schedule (BV_3 1,009.43 exact vs Finan's rounded 1,009.44), 4.44, 12.83; fixed box intro and first-amount x s_t wording.
- sources_checked: SOA Exam FM Sample Solutions (rev. Aug 2026), Q 421, solutions PDF p.110, sha256:ae4ec6082b43944a0c44cefaf02cdc24cf2e011dcd57366ea5f9cb32d3323f69 — https://www.soa.org/globalassets/assets/files/edu/2018/2018-10-exam-fm-sample-solutions.pdf; SOA Exam FM Sample Solutions (rev. Aug 2026), Q 326, solutions PDF pp.86-87, sha256:ae4ec6082b43944a0c44cefaf02cdc24cf2e011dcd57366ea5f9cb32d3323f69 — https://www.soa.org/globalassets/assets/files/edu/2018/2018-10-exam-fm-sample-solutions.pdf; SOA Exam FM Sample Questions (rev. Aug 2026), Q 138, questions PDF pp.58-59, sha256:d20b5cf2b78cb4cddb3dc556e0df62c40b7d510b7941b546809cc58c4b71a069 — https://www.soa.org/globalassets/assets/files/edu/2018/2018-10-exam-fm-sample-questions.pdf; SOA Exam FM Sample Solutions (rev. Aug 2026), Q 138, solutions PDF p.38, sha256:ae4ec6082b43944a0c44cefaf02cdc24cf2e011dcd57366ea5f9cb32d3323f69 — https://www.soa.org/globalassets/assets/files/edu/2018/2018-10-exam-fm-sample-solutions.pdf; SOA, Notation and terminology used for Exam FM, p.2, sha256:f6cfa778c3c08d8118ff41f1cda86eda553cf5542b73ade914082fa55a292a0c — https://www.soa.org/globalassets/assets/Files/Edu/2019/exam-fm-notation-terminology2.pdf; Finan, A Basic Course in the Theory of Interest and Derivatives Markets, p.396-397, sha256:41664968f8b6dcf60e4af92ed71bad63eda94dded40bc63e619fd3c2755efa93 — https://departments.central.edu/actsci/files/2011/08/Exam_FM_Study_GuideFinan.pdf; SOA, Notation and terminology used for Exam FM, pp.1-2, sha256:f6cfa778c3c08d8118ff41f1cda86eda553cf5542b73ade914082fa55a292a0c — https://www.soa.org/globalassets/assets/Files/Edu/2019/exam-fm-notation-terminology2.pdf; Finan, A Basic Course in the Theory of Interest and Derivatives Markets, §42-44, PDF pp.380-386, 396-399, sha256:41664968f8b6dcf60e4af92ed71bad63eda94dded40bc63e619fd3c2755efa93 — https://departments.central.edu/actsci/files/2011/08/Exam_FM_Study_GuideFinan.pdf

## [F-002/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-11T14:20Z/d67b
- date: 2026-12-11
- resolves: F-002
- status: resolved
- note: Applied this run: second box introduced with its own sentence, bullets under their boxes, total stated as the first coupon's amount (Fr - Ci)v^n times s_t (Finan p.397).

## [C-004] Finan's citation moved to the author's own copy
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-26T00:21Z/c8b2
- date: 2026-12-26
- locus: sources
- note: The citations of Finan's A Basic Course in the Theory of Interest and Derivatives Markets linked to a copy on Central College's site. They now link to the file as its author posted it at faculty.atu.edu/mfinan (Internet Archive capture of 15 May 2011, https://web.archive.org/web/20110515191344/http://faculty.atu.edu/mfinan/actuarieshall/mainf.pdf). The two files are the same bytes (sha256:41664968f8b6dcf60e4af92ed71bad63eda94dded40bc63e619fd3c2755efa93, the edition of February 27, 2011), so the page numbers and earlier checks stand. Nothing else was checked.
