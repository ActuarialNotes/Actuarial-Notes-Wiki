---
target: questions/exam-f2fie/f2fie-an-221.md
created: 2026-12-25
---

## [F-001] Week 2 doesn’t fit the same market as weeks 1 and 3
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-25T21:04Z/a871
- date: 2026-12-25
- severity: major
- status: open
- locus: Stem table, week 2, and part a
- claim: The week 2 parameters fit the same swaptions with an average error of 0.9%, and give a total volatility similar to the other weeks.
- evidence: At-the-money swaption volatilities computed in code from each set, on a flat 3.5% curve, for 20 expiry and tenor pairs: week 3 is within 0.9% of week 1 on average, but week 2 differs by 10.9% on average and by -16% to +24%. The short rate’s volatility is 0.86%, 0.65% and 0.85%. Weeks 1 and 2 can’t both price an unchanged market to 0.9%. A real refit of week 1 with rho fixed at -0.80 gives a = 0.33, b = 0.052, sigma = 1.21%, eta = 1.13%, which is within 0.5% of week 1 on average and 1.1% at most.
- proposed_action: Replace week 2 with a = 0.33, b = 0.052, sigma = 1.21%, eta = 1.13%, rho = -0.80. In part a write: "In week 2 a slower a and a larger eta are offset by a correlation nearer to -1, so the swaption prices are nearly the same as in the other weeks."
- applied: false
- fingerprint: b84048d952b0

## [F-002] The cited paper doesn’t support the instability
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-25T21:04Z/a871
- date: 2026-12-25
- severity: minor
- status: open
- locus: Source line
- claim: The source for the answer is arXiv 2006.08004, on calibrating the two-factor model.
- evidence: That paper fits the five parameters to swaption prices. It says nothing about several sets fitting equally well. Two other papers do: Sabbioni, Restelli and Prampolini (https://re.public.polimi.it/retrieve/e0c31c12-a0b7-4599-e053-1705fe0aef77/3383455.3422534.pdf) say calibration objectives are far from convex and usually show several local minima, so they run a global search and then a local one (section 5), and Choi and Kang (https://doi.org/10.1371/journal.pone.0280829) find the parameters of a one-step G2++ fit overly sensitive to market changes and steadier when the mean reversions are set first.
- proposed_action: Cite both papers for parts a and c, and say that the hedging argument in part b is the solution’s own reasoning.
- applied: false
- fingerprint: 64be844d5bfc

## [C-001] Validation pass — in_review
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-25T21:04Z/a871
- date: 2026-12-25
- status_set: in_review
- checks_run: Solved without the key. The answers to parts a to c agree and are now sourced, but the week 2 figures don’t fit the same market (open major finding).
- sources_checked: The Gauss2++ Model, sha256:ff9b2c04ea51f4ee4c4334e4d1ba99602ee001b5b13bddb5c8fd956b6760ec7b — https://arxiv.org/pdf/2006.08004; Sabbioni, Restelli and Prampolini, Fast Direct Calibration of Interest Rate Derivatives Pricing Models, sections 1 and 5, sha256:c0e93baf05652c77f996ecae303e97d7278a11879429aaa2e178cc5d49535a69 — https://re.public.polimi.it/retrieve/e0c31c12-a0b7-4599-e053-1705fe0aef77/3383455.3422534.pdf; Choi and Kang, How to calibrate Gaussian two-factor model using swaption, PLoS ONE 18(2) (2023), abstract and conclusion, sha256:e08c7436eccb2e7f178499c12d8849df3b00e86b7ac40e92cdc36e16ed236afa — https://scholarworks.bwise.kr/hanyang/bitstream/2021.sw.hanyang/184963/1/journal.pone.0280829.pdf

## [F-001/R] Correction applied
- entry_type: resolution
- author: agent:validate-chk-f2fie-b
- run_id: 2026-12-25T22:25Z/07b4
- date: 2026-12-25
- resolves: F-001
- status: resolved
- note: The three weeks' parameters were priced again on 20 swaptions with the G2++ formula. Week 2 is within 0.5% of week 1 on average and week 3 within 0.9%, so they describe nearly the same market.

## [F-002/R] Correction applied
- entry_type: resolution
- author: agent:validate-chk-f2fie-b
- run_id: 2026-12-25T22:25Z/07b4
- date: 2026-12-25
- resolves: F-002
- status: resolved
- note: Sabbioni, Restelli and Prampolini and Choi and Kang are now cited, and support the instability.

## [C-002] Validation pass — verified
- entry_type: comment
- author: agent:validate-chk-f2fie-b
- run_id: 2026-12-25T22:25Z/07b4
- date: 2026-12-25
- status_set: verified
- confidence: high
- checks_run: Recheck by an agent that had no part in writing the file or in the first check. Solved from the stem before reading the key, and every figure agrees.
- sources_checked: The Gauss2++ Model, sha256:ff9b2c04ea51f4ee4c4334e4d1ba99602ee001b5b13bddb5c8fd956b6760ec7b — https://arxiv.org/pdf/2006.08004; Sabbioni, Restelli and Prampolini, Fast Direct Calibration of Interest Rate Derivatives Pricing Models, sections 1 and 5, sha256:c0e93baf05652c77f996ecae303e97d7278a11879429aaa2e178cc5d49535a69 — https://re.public.polimi.it/retrieve/e0c31c12-a0b7-4599-e053-1705fe0aef77/3383455.3422534.pdf; Choi and Kang, How to calibrate Gaussian two-factor model using swaption, PLoS ONE 18(2) (2023), abstract and conclusion, sha256:e08c7436eccb2e7f178499c12d8849df3b00e86b7ac40e92cdc36e16ed236afa — https://scholarworks.bwise.kr/hanyang/bitstream/2021.sw.hanyang/184963/1/journal.pone.0280829.pdf
