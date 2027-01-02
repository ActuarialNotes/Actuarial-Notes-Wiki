---
target: Concepts/Loss Elimination Ratio.md
created: 2026-09-13
---

## [F-001] Inflation example states the excess-layer growth as +25.0%; it is +25.1%
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-09-13T04:49Z/03f2
- date: 2026-09-13
- severity: minor
- status: open
- locus: Example 'Inflation Erodes the Loss Elimination Ratio', closing display equation
- claim: (2,400 x 0.812)/(2,000 x 0.779) - 1 = +25.0%, described as 'five points more than the ground-up trend'.
- evidence: Recomputed from scratch before reading the page. For an exponential, losses excess of d are theta*exp(-d/theta): before, 2,000*exp(-0.25) = 1,557.60; after 20% inflation, 2,400*exp(-500/2400) = 1,948.65; ratio 1.25106, i.e. +25.1%. Even using the page's own rounded relativities the quotient is 1,948.80/1,558.00 = 1.25084, which is +25.1% at one decimal, so +25.0% is wrong under either chain. Every other figure in the example reproduces exactly: LER 1-exp(-0.25) = 22.120% -> 22.1%, 1-exp(-0.208333) = 18.806% -> 18.8%, relativities 0.7788 -> 0.779 and 0.81194 -> 0.812. The leveraged direction itself is right: Werner & Modlin Ch. 11 p.202 (PDF p.214) says the trend and development comments made in the Increased Limit Factors section apply to deductible pricing too, and Ch. 6 p.197 (PDF p.209) gives Basic Limits Trend < Total Limits Trend < Increased Limits Trend.
- source_rank: 5
- proposed_action: Change +25.0% to +25.1%.
- applied: true
- fingerprint: b466851fc1a6

## [F-001/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-10-09T19:04Z/2db6
- date: 2026-10-09
- resolves: F-001
- status: resolved
- note: Applied fix confirmed on the page: the closing display now reads +25.1%. Recomputed this run: 2,400 e^(-500/2400) / (2,000 e^(-0.25)) - 1 = 25.11%.

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-10-09T19:04Z/2db6
- date: 2026-10-09
- status_set: verified
- confidence: medium
- checks_run: Definition and LEV formula against Werner p.202 continuous LER; relativity 1 - LER p.200; data bullet rewritten to Werner p.201 (empirical when ground-up known; net-loss data cannot use higher-deductible policies) — 'gamma' and 'empirical preferred' removed as unsourced; inflation bullet against Werner p.202 and Palmer's leveraged effect; expense bullet rewritten to Werner's all-variable assumption, Ch.9 fixed-expense flattening and the large-deductible claim-handling point (p.303) — the unsourced 'still investigates claims below the deductible in many lines' replaced. Examples recomputed: (100,000 + 600 x 500)/1,500,000 = 26.7%; 1 - e^-0.25 = 22.1%, 1 - e^-0.2083 = 18.8%, relativities 0.779/0.812, excess growth +25.1%.
- sources_checked: Werner & Modlin, Basic Ratemaking (CAS, 5th ed. May 2016), Ch.11 pp.199-202 (PDF pp.211-214); Ch.9 p.161 (PDF p.173); Ch.15 p.303 (PDF p.315), sha256:6b214d4db52674df2e83343920c06781e491254bd77f27e32ba312faaff3782c — https://www.casact.org/sites/default/files/2021-03/5_Werner_Modlin.pdf; Palmer, Increased Limits Ratemaking for Liability Insurance (CAS study note, 2006), PDF pp.13-14, sha256:44fcc71dbf33647fd07be04e515239989907eb894fc8df5fb18b541ebe301cf7 — https://www.casact.org/sites/default/files/database/studynotes_palmer.pdf
- note: F-001 closed. Medium: examples are vault-authored.

## [C-002] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-10-31T12:23Z/2047
- date: 2026-10-31
- status_set: verified
- confidence: medium
- checks_run: delta check of the link-only edit in c7887a25 against the target page and the cited reading; rest of the page unchanged since its prior pass
- sources_checked: Werner & Modlin, Basic Ratemaking (CAS, 5th ed. May 2016), Ch.11 pp.199-202 (PDF pp.211-214); Ch.9 p.161 (PDF p.173); Ch.15 p.303 (PDF p.315), sha256:6b214d4db52674df2e83343920c06781e491254bd77f27e32ba312faaff3782c — https://www.casact.org/sites/default/files/2021-03/5_Werner_Modlin.pdf; Palmer, Increased Limits Ratemaking for Liability Insurance (CAS study note, 2006), PDF pp.13-14, sha256:44fcc71dbf33647fd07be04e515239989907eb894fc8df5fb18b541ebe301cf7 — https://www.casact.org/sites/default/files/database/studynotes_palmer.pdf; D. R. Clark, Basics of Reinsurance Pricing (CAS study note, rev. 2014), p.27 (truncated Pareto severity for excess loss factors, closed-form E[x;L]), sha256:1c4429fee538cc8d90157c1849ca689a3a2173a2670fc57f212d866b493e2c63 — https://www.casact.org/sites/default/files/2021-03/8_Clark.pdf
- note: Delta pass for one link: 'or from a fitted continuous distribution, such as a [[Pareto Distribution|Pareto]], whose limited expected value has a closed form'. Clark p.27 gives the closed form of E[x;L] for the truncated Pareto, and the target page carries the Pareto LEV formula. Rest of the page unchanged.

