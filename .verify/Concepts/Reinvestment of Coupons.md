---
target: Concepts/Reinvestment of Coupons.md
created: 2026-09-28
---

## [F-001] Example's realized yield rests on a price the question never gives
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-09-28T14:47Z/aa33
- date: 2026-09-28
- severity: minor
- status: open
- locus: example 'Accumulated Value with Coupon Reinvestment', question and answer
- claim: Question: '…4-year bond pays 7% annual coupons and is redeemed at par. Coupons are reinvested at 4% per year. Find the total accumulated value … and the realized annual yield.' Answer: 'The bond was priced at par so P = $1,000.'
- evidence: The question gives the redemption value (par) but no purchase price or purchase yield, and the realized yield from P(1 + r)^4 = AV cannot be found without P — in SOA S427 (solutions PDF p.111) the price is an input: P(1.0518)^18 = 420·s_18|0.057 + 7500. 'Redeemed at par' and 'priced at par' are different facts; the answer supplies the second as though it were given.
- source_rank: 1
- proposed_action: Maintainer: state the purchase price (or the 7% yield it was bought at) in the question.
- applied: false
- fingerprint: 820bcda0aa15

## [F-002] Realized yield truncated: 6.72%, not 6.71%
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-09-28T14:47Z/aa33
- date: 2026-09-28
- severity: minor
- status: open
- locus: example answer, last lines
- claim: '70 × 4.2465 = 297.26 … $1,297.26 … r = 1.29726^{1/4} − 1 ≈ 6.71%'
- evidence: Recomputed: s_4|4% = 4.246464, 70s = 297.2525 → 297.25, AV = 1297.2525; (1.2972525)^{1/4} − 1 = 0.067225 → 6.72% (from the page's own 1.29726: 0.067227 → 6.72%).
- source_rank: 5
- proposed_action: Show 297.25, AV = 1,297.25 and r ≈ 6.72%.
- applied: false
- fingerprint: ee52ce2e707d

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-09-28T14:47Z/aa33
- date: 2026-09-28
- status_set: verified
- confidence: medium
- checks_run: AV = Fr·s_n at the reinvestment rate + C vs SOA S427 p.111 (image read: '420 s_18|0.057 = 12,617.50', 'P(1.0518)^18 = 12,617.50 + 7,500'); syllabus term 'accumulated value with reinvestment of coupons' (SYL 4a-b). r_i = j ⇒ AV = P(1+j)^n checked algebraically and numerically (recomputed in one python script (work/c-bonds.py): 1310.7960 both sides at 7%); r_i < j ⇒ lower AV and realized return (monotone in r_i). Example: F-001 (price not given), F-002 (6.72%). [[Yield Rate]], [[Reinvestment Risk]] resolve; figure exists. Example is the vault's own, so medium.
- sources_checked: SOA Financial Mathematics Exam syllabus, December 2026, Topic 4 Bonds (15-25%), learning outcome a)-b), PDF p.4, sha256:b4189b65d60ab3c9250a8bf5ed48a28a8365c92ab7d673aba25d50ee339edb39 — https://www.soa.org/globalassets/assets/files/edu/2026/fall/syllabi/2026-12-exam-fm-syllabus.pdf; SOA Exam FM Sample Questions (rev. Aug 2026), Q 427, questions PDF p.181, sha256:d20b5cf2b78cb4cddb3dc556e0df62c40b7d510b7941b546809cc58c4b71a069 — https://www.soa.org/globalassets/assets/files/edu/2018/2018-10-exam-fm-sample-questions.pdf; SOA Exam FM Sample Solutions (rev. Aug 2026), Q 427, solutions PDF p.111, sha256:ae4ec6082b43944a0c44cefaf02cdc24cf2e011dcd57366ea5f9cb32d3323f69 — https://www.soa.org/globalassets/assets/files/edu/2018/2018-10-exam-fm-sample-solutions.pdf

## [F-001/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-09-29T19:42Z/d7d3
- date: 2026-09-29
- resolves: F-001
- status: resolved
- note: The question now gives the price: 'It is bought at par, for $1,000 (a 7% yield).' The answer uses that given P rather than inferring it from the redemption value, as SOA S427 p.111 does (P is an input to P(1.0518)^18 = 420 s_18|0.057 + 7500). The closing sentence now compares the realized yield with the 7% purchase yield instead of the coupon rate.

## [F-002/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-09-29T19:42Z/d7d3
- date: 2026-09-29
- resolves: F-002
- status: resolved
- note: Recomputed in python and corrected: (1.04)^4 = 1.16985856, s_4|4% = 4.246464, 70s = 297.25248 → 297.25, AV = 1297.25, (1.29725)^{1/4} − 1 = 0.067225 → 6.72% (exact AV 1297.25248 gives 0.0672253, also 6.72%).

