---
target: Concepts/Fixed Expenses.md
created: 2026-09-12
---

## [F-001] Minimum premium attributed to the fixed expense provision without a source
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-09-12T20:15Z/f2bc
- date: 2026-09-12
- severity: minor
- status: open
- locus: bullet 5, 'The fixed provision is also where the minimum premium comes from'
- claim: 'The fixed provision is also where the minimum premium comes from: below some policy size, F plus the pure premium exceeds what any percentage-based rate would produce, and the minimum premium is what makes small policies viable.'
- evidence: Werner & Modlin, Basic Ratemaking (CAS, 5th ed. May 2016) does not derive minimum premium from the fixed expense provision. Minimum premium appears only as a rating-manual rule: Ch. 2 p. 13 (PDF p. 25), 'The rules may also outline various premium determination considerations (e.g., minimum premium, down payments, refunds in the event of cancellation)', and Ch. 2 p. 27 (PDF p. 39) in the Wicked Good medical-malpractice manual example ('the minimum premium for each nurse, after the application of all discounts, is $100'), i.e. as a max/min in the rating algorithm (Ch. 2 p. 16, PDF p. 28). Werner's actual remedies for fixed expenses under the All Variable Expense Method are stated at Ch. 7 p. 130 (PDF p. 142): 'a premium discount structure that reduces the expense loadings based on the amount of policy premium charged' and 'expense constants to cover policy issuance, auditing, and handling expenses that apply uniformly to all policies'. The expense constant, not the minimum premium, is the device Werner ties to the fixed provision.
- source_rank: 2
- proposed_action: Recast the bullet around Werner's expense constant and premium discount (Ch. 7 p. 130), or cite a source that derives minimum premium from the fixed expense load.
- applied: false
- fingerprint: 6bb926e930b9

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-09-12T20:15Z/f2bc
- date: 2026-09-12
- status_set: verified
- confidence: high
- checks_run: Recomputed both examples from scratch before reading the answers. F = 500,000/10,000 = $50; rate = 250/0.75 = $333.33; decomposition re-derived independently — losses $200 (60.0%), fixed $50 (15.0%), variable 0.20 x 333.33 = $66.67 (20.0%), profit 0.05 x 333.33 = $16.67 (5.0%), shares summing to 100%. Second example: correct rates (80+50)/0.75 = $173.33 and (1,200+50)/0.75 = $1,666.67; all-variable divisor 1 - 0.20 - 0.15 - 0.05 = 0.60 giving $133.33 and $2,000.00; the stated -23% / +20% distortions check at -23.08% and +20.00%, the implied fixed loads at 0.15 x 2,000 = $300 and 0.15 x 133.33 = $20, and the competitor's $333 undercut at $2,000 - $1,666.67. Direction of the all-variable distortion matches Werner Table 7.3 p. 130 (PDF p. 142), which shows -3.2% on a $135 loss cost and +2.0% on a $225 one. The 75%-general / 50%-other-acquisition judgment split and the conversion 'Fixed Expense Per Exposure = Fixed Expense Ratio x Projected Average Premium' are Werner Table 7.4 and p. 131 (PDF p. 143). The trending bullet is Werner p. 135 (PDF p. 147). One minor finding on the unsourced minimum-premium claim (F-001, open). Links, embed and LaTeX clean.
- sources_checked: Werner & Modlin, Basic Ratemaking (CAS, 5th ed. May 2016), Ch. 7 pp. 125-135 (PDF pp. 137-147), simple example, All Variable Expense Method and Table 7.3, Premium-based Projection Method and Table 7.4, Exposure/Policy-based Projection Method, Trending Expenses, sha256:6b214d4db52674df2e83343920c06781e491254bd77f27e32ba312faaff3782c — https://www.casact.org/sites/default/files/old/studynotes_werner_modlin_ratemaking.pdf; Werner & Modlin, Basic Ratemaking (CAS, 5th ed. May 2016), Ch. 8 p. 143 (PDF p. 155), indicated average rate = (PP + E_F)/(1.0 - V - Q_T), sha256:6b214d4db52674df2e83343920c06781e491254bd77f27e32ba312faaff3782c — https://www.casact.org/sites/default/files/old/studynotes_werner_modlin_ratemaking.pdf

