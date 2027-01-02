---
target: Concepts/Expense Provisions.md
created: 2026-09-12
---

## [F-001] Other acquisition expense assigned to the earned-premium denominator; Werner uses written premium
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-09-12T20:15Z/f2bc
- date: 2026-09-12
- severity: major
- status: open
- locus: bullet 4, 'Premium-based ratios use different denominators'
- claim: 'Commissions and taxes are incurred when premium is written, so those ratios are calculated on Written Premium; general and other-acquisition expenses are incurred as coverage is provided, so those ratios are calculated on Earned Premium.'
- evidence: Werner & Modlin, Basic Ratemaking (CAS, 5th ed. May 2016), Ch. 1 p. 9 (PDF p. 21): 'the company will subdivide the major underwriting expense categories into expenses that are generally incurred at the onset of the policy (e.g., commissions, other acquisition, taxes, licenses, and fees) and expenses that are incurred throughout the policy (e.g., general expenses). For the purpose of calculating the underwriting expense ratio, the former expenses are measured as a ratio to written premium and the latter expenses are measured as a ratio to earned premium.' Other acquisition therefore belongs with commissions and taxes on *written* premium, not with general expenses on earned. Werner Ch. 7 p. 131 (PDF p. 143) confirms by example: general expenses are divided by countrywide *earned* premium because they 'are assumed to be incurred throughout the policy period'. The page contradicts itself as well — its own worked example states 'other acquisition 4.0% of written premium'.
- source_rank: 2
- proposed_action: Move 'other-acquisition' from the earned-premium clause to the written-premium clause, so the bullet reads: commissions, taxes/licences/fees and other acquisition on written premium; general expenses on earned premium.
- applied: false
- fingerprint: df522ad6e876

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-09-12T20:15Z/f2bc
- date: 2026-09-12
- status_set: verified
- confidence: medium
- checks_run: Recomputed both examples from scratch first. V = 15.0 + 2.5 + 6.0(0.25) + 4.0(0.50) = 21.0%; F% = 6.0(0.75) + 4.0(0.50) = 6.5%; F = 0.065 x $800 = $52.00; rate divisor 1 - 0.210 - 0.050 = 0.740. Second example: (150 + 52)/0.74 = $272.97 vs 150/(1 - 0.275 - 0.05) = $222.22, a $50.75 (18.6%) shortfall — the page's '$51, or 19%' rounds correctly, and the total expense ratio 15 + 2.5 + 6 + 4 = 27.5% checks. The headline formula is Werner's Ch. 8 p. 143 (PDF p. 155) with his own numbers ($300 + $25)/(1 - 0.25 - 0.10) = $500. The 75%-fixed / dollars-per-exposure mechanics are Werner Table 7.4 and p. 131 (PDF p. 143): 'the fixed expense provision can be multiplied by the projected average premium'. The all-variable distortion direction (undercharges below-average risks, overcharges above-average ones) is Werner Table 7.3 p. 130. The expense-trend bullet is Werner p. 135 (PDF p. 147): 'If the average fixed expenses and average premium are changing at the same rate, then the fixed expense ratio will be consistent and no trending is necessary.' Confidence medium because of F-001 (major, open): the page puts other acquisition on the earned-premium denominator where Werner puts it on written. Links, embed and LaTeX clean.
- sources_checked: Werner & Modlin, Basic Ratemaking (CAS, 5th ed. May 2016), Ch. 7 pp. 125-139 (PDF pp. 137-151), Other Expenses and Profit: simple example, expense categories, All Variable Expense Method (Table 7.3), Premium-based Projection Method (Table 7.4), Trending Expenses, Reinsurance Costs, Permissible Loss Ratios, sha256:6b214d4db52674df2e83343920c06781e491254bd77f27e32ba312faaff3782c — https://www.casact.org/sites/default/files/old/studynotes_werner_modlin_ratemaking.pdf; Werner & Modlin, Basic Ratemaking (CAS, 5th ed. May 2016), Ch. 1 p. 9 (PDF p. 21), Underwriting Expense Ratio — written vs earned premium denominators, sha256:6b214d4db52674df2e83343920c06781e491254bd77f27e32ba312faaff3782c — https://www.casact.org/sites/default/files/old/studynotes_werner_modlin_ratemaking.pdf; Werner & Modlin, Basic Ratemaking (CAS, 5th ed. May 2016), Ch. 8 pp. 141-145 (PDF pp. 153-157), rate = (PP + E_F)/(1.0 - V - Q_T), sha256:6b214d4db52674df2e83343920c06781e491254bd77f27e32ba312faaff3782c — https://www.casact.org/sites/default/files/old/studynotes_werner_modlin_ratemaking.pdf