## [C-002] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-09-29T19:42Z/d7d3
- date: 2026-09-29
- status_set: verified
- confidence: medium
- checks_run: New version re-read. AV = Fr s_n at the reinvestment rate + C and the realized yield from P(1 + r)^n = AV vs SOA S427 p.111 (420 s_18|0.057 + 7500 = P(1.0518)^18); the syllabus term 'accumulated value with reinvestment of coupons' vs SYL p.4. r_i = j ⇒ AV = P(1+j)^n for a bond bought at yield j: python at 7% on the example bond, 70 s_4|7% + 1000 = 1310.79601 = 1000(1.07)^4. Example recomputed in python: (1.04)^4 = 1.16985856, s_4|4% = 4.246464, 70s = 297.252480, AV = 1297.252480, realized yield (AV/1000)^{1/4} − 1 = 0.0672253 → 6.72%; from the printed 1.29725, 0.0672248 → 6.72%. Price now given in the question (F-001). Links and figure resolve; validate_links.py --studiable clean. Example is the vault's own, so medium.
- sources_checked: SOA Exam FM Sample Questions (rev. Aug 2026), Q 427, questions PDF p.181, sha256:d20b5cf2b78cb4cddb3dc556e0df62c40b7d510b7941b546809cc58c4b71a069 — https://www.soa.org/globalassets/assets/files/edu/2018/2018-10-exam-fm-sample-questions.pdf; SOA Exam FM Sample Solutions (rev. Aug 2026), Q 427, solutions PDF p.111, sha256:ae4ec6082b43944a0c44cefaf02cdc24cf2e011dcd57366ea5f9cb32d3323f69 — https://www.soa.org/globalassets/assets/files/edu/2018/2018-10-exam-fm-sample-solutions.pdf; SOA Financial Mathematics Exam syllabus, December 2026, p.4, sha256:b4189b65d60ab3c9250a8bf5ed48a28a8365c92ab7d673aba25d50ee339edb39 — https://www.soa.org/globalassets/assets/files/edu/2026/fall/syllabi/2026-12-exam-fm-syllabus.pdf

## [C-003] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-11T14:20Z/d67b
- date: 2026-12-11
- status_set: verified
- confidence: medium
- checks_run: P(1+i')^n = Fr s_n|j + C (Finan p.417), loan reinvestment (Finan pp.292-295); recomputed Ex 46.4 (207.48, 2.30535, 4.265%, 8.53%), exact yield 9.58% conv. semi, loan 639.13, 4,458.17, 6.82%; requirements read.
- sources_checked: SOA Exam FM Sample Questions (rev. Aug 2026), Q 427, questions PDF p.181, sha256:d20b5cf2b78cb4cddb3dc556e0df62c40b7d510b7941b546809cc58c4b71a069 — https://www.soa.org/globalassets/assets/files/edu/2018/2018-10-exam-fm-sample-questions.pdf; SOA Exam FM Sample Solutions (rev. Aug 2026), Q 427, solutions PDF p.111, sha256:ae4ec6082b43944a0c44cefaf02cdc24cf2e011dcd57366ea5f9cb32d3323f69 — https://www.soa.org/globalassets/assets/files/edu/2018/2018-10-exam-fm-sample-solutions.pdf; SOA Financial Mathematics Exam syllabus, December 2026, p.4, sha256:b4189b65d60ab3c9250a8bf5ed48a28a8365c92ab7d673aba25d50ee339edb39 — https://www.soa.org/globalassets/assets/files/edu/2026/fall/syllabi/2026-12-exam-fm-syllabus.pdf; SOA, Notation and terminology used for Exam FM, pp.1-2, sha256:f6cfa778c3c08d8118ff41f1cda86eda553cf5542b73ade914082fa55a292a0c — https://www.soa.org/globalassets/assets/Files/Edu/2019/exam-fm-notation-terminology2.pdf; Finan, A Basic Course in the Theory of Interest and Derivatives Markets, §42-44, PDF pp.380-386, 396-399, sha256:41664968f8b6dcf60e4af92ed71bad63eda94dded40bc63e619fd3c2755efa93 — https://departments.central.edu/actsci/files/2011/08/Exam_FM_Study_GuideFinan.pdf; Finan, A Basic Course in the Theory of Interest and Derivatives Markets, §32, PDF pp.292-295; §46, PDF p.417, sha256:41664968f8b6dcf60e4af92ed71bad63eda94dded40bc63e619fd3c2755efa93 — https://departments.central.edu/actsci/files/2011/08/Exam_FM_Study_GuideFinan.pdf

## [C-004] Finan's citation moved to the author's own copy
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-26T00:21Z/c8b2
- date: 2026-12-26
- locus: sources
- note: The citations of Finan's A Basic Course in the Theory of Interest and Derivatives Markets linked to a copy on Central College's site. They now link to the file as its author posted it at faculty.atu.edu/mfinan (Internet Archive capture of 15 May 2011, https://web.archive.org/web/20110515191344/http://faculty.atu.edu/mfinan/actuarieshall/mainf.pdf). The two files are the same bytes (sha256:41664968f8b6dcf60e4af92ed71bad63eda94dded40bc63e619fd3c2755efa93, the edition of February 27, 2011), so the page numbers and earlier checks stand. Nothing else was checked.