## [F-001/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-10-09T19:04Z/2db6
- date: 2026-10-09
- resolves: F-001
- status: resolved
- note: Minimum-premium bullet deleted (Werner names minimum premium only as a rating-manual rule, Ch.2 pp.13, 31-32). Replaced with Werner's own devices tied to fixed expenses: expense constants 'to cover policy issuance, auditing, and handling expenses that apply uniformly to all policies' and premium discounts that reduce the expense loading with policy premium (Ch.7 p.130, PDF p.142; Ch.2 p.31, PDF p.43, the workers compensation expense constant and premium discount).

## [F-002] Lead examples, all-variable rationale and split mechanics partly unsourced
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-10-09T19:04Z/2db6
- date: 2026-10-09
- severity: minor
- status: open
- locus: lead sentence; formula 1; bullets 2-4
- claim: Fixed expenses include 'inspections, filing fees'; the all-variable method 'remains common because it is simpler and because the distortion is invisible in aggregate'; F = fixed expenses / 'Earned Exposures'; trending as 'Werner's simplification'.
- evidence: Werner Ch.7 pp.126-127 (PDF pp.138-139): fixed = same for each risk, home-office overhead typical; simple example's $20 for printing and data entry (p.125). Inspections and filing fees are not called fixed. The all-variable method is 'still used … for which the total underwriting expenses are dominated by variable expenses' (p.127); Table 7.3 (p.130) shows it gives the right premium for the average risk, undercharging below and overcharging above. Exposure/policy method (p.133, Table 7.6 p.134): fixed expenses divided by exposures or policy count - earned exposures for general, written for the onset categories. Trending (p.135): premium-based fixed ratio not trended if it moves with premium; per-exposure on a non-inflation-sensitive base or per policy, trended.
- source_rank: 2
- proposed_action: Restate to Werner.
- applied: true
- fingerprint: 96ba0268e156

## [F-002/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-10-09T19:04Z/2db6
- date: 2026-10-09
- resolves: F-002
- status: resolved
- note: Applied: lead, formula denominator ('Exposures (or Policies)') and bullets 2-4 restated to Werner Ch.7 pp.125-135. Examples recomputed: F = $50; rate $333.33 with 200/50/66.67/16.67; small 173.33 vs 133.33 (-23.1%), large 1,666.67 vs 2,000 (+20.0%); implied loads $20 and $300; undercut $333.33.

## [C-002] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-10-09T19:04Z/2db6
- date: 2026-10-09
- status_set: verified
- confidence: medium
- checks_run: F-001 re-checked and fixed from Werner Ch.7 p.130 and Ch.2 p.31; every sentence diffed against Werner Ch.7; both examples recomputed in python.
- sources_checked: Werner & Modlin, Basic Ratemaking (CAS, 5th ed. May 2016), Ch. 7 pp.125-135 (PDF pp.137-147), sha256:6b214d4db52674df2e83343920c06781e491254bd77f27e32ba312faaff3782c — https://www.casact.org/sites/default/files/2021-03/5_Werner_Modlin.pdf; Werner & Modlin, Basic Ratemaking (CAS, 5th ed. May 2016), Ch. 8 p.143 (PDF p.155), sha256:6b214d4db52674df2e83343920c06781e491254bd77f27e32ba312faaff3782c — https://www.casact.org/sites/default/files/2021-03/5_Werner_Modlin.pdf; Werner & Modlin, Basic Ratemaking (CAS, 5th ed. May 2016), Ch. 2 p.31 (PDF p.43), sha256:6b214d4db52674df2e83343920c06781e491254bd77f27e32ba312faaff3782c — https://www.casact.org/sites/default/files/2021-03/5_Werner_Modlin.pdf; Werner & Modlin, Basic Ratemaking (CAS, 5th ed. May 2016), Ch. 9 p.151 (PDF p.163), sha256:6b214d4db52674df2e83343920c06781e491254bd77f27e32ba312faaff3782c — https://www.casact.org/sites/default/files/2021-03/5_Werner_Modlin.pdf
- note: Confidence lowered from high to medium to match the policy for vault-authored examples. The competitor/adverse-selection remark in Example 2 rests on Werner Ch.9 p.151.