## [F-002] Fitted distribution given as the method for unknown ground-up losses
- entry_type: finding
- author: agent:validate-v1
- run_id: 2027-01-02T02:21Z/1a50
- date: 2027-01-02
- severity: minor
- status: open
- locus: Loss elimination ratio of a fitted distribution, first sentence
- claim: When the ground-up loss of every claim is not known, the LER is computed from a continuous distribution fitted to the losses.
- evidence: Werner & Modlin Ch.11 pp.201-203 (PDF pp.213-215): when ground-up losses are not known, the ratio is calculated from the net losses of the policies with lower deductibles. The fitted approach is a separate option, for when a continuous distribution of losses is given; the reading does not tie it to unknown ground-up losses.
- source_rank: 2
- proposed_action: Say that the ratio can also be computed from a fitted distribution.
- applied: true
- fingerprint: 335ca67a5581

## [F-002/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2027-01-02T02:21Z/1a50
- date: 2027-01-02
- resolves: F-002
- status: resolved
- note: The sentence now begins 'The LER can also be computed from a continuous distribution fitted to the losses'. How net losses are used is on Deductible Rating.

## [C-003] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2027-01-02T02:21Z/1a50
- date: 2027-01-02
- status_set: verified
- confidence: medium
- checks_run: Definition and relativity against Werner p.200; each claim capped at the deductible pp.200-201; fitted formula p.203; trend p.202 with p.197 and Palmer's leveraged effect. Recomputed: 400,000/1,500,000 = 26.7%, 40% of claims; 22.1% and 0.779; 18.8% and 0.812; growth of losses above the deductible 1.251.
- sources_checked: Werner & Modlin, Basic Ratemaking (CAS, 5th ed. May 2016), Ch.11 pp.199-203 (PDF pp.211-215); Ch.9 p.161 (PDF p.173); Ch.15 p.303 (PDF p.315), sha256:6b214d4db52674df2e83343920c06781e491254bd77f27e32ba312faaff3782c — https://www.casact.org/sites/default/files/2021-03/5_Werner_Modlin.pdf; Palmer, Increased Limits Ratemaking for Liability Insurance (CAS study note, 2006), PDF pp.13-14, sha256:44fcc71dbf33647fd07be04e515239989907eb894fc8df5fb18b541ebe301cf7 — https://www.casact.org/sites/default/files/database/studynotes_palmer.pdf; D. R. Clark, Basics of Reinsurance Pricing (CAS study note, rev. 2014), p.27 (truncated Pareto severity, closed-form E[x;L]), sha256:1c4429fee538cc8d90157c1849ca689a3a2173a2670fc57f212d866b493e2c63 — https://www.casact.org/sites/default/files/2021-03/8_Clark.pdf
- note: One minor issue found and fixed (F-002). Medium because the worked examples are the page's own.

## [C-004] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2027-01-02T03:47Z/4016
- date: 2027-01-02
- status_set: verified
- confidence: medium
- checks_run: The condition for exponential losses now in the fitted formula: the exponential limited expected value against the CAS Exam MAS-I tables, and the ratio to the unlimited mean against Werner & Modlin pp.200, 203 (PDF pp.212, 215). Recomputed 22.1%.
- sources_checked: Werner & Modlin, Basic Ratemaking (CAS, 5th ed. May 2016), Ch.11 pp.199-203 (PDF pp.211-215); Ch.9 p.161 (PDF p.173); Ch.15 p.303 (PDF p.315), sha256:6b214d4db52674df2e83343920c06781e491254bd77f27e32ba312faaff3782c — https://www.casact.org/sites/default/files/2021-03/5_Werner_Modlin.pdf; Palmer, Increased Limits Ratemaking for Liability Insurance (CAS study note, 2006), PDF pp.13-14, sha256:44fcc71dbf33647fd07be04e515239989907eb894fc8df5fb18b541ebe301cf7 — https://www.casact.org/sites/default/files/database/studynotes_palmer.pdf; D. R. Clark, Basics of Reinsurance Pricing (CAS study note, rev. 2014), p.27 (truncated Pareto severity, closed-form E[x;L]), sha256:1c4429fee538cc8d90157c1849ca689a3a2173a2670fc57f212d866b493e2c63 — https://www.casact.org/sites/default/files/2021-03/8_Clark.pdf; CAS Exam MAS-I Tables, A.3.3.1 exponential limited expected value, PDF p.12, sha256:cb5674138a67f7a498b8cc90357144fd121cbcbbc7487f214557b105611a69b4 — https://www.casact.org/sites/default/files/2021-03/masi_tables.pdf
- note: Claims that did not change rest on the check of run 2027-01-02T02:21Z/1a50. Palmer and Clark were not reopened. The MAS-I tables are added as a source.