## [F-001/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-10-09T19:04Z/2db6
- date: 2026-10-09
- resolves: F-001
- status: resolved
- note: Werner Ch.1 p.9 (PDF p.21) and Ch.7 p.128 Table 7.2 (PDF p.140) re-read: commissions, other acquisition, and taxes/licenses/fees to written premium; general expenses to earned. Bullet now lists other acquisition with the written-premium group, and states Werner's growth point (little impact when volume is stable; written moves away from earned in a growing or shrinking book).

## [F-002] 'Permissible loss ratio' given as 1 - V - Q_T, which Werner calls the variable permissible loss ratio
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-10-09T19:04Z/2db6
- date: 2026-10-09
- severity: major
- status: open
- locus: bullet 5, permissible loss ratio
- claim: 'The permissible loss ratio is the complement of the expense and profit provisions: PLR = 1 - V - Q_T where fixed expenses are handled separately.'
- evidence: Werner Ch.7 p.139 (PDF p.151): 'VPLR = 1.0 - V - Q_T' pays for loss, LAE and fixed expenses; the total permissible loss ratio 'PLR = 1.0 - F - V - Q_T' pays for loss and LAE only; 'If all expenses are treated as variable expenses, the VPLR and PLR are the same.' The page attaches the PLR name to the VPLR formula, and Werner's loss ratio indication (Ch.8 p.143, PDF p.155) compares loss + fixed expense ratio to the VPLR, so the two are not interchangeable.
- source_rank: 2
- proposed_action: Give both ratios with Werner's names and formulas.
- applied: true
- fingerprint: 40530ee66aae

## [F-002/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-10-09T19:04Z/2db6
- date: 2026-10-09
- resolves: F-002
- status: resolved
- note: Applied: bullet now gives VPLR = 1 - V - Q_T and PLR = 1 - F - V - Q_T with what each pays for and when they coincide (Werner Ch.7 p.139).

## [F-003] Expense examples, all-variable method, reinsurance and trend bullets drift from the source
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-10-09T19:04Z/2db6
- date: 2026-10-09
- severity: minor
- status: open
- locus: bullets 1-3, 6-7
- claim: Variable expenses include 'licences and fees'; fixed expenses include 'much of other acquisition'; the all-variable method is 'simpler and still common'; reinsurance 'and the catastrophe provision sit alongside the expense provisions'; 'Expense trend is often ignored on the assumption that fixed expenses inflate at roughly the same rate as premium'.
- evidence: Werner Ch.7 pp.126-127 (PDF pp.138-139) gives premium taxes and commissions as variable examples and home-office overhead as fixed; the all-variable method 'is still used when pricing insurance products for which the total underwriting expenses are dominated by variable expenses (i.e., many commercial lines products)' (p.127); reinsurance (p.137, PDF p.149): losses reduced for expected non-proportional recoveries and premium reduced by the ceded amount, or the net cost included as an expense item; proportional may need no explicit treatment. Trending (p.135, PDF p.147): variable ratios need none; a premium-based fixed ratio needs none if fixed expense and premium change at the same rate; a per-exposure figure on a non-inflation-sensitive base is trended.
- source_rank: 2
- proposed_action: Restate each to Werner's text.
- applied: true
- fingerprint: e83a6d131b21

