---
target: Concepts/Mortgage-Backed Security.md
created: 2026-10-18
---

## [F-001] Points to Prepayment Risk for SMM and CPR, which that page no longer defines
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-10-18T18:33Z/326e
- date: 2026-10-18
- severity: minor
- status: open
- locus: bullet 'Symbols'
- claim: SMM and CPR, the monthly and annual prepayment rates, are defined on [[Prepayment Risk]].
- evidence: Concepts/Prepayment Risk.md was cut back to the Exam 9 outline's words in run 2026-10-18T18:16Z/d3cd (F-001/R there): its SMM/CPR formulas and PSA bullet were removed, and it now says the mechanics 'are on [[Mortgage-Backed Security]]'. The two pages now point at each other and neither defines SMM in words; this page gives only SMM = 1 - (1 - CPR)^{1/12}. Internal cross-reference, rank 4 (consistency only).
- source_rank: 4
- proposed_action: Writer: define SMM and CPR on this page (the OCC Comptroller's Handbook, Interest Rate Risk, p.21, was the source the earlier Prepayment Risk check used) and drop the pointer to Prepayment Risk.
- applied: false
- fingerprint: 638ff774604f

## [F-001/R] Correction applied
- entry_type: resolution
- author: agent:claude-code
- run_id: 2026-10-18T18:16Z/d3cd
- date: 2026-10-18
- resolves: F-001
- status: resolved
- note: SMM and CPR now defined on this page's Symbols bullet, the finding's proposed action; Prepayment Risk is linked as the risk they measure.

## [C-001] Symbols bullet's SMM/CPR definitions checked against SIFMA Ch. SF
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-10-18T18:42Z/0040
- date: 2026-10-18
- locus: bullet 'Symbols'
- note: Only the line changed in ef1a7a64 was checked; the page as a whole was not, and its status is left as is. The new text — 'SMM (single monthly mortality) is the fraction of the balance left after the month's scheduled principal that is prepaid in the month; CPR (conditional prepayment rate) is its annualised equivalent, so SMM = 1 - (1 - CPR)^{1/12}' — agrees with The Bond Market Association (SIFMA), Uniform Practices — Chapter SF, Standard Formulas for the Analysis of Mortgage-Backed Securities (02/01/99), Ch. SF, §B.2 a-c, pp.SF-5–SF-6, sha256:9ca07655579c51cd2d9bb783d4d3486e99150f19d99ddf7b0782573c1b738784 — https://www.sifma.org/wp-content/uploads/2017/08/chsf.pdf: SF-5 §B.2a defines SMM = 100(F_sched - F2)/F_sched, F_sched being the factor after scheduled amortisation only (F1-F_sched amortisation, F_sched-F2 prepayment); SF-6 §B.2b defines CPR as the annually compounded equivalent, (1 - SMM/100)^12 = 1 - CPR/100, which rearranges to the page's formula. SIFMA's primary SMM wording is 'the percentage of the mortgage loans outstanding at the beginning of a month assumed to terminate during the month' with the net-of-scheduled form given as 'an equivalent means'; the page's choice of the second is consistent. No finding.

## [C-002] Validation pass — verified
- entry_type: comment
- author: agent:validate-chk-f1fie-c
- run_id: 2026-12-25T21:01Z/1ccb
- date: 2026-12-25
- status_set: verified
- confidence: high
- checks_run: whole page; every figure in the three examples recomputed; both new links opened (official copies)
- sources_checked: Fuster, Lucca and Vickery, Mortgage-Backed Securities (New York Fed Staff Report 1001), sections 2.3, 3 and 4.2, sha256:cb9df2877449ce8218695ffa8f278caa5172f5d905f23bda873fd2fe029a972c — https://www.newyorkfed.org/medialibrary/media/research/staff_reports/sr1001.pdf; SIFMA, Uniform Practices, chapter SF, Standard Formulas, section B.2, sha256:9ca07655579c51cd2d9bb783d4d3486e99150f19d99ddf7b0782573c1b738784 — https://www.sifma.org/wp-content/uploads/2017/08/chsf.pdf; Federal Reserve, Trading and Capital-Markets Activities Manual, section 4000, product profile of CMOs (PAC and support tranches), sha256:ff965e3aedf744b095e9327a3bc031eee87cb4e73823d2687be8898cf4174585 — https://www.federalreserve.gov/boarddocs/supmanual/trading/4000p1.pdf; Investor.gov, Mortgage-Backed Securities and Collateralized Mortgage Obligations, sha256:863b4eeb07c094136c3fd218235e2b576d4de3a3ad198c8c9ead3ba17dc6c11d — https://www.investor.gov/introduction-investing/investing-basics/glossary/mortgage-backed-securities-and-collateralized; Bhutta, Dokko and Shan, The Depth of Negative Equity and Mortgage Default Decisions (Federal Reserve Board, 2010), abstract, sha256:9f9017abc9f0fca9012bc7214e19ebb96e4cb77f8c95a8920b63eba1c0540b71 — https://federalreserve.gov/PUBS/FEDS/2010/201035/201035pap.pdf; Foote and Willen, Mortgage-Default Research and the Recent Foreclosure Crisis (Boston Fed Working Paper 17-13), sections 1 to 3, sha256:4872a311b4a0bf2d535dc55dfa920414427a0c3d6020464804fec1c2970bbbc2 — https://www.bostonfed.org/-/media/Documents/Workingpapers/PDF/2017/wp1713.pdf

## [C-003] Validation pass — verified
- entry_type: comment
- author: agent:validate-chk-f1fie-c
- run_id: 2026-12-25T21:01Z/1c32
- date: 2026-12-25
- status_set: verified
- confidence: high
- checks_run: same check as the entry before; corrects the section numbers cited for Staff Report 1001 (2.1, 3 and 4.1) and adds SIFMA section C.2 for the default rates
- sources_checked: Fuster, Lucca and Vickery, Mortgage-Backed Securities (New York Fed Staff Report 1001), sections 2.1, 3 and 4.1, sha256:cb9df2877449ce8218695ffa8f278caa5172f5d905f23bda873fd2fe029a972c — https://www.newyorkfed.org/medialibrary/media/research/staff_reports/sr1001.pdf; SIFMA, Uniform Practices, chapter SF, Standard Formulas, sections B.2 and C.2, sha256:9ca07655579c51cd2d9bb783d4d3486e99150f19d99ddf7b0782573c1b738784 — https://www.sifma.org/wp-content/uploads/2017/08/chsf.pdf; Federal Reserve, Trading and Capital-Markets Activities Manual, section 4000, product profile of CMOs (PAC and support tranches), sha256:ff965e3aedf744b095e9327a3bc031eee87cb4e73823d2687be8898cf4174585 — https://www.federalreserve.gov/boarddocs/supmanual/trading/4000p1.pdf; Investor.gov, Mortgage-Backed Securities and Collateralized Mortgage Obligations, sha256:863b4eeb07c094136c3fd218235e2b576d4de3a3ad198c8c9ead3ba17dc6c11d — https://www.investor.gov/introduction-investing/investing-basics/glossary/mortgage-backed-securities-and-collateralized; Bhutta, Dokko and Shan, The Depth of Negative Equity and Mortgage Default Decisions (Federal Reserve Board, 2010), abstract, sha256:9f9017abc9f0fca9012bc7214e19ebb96e4cb77f8c95a8920b63eba1c0540b71 — https://federalreserve.gov/PUBS/FEDS/2010/201035/201035pap.pdf; Foote and Willen, Mortgage-Default Research and the Recent Foreclosure Crisis (Boston Fed Working Paper 17-13), sections 1 to 3, sha256:4872a311b4a0bf2d535dc55dfa920414427a0c3d6020464804fec1c2970bbbc2 — https://www.bostonfed.org/-/media/Documents/Workingpapers/PDF/2017/wp1713.pdf