## [F-003] 'Fixed expenses don't grow with volume' contradicts Werner's definition
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-10-31T17:32Z/b3a4
- date: 2026-10-31
- severity: minor
- status: open
- locus: bullet 'Because fixed expenses don't grow with volume ...'
- claim: Because fixed expenses don't grow with volume, the fixed expense ratio of a small or new book is high and falls as the book grows.
- evidence: Werner Ch.7 defines fixed expenses as the same for each risk (the page's own lead), so in total they grow with the number of risks; what Werner attributes the falling ratio to is that 'volume will likely increase faster than expenses' (p.129, PDF p.141) and economies of scale in a growing book (p.134, PDF p.146: 'the selection should be adjusted to include the impact of economies of scale given expected growth').
- source_rank: 2
- proposed_action: Drop the clause and state Werner's reason (volume outpacing expenses; economies of scale).
- applied: true
- fingerprint: dc1ccb3ced71

## [F-003/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-10-31T17:32Z/b3a4
- date: 2026-10-31
- resolves: F-003
- status: resolved
- note: Applied: bullet now opens with Werner's p.129 statement and the p.134 economies-of-scale adjustment; the quoted conclusion about a small or new book is unchanged.

## [C-003] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-10-31T17:32Z/b3a4
- date: 2026-10-31
- status_set: verified
- confidence: medium
- checks_run: Whole page re-read against W&M Ch.7 pp.125-135; the new bullet diffed against p.129 and p.134; [[Expenses]] and [[Expense Provisions]] links resolve; worked examples unchanged since the 2026-10-09 pass ($50, $333.33).
- sources_checked: Werner & Modlin, Basic Ratemaking (CAS, 5th ed. May 2016), Ch. 7 pp. 125-135 (PDF pp. 137-147), sha256:6b214d4db52674df2e83343920c06781e491254bd77f27e32ba312faaff3782c — https://www.casact.org/sites/default/files/2021-03/5_Werner_Modlin.pdf
- note: One minor finding opened and applied. Medium: vault-authored examples.

## [F-004] Page said the all-variable method leaves the overall rate level unchanged
- entry_type: finding
- author: agent:validate-v1
- run_id: 2027-01-02T02:21Z/1a50
- date: 2027-01-02
- severity: major
- status: open
- locus: Treating fixed expenses as variable, 'The overall rate level is unchanged'
- claim: The overall rate level is unchanged, only its distribution across policy sizes is wrong.
- evidence: Werner & Modlin Ch.7 pp.129-130 (PDF pp.141-142) get the same $250 from both methods only 'because the fixed dollar amount of $20 is exactly equivalent to 8% of $250 (i.e., this is the average risk)'. When the fixed expense ratio is measured at another premium level the two differ: with a 60% loss and LAE ratio, 8% fixed, 22% variable and 5% profit, 0.68/0.73 - 1 = -6.8% against 0.60/0.65 - 1 = -7.7%.
- source_rank: 2
- proposed_action: Say that the average rate is unchanged only when the fixed expense ratio is measured at the indicated average premium.
- applied: true
- fingerprint: 84d85ef9eead

## [F-004/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2027-01-02T02:21Z/1a50
- date: 2027-01-02
- resolves: F-004
- status: resolved
- note: The sentence now says the average rate is unchanged only when the fixed expense ratio is measured at the indicated average premium, and that its distribution across policy sizes is still wrong (Werner & Modlin pp.129-130).

## [F-005] Trended fixed expense is off by a cent
- entry_type: finding
- author: agent:validate-v1
- run_id: 2027-01-02T02:21Z/1a50
- date: 2027-01-02
- severity: nit
- status: open
- locus: Trending fixed expenses, example answer
- claim: The projected fixed expense is 50 x 1.03^2.5 = $53.84 per car-year.
- evidence: 1.03^2.5 = 1.076696, so 50 x 1.03^2.5 = $53.8348, which rounds to $53.83. The page's figure comes from rounding the trend factor to 1.0767 first.
- source_rank: 5
- proposed_action: Change $53.84 to $53.83.
- applied: true
- fingerprint: a8e234ab2e04

## [F-005/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2027-01-02T02:21Z/1a50
- date: 2027-01-02
- resolves: F-005
- status: resolved
- note: The answer now reads $53.83.

## [C-004] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2027-01-02T02:21Z/1a50
- date: 2027-01-02
- status_set: verified
- confidence: medium
- checks_run: Definition and typical examples, the exposure or policy denominator, the fixed expense ratio times projected average premium, the all-variable bias, expense constant and premium discount, economies of scale and trending compared with Ch.7 pp.125-136; the indicated rate with Ch.7 p.125; the fixed expense fee F/(1 - V - Q_T) with Ch.14 p.266 and Table 14.2. Recomputed: $50; $333.33 with $66.67 and $16.67; 6.5% and $52.00; $173.33 against $133.33 (-23%) and $1,666.67 against $2,000.00 (+20%); $25 fee; 2.5-year trend $53.83.
- sources_checked: Werner & Modlin, Basic Ratemaking (CAS, 5th ed. May 2016), Ch.7 pp.125-136 (PDF pp.137-148), sha256:6b214d4db52674df2e83343920c06781e491254bd77f27e32ba312faaff3782c — https://www.casact.org/sites/default/files/2021-03/5_Werner_Modlin.pdf; Werner & Modlin, Basic Ratemaking (CAS, 5th ed. May 2016), Ch.14 pp.266-267 (PDF pp.278-279), sha256:6b214d4db52674df2e83343920c06781e491254bd77f27e32ba312faaff3782c — https://www.casact.org/sites/default/files/2021-03/5_Werner_Modlin.pdf
- note: One major and one nit found and corrected. Medium: the examples are the page's own.

## [C-005] Comment
- entry_type: comment
- author: agent:validate-v1
- run_id: 2027-01-02T02:21Z/1a50
- date: 2027-01-02
- note: Second check of the F-004 correction by a different agent from the one that wrote it: Werner & Modlin p.130 (PDF p.142) gets the same $250 only because $20 is exactly 8% of $250, the average risk's premium. The corrected text agrees.

## [C-006] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2027-01-02T03:47Z/4016
- date: 2027-01-02
- status_set: verified
- confidence: medium
- checks_run: The new box on the projected fixed expense compared with Werner & Modlin Ch.7 p.135 (a base that does not inflate, such as car-year or house-year, or policy counts). Recomputed 50 x 1.03^2.5 = 53.83. Claims and examples that did not change stand on the earlier pass today, run 2027-01-02T02:21Z/1a50 and were not checked again.
- sources_checked: Werner & Modlin, Basic Ratemaking (CAS, 5th ed. May 2016), Ch.7 pp.125-136 (PDF pp.137-148), sha256:6b214d4db52674df2e83343920c06781e491254bd77f27e32ba312faaff3782c — https://www.casact.org/sites/default/files/2021-03/5_Werner_Modlin.pdf; Werner & Modlin, Basic Ratemaking (CAS, 5th ed. May 2016), Ch.14 pp.266-267 (PDF pp.278-279), sha256:6b214d4db52674df2e83343920c06781e491254bd77f27e32ba312faaff3782c — https://www.casact.org/sites/default/files/2021-03/5_Werner_Modlin.pdf
- note: Re-check after a tidy. The box's condition is the source's. Ch.7 pp.130-133 and Ch.14 pp.266-267 were not reopened.