## [F-003/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-10-09T19:04Z/2db6
- date: 2026-10-09
- resolves: F-003
- status: resolved
- note: Applied: bullets 1-3 and 6-7 restated to Werner Ch.7 pp.126-127, 135, 137. Both examples recomputed: V = 21.0%, F% = 6.5%, F = $52.00; (150+52)/0.74 = $272.97 vs 150/0.675 = $222.22, shortfall $50.75 (18.6%). The adverse-selection remark in Example 2 is supported by Werner Ch.9 p.151 (PDF p.163).

## [C-002] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-10-09T19:04Z/2db6
- date: 2026-10-09
- status_set: verified
- confidence: medium
- checks_run: F-001 re-checked against Werner Ch.1 p.9 and Table 7.2 and fixed; every bullet diffed against Ch.7; rate formula against Ch.8 pp.142-143; both examples recomputed in python.
- sources_checked: Werner & Modlin, Basic Ratemaking (CAS, 5th ed. May 2016), Ch. 7 pp.125-139 (PDF pp.137-151), sha256:6b214d4db52674df2e83343920c06781e491254bd77f27e32ba312faaff3782c — https://www.casact.org/sites/default/files/2021-03/5_Werner_Modlin.pdf; Werner & Modlin, Basic Ratemaking (CAS, 5th ed. May 2016), Ch. 1 p.9 (PDF p.21), sha256:6b214d4db52674df2e83343920c06781e491254bd77f27e32ba312faaff3782c — https://www.casact.org/sites/default/files/2021-03/5_Werner_Modlin.pdf; Werner & Modlin, Basic Ratemaking (CAS, 5th ed. May 2016), Ch. 8 pp.141-145 (PDF pp.153-157), sha256:6b214d4db52674df2e83343920c06781e491254bd77f27e32ba312faaff3782c — https://www.casact.org/sites/default/files/2021-03/5_Werner_Modlin.pdf; Werner & Modlin, Basic Ratemaking (CAS, 5th ed. May 2016), Ch. 9 p.151 (PDF p.163), sha256:6b214d4db52674df2e83343920c06781e491254bd77f27e32ba312faaff3782c — https://www.casact.org/sites/default/files/2021-03/5_Werner_Modlin.pdf
- note: Two more findings opened and applied (F-002 major, VPLR/PLR mislabel; F-003 minor). Confidence medium: vault-authored examples.

## [F-004] Extraordinary-expense conclusion not anchored in the reading
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-10-31T17:32Z/b3a4
- date: 2026-10-31
- severity: minor
- status: open
- locus: ## Selecting the provisions, bullet 'Non-recurring and extraordinary items'
- claim: A year inflated by such an extraordinary item is therefore not simply averaged in with the others.
- evidence: Werner Ch.7 p.129 (PDF p.141) says an extraordinary expense requires the actuary to decide to what extent to reflect it (spread over several years, or leave it out and fund it from surplus), and: 'In the example shown in Table 7.1, there were no extraordinary expenses and a three-year straight average expense ratio is selected.' The conclusion is supported but was presented as the page's own inference.
- source_rank: 2
- proposed_action: Tie the sentence to Werner's Table 7.1 statement.
- applied: true
- fingerprint: 94c7a34d30c5

## [F-004/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-10-31T17:32Z/b3a4
- date: 2026-10-31
- resolves: F-004
- status: resolved
- note: Applied: 'In Werner's Table 7.1 there were no extraordinary expenses, so a three-year straight average is selected; a year inflated by an extraordinary item is not simply averaged in with the others.'

## [C-003] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-10-31T17:32Z/b3a4
- date: 2026-10-31
- status_set: verified
- confidence: medium
- checks_run: Whole page re-read; new 'Selecting the provisions' and 'Distortions' sections diffed against W&M Ch.7 pp.128-135: year-by-year ratios and selection (p.128), stable -> average / trend -> latest (p.131), select then split 75% fixed (p.131), prospective examples (pp.128-129), non-recurring/extraordinary and surplus funding (p.129), state disallowances (p.129), countrywide vs state data (p.128, Table 7.6 fn.25), premium-based distortions x3 and remedies (pp.131-132), exposure-based shortcomings x4 (pp.134-135). Examples unchanged since the 2026-10-09 pass (V 21.0%, F $52.00, $272.97 vs $222.22 re-confirmed).
- sources_checked: Werner & Modlin, Basic Ratemaking (CAS, 5th ed. May 2016), Ch. 7 pp. 126-137 (PDF pp. 138-149), sha256:6b214d4db52674df2e83343920c06781e491254bd77f27e32ba312faaff3782c — https://www.casact.org/sites/default/files/2021-03/5_Werner_Modlin.pdf
- note: One minor finding opened and applied (extraordinary-item sentence anchored to Table 7.1). Medium: vault-authored examples.

## [C-004] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2027-01-02T02:21Z/1a50
- date: 2027-01-02
- status_set: verified
- confidence: medium
- checks_run: Rate formula, the four expense categories, Table 7.2's premium and countrywide or state data by category, selection and non-recurring items (pp.128-129), the all-variable method and its bias (pp.129-130, Table 7.3), the premium-based method and its three distortions (pp.130-133), the exposure/policy method, its denominators and four shortcomings (pp.133-135, Tables 7.5 and 7.6), trending and trend periods (pp.135-137), reinsurance (p.137), and VPLR and PLR (p.139), each compared with the page. Recomputed: $250 and its split; 4.7%, 5.3%, 5.1%, average 5.0%; $193.75, $187.50 (-3.2%), $306.25, $312.50 (+2.0%); V 21.0%, F% 6.5%, $52.00; $256.25; $23,396,377/4,872,000 = $4.80 and 1.4%; trend from July 1, 2015 to January 1, 2018 = 2.5 years, $5.17; $192 against $200.
- sources_checked: Werner & Modlin, Basic Ratemaking (CAS, 5th ed. May 2016), Ch.7 pp.125-139 (PDF pp.137-151), sha256:6b214d4db52674df2e83343920c06781e491254bd77f27e32ba312faaff3782c — https://www.casact.org/sites/default/files/2021-03/5_Werner_Modlin.pdf; Werner & Modlin, Basic Ratemaking (CAS, 5th ed. May 2016), Ch.8 pp.141-143 (PDF pp.153-155), sha256:6b214d4db52674df2e83343920c06781e491254bd77f27e32ba312faaff3782c — https://www.casact.org/sites/default/files/2021-03/5_Werner_Modlin.pdf
- note: Whole page re-read after its rewrite; nothing wrong found. Medium: some examples are the page's own.

## [C-005] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2027-01-02T03:47Z/4016
- date: 2027-01-02
- status_set: verified
- confidence: medium
- checks_run: The new box on the projected fixed expense compared with Werner & Modlin Ch.7 p.135: trending is appropriate for a non-inflation-sensitive base (car-year or house-year) or policy counts, and an inflation-sensitive base needs none if the expenses and the base change at the same rate. The split paragraph on selecting a ratio and on non-recurring expenses compared with pp.128-129. The trend period with p.136. Recomputed 4.80 x 1.03^2.5 = 5.17. Claims and examples that did not change stand on the earlier pass today, run 2027-01-02T02:21Z/1a50 and were not checked again.
- sources_checked: Werner & Modlin, Basic Ratemaking (CAS, 5th ed. May 2016), Ch.7 pp.125-139 (PDF pp.137-151), sha256:6b214d4db52674df2e83343920c06781e491254bd77f27e32ba312faaff3782c — https://www.casact.org/sites/default/files/2021-03/5_Werner_Modlin.pdf; Werner & Modlin, Basic Ratemaking (CAS, 5th ed. May 2016), Ch.8 pp.141-143 (PDF pp.153-155), sha256:6b214d4db52674df2e83343920c06781e491254bd77f27e32ba312faaff3782c — https://www.casact.org/sites/default/files/2021-03/5_Werner_Modlin.pdf
- note: Re-check after a tidy. The box's condition is the source's. Ch.8 pp.141-143 reopened too; Ch.7 pp.130-133 were not.
