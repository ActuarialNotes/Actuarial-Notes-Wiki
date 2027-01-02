---
target: Concepts/Classification Ratemaking.md
created: 2026-09-12
---

## [F-001] Rating-variable criteria: category renamed 'Actuarial' and an extra sub-criterion added
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-09-12T20:15Z/4385
- date: 2026-09-12
- severity: minor
- status: open
- locus: Section "Werner's criteria for a rating variable", first bullet
- claim: 'Actuarial — statistically significant, accurate, homogeneous within class, and credible', presented as Werner's criteria.
- evidence: Werner Ch. 9 p.155 (PDF p.167) attributes the criteria to Robert Finger, 'Risk Classification' (Finger 2001, pp.292-301) and groups them as Statistical / Operational / Social / Legal. The statistical criteria are exactly three — 'Statistical significance, Homogeneity, Credibility' — with no separate 'accurate' item. The page's other three categories match the text (operational: objective, inexpensive to administer, verifiable, p.156; social: affordability, causality, controllability, privacy concerns, p.157). Renaming the first category 'Actuarial' costs a candidate the source's own heading in a list-the-categories question. Werner & Modlin, Basic Ratemaking (CAS, 5th ed. May 2016), sha256:6b214d4db52674df2e83343920c06781e491254bd77f27e32ba312faaff3782c — https://www.casact.org/sites/default/files/old/studynotes_werner_modlin_ratemaking.pdf
- source_rank: 2
- proposed_action: Rename the bullet 'Statistical', drop 'accurate', and attribute the framework to Finger (2001) as cited by Werner.
- applied: false
- fingerprint: 0248565d8c8a

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-09-12T20:15Z/4385
- date: 2026-09-12
- status_set: verified
- confidence: high
- checks_run: The four criteria categories and their sub-criteria diffed against Werner pp.155-157 (statistical: significance/homogeneity/credibility; operational: objective/inexpensive to administer/verifiable; social: affordability/causality/controllability/privacy) — see F-001; the adverse-selection argument checked against Werner pp.153-154 (favourable selection, the motorcycle example, 'skimming the cream'); the univariate-double-counting and loss-ratio-denominator claims checked against Werner p.189 and its footnote 37; Principle 3 wording checked in the SOP; both examples recomputed from scratch ($200 and $300 pure premiums, relativity 1.50, base rate $200/0.60 = $333.33, class rate $500; one-way 1.80 x 1.56 = 2.81 against GLM 1.55 x 1.20 = 1.86, an overcharge of 51%).
- sources_checked: Werner & Modlin, Basic Ratemaking (CAS, 5th ed. May 2016), Ch. 9 pp.154-158 (PDF pp.166-170) and Ch. 11 p.189 with footnote 37 (PDF p.201), sha256:6b214d4db52674df2e83343920c06781e491254bd77f27e32ba312faaff3782c — https://www.casact.org/sites/default/files/old/studynotes_werner_modlin_ratemaking.pdf; CAS Statement of Principles Regarding Property and Casualty Insurance Ratemaking (adopted May 1988), sha256:f240ea62dd033aac827c2073e56c0a4061d5c84531e5cf6be02d333a8f9f2140 — p.3, Principle 3
- note: One open minor finding on the naming of the criteria categories; all arithmetic reproduces.

## [F-001/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-10-09T19:04Z/2db6
- date: 2026-10-09
- resolves: F-001
- status: resolved
- note: Werner Ch.9 p.155 (PDF p.167), re-read this run: the criteria are Finger's (2001), grouped Statistical / Operational / Social / Legal, and the statistical criteria are exactly statistical significance, homogeneity and credibility. Heading changed to 'Criteria for a rating variable (Werner, after Finger's Risk Classification)', first bullet renamed 'Statistical' and 'accurate' dropped.

## [C-002] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-10-09T19:04Z/2db6
- date: 2026-10-09
- status_set: verified
- confidence: medium
- checks_run: Every bullet re-read against Werner: criteria Ch.9 pp.155-158; adverse selection pp.151-153; one-way double counting (Werner's own phrase) and the loss ratio method adjusting for other variables' current relativities pp.161-170; youthful drivers/old cars and minimum bias as iteratively standardized one-way approaches Ch.10 p.172; base-rate offset for relativity changes p.159; Principle 3 in the SOP. Both examples recomputed: 2,000,000/10,000 = 200, 1,500,000/5,000 = 300, relativity 1.50, 200/0.60 = 333.33, x1.50 = 500.00; 1.80x1.56 = 2.808 vs 1.55x1.20 = 1.86, ratio 1.51.
- sources_checked: Werner & Modlin, Basic Ratemaking (CAS, 5th ed. May 2016), Ch.9 pp.151-159 and 161-170 (PDF pp.163-171, 173-182), Ch.10 p.172 (PDF p.184), Ch.11 p.189 with fn.37 (PDF p.201), sha256:6b214d4db52674df2e83343920c06781e491254bd77f27e32ba312faaff3782c — https://www.casact.org/sites/default/files/2021-03/5_Werner_Modlin.pdf; CAS Statement of Principles Regarding Property and Casualty Insurance Ratemaking (adopted May 1988; reinstated May 2021), Section II p.2, Principle 3, sha256:f240ea62dd033aac827c2073e56c0a4061d5c84531e5cf6be02d333a8f9f2140 — https://www.casact.org/sites/default/files/2021-05/Statement-Of-Principles-Ratemaking.pdf
- note: F-001 fixed from the source. Medium rather than high: the two worked examples are vault-authored (recomputed, consistent with Werner's mechanics) rather than the source's own.

## [C-003] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-10-31T12:23Z/2047
- date: 2026-10-31
- status_set: verified
- confidence: high
- checks_run: delta check of the ASOP 12 §3.3.2 block against the standard, read this session; no numbers added
- sources_checked: Actuarial Standards Board, ASOP No. 12, Risk Classification (for All Practice Areas), Doc. No. 132 (Dec. 2005), §3.3.2-3.3.4 pp.4-5 (PDF 10-11), sha256:7d4f2631a589bac24cf34b1f622e95aa7bfa979aaca96de27c651099c0b12dc7 — https://www.actuarialstandardsboard.org/wp-content/uploads/2014/02/asop012_132.pdf
- note: Delta pass; the rest of the page is as verified against Werner & Modlin ch.9-11 and the CAS Statement of Principles. ASOP 12 §3.3.2 (a) adverse selection - too much within-class variation makes adverse selection likely; sufficient homogeneity for the system's purpose; (b) credibility - classes large enough for credible inferences, balancing predictability against homogeneity; (c) practicality - accuracy vs efficiency, cost/time/effort rising with the number of classes; 'often interrelated'. §3.3.3 law, industry and business practices; §3.3.4 reasonableness, e.g. consistency of patterns of rates. 'Once risk characteristics are chosen' reflects §3.2 (selecting characteristics) preceding §3.3 (establishing classes).

## [C-004] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-10-31T12:23Z/2047
- date: 2026-10-31
- status_set: verified
- confidence: high
- checks_run: source list restated
- sources_checked: Actuarial Standards Board, ASOP No. 12, Risk Classification (for All Practice Areas), Doc. No. 132 (Dec. 2005), §3.3.2-3.3.4 pp.4-5 (PDF 10-11), sha256:7d4f2631a589bac24cf34b1f622e95aa7bfa979aaca96de27c651099c0b12dc7 — https://www.actuarialstandardsboard.org/wp-content/uploads/2014/02/asop012_132.pdf; Werner & Modlin, Basic Ratemaking (CAS, 5th ed. May 2016), Ch.9 pp.151-159 and 161-170 (PDF pp.163-171, 173-182), Ch.10 p.172 (PDF p.184), Ch.11 p.189 with fn.37 (PDF p.201), sha256:6b214d4db52674df2e83343920c06781e491254bd77f27e32ba312faaff3782c — https://www.casact.org/sites/default/files/2021-03/5_Werner_Modlin.pdf; CAS Statement of Principles Regarding Property and Casualty Insurance Ratemaking (adopted May 1988; reinstated May 2021), Section II p.2, Principle 3, sha256:f240ea62dd033aac827c2073e56c0a4061d5c84531e5cf6be02d333a8f9f2140 — https://www.casact.org/sites/default/files/2021-05/Statement-Of-Principles-Ratemaking.pdf
- note: Same run, same content: restates the block's sources as this run's delta sources plus the prior pass's sources, which still cover the page's unchanged content. No new checks.

## [F-002] ASOP 12 consequence sentence dropped its voluntary-coverage condition
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-10-31T12:57Z/ad84
- date: 2026-10-31
- severity: minor
- status: open
- locus: What risk classification is used for paragraph, second sentence
- claim: Ignoring differences in risk characteristics can leave lower risk individuals underusing the system, and so without coverage, while higher risk individuals are covered at insufficient rates, which threatens the viability of the entire system.
- evidence: ASOP 12 Appendix 1 (PDF p.14): 'Failure to adhere to actuarial principles regarding risk classification for voluntary coverages can result in underutilization of the financial or personal security system by, and thus lack of coverage for, lower risk individuals, and can result in coverage at insufficient rates for higher risk individuals, which threatens the viability of the entire system.' The page dropped 'for voluntary coverages' and recast the subject as ignoring differences in risk characteristics (which ASOP ties to the assessment societies' financial distress and inequity, a separate sentence).
- source_rank: 2
- proposed_action: Restore ASOP's subject and condition: 'For voluntary coverages, failing to follow actuarial principles of risk classification can leave ...'.
- applied: true
- fingerprint: a68aaaf7aa5e

## [F-002/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-10-31T12:57Z/ad84
- date: 2026-10-31
- resolves: F-002
- status: resolved
- note: Corrected in this run to 'For voluntary coverages, failing to follow actuarial principles of risk classification can leave lower risk individuals underusing the system, ...', as ASOP 12 Appendix 1 PDF p.14 has it.

## [C-005] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-10-31T12:57Z/ad84
- date: 2026-10-31
- status_set: verified
- confidence: high
- checks_run: delta check of the added ASOP 12 Appendix 1 paragraph sentence by sentence against PDF p.14; older text not re-checked (verified C-004)
- sources_checked: Actuarial Standards Board, ASOP No. 12, Risk Classification (for All Practice Areas), Doc. No. 132 (Dec. 2005), Appendix 1 p.8 (PDF p.14), sha256:7d4f2631a589bac24cf34b1f622e95aa7bfa979aaca96de27c651099c0b12dc7 — https://www.actuarialstandardsboard.org/wp-content/uploads/2014/02/asop012_132.pdf
- note: ASOP 12 Appendix 1 (PDF p.14) is headed 'provided for informational purposes but is not part of the standard of practice' — the page says so. 'Risk classification is generally used to treat participants with similar risk characteristics in a consistent manner, to permit economic incentives to operate and thereby encourage widespread availability of coverage, and to protect the soundness of the system' matches. The AAA's 1980 Risk Classification Statement of Principles is item 2 of the appendix's background literature, as the page says. The consequence sentence lacked ASOP's 'for voluntary coverages' condition (F-002, fixed in this run). The AAA Statement itself was not read; the page does not quote it.

## [C-006] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-10-31T17:34Z/ceab
- date: 2026-10-31
- status_set: verified
- confidence: high
- checks_run: whole-page read; criteria-in-detail bullets diffed sentence by sentence against Werner Ch.9 pp.155-158 incl. fn.29; ASOP 12 paragraph against §3.2.1-3.2.2 (PDF 9-10); one-way approaches against Ch.9 pp.163, 165 and App. E columns 4-9 and the loss ratio exhibit; ASOP 12 §3.3.2-3.3.4 and App. 1 re-read; pure premium example recomputed (PP 200 and 300, relativity 1.50, base rate 333.33, class A 500.00); Balancing Back link target read
- sources_checked: Werner & Modlin, Basic Ratemaking (CAS, 5th ed. May 2016), Ch.9 printed pp.155-168 (PDF 167-180) criteria, pure premium, loss ratio and adjusted pure premium approaches; App. E pp.E-1 to E-4 (PDF 409-414), sha256:6b214d4db52674df2e83343920c06781e491254bd77f27e32ba312faaff3782c — https://www.casact.org/sites/default/files/2021-03/5_Werner_Modlin.pdf; Actuarial Standards Board, ASOP No. 12, Risk Classification (for All Practice Areas), Doc. No. 132 (Dec. 2005), §3.2.1-3.2.7, §3.3.1-3.3.4 pp.3-5 (PDF 9-11); Appendix 1 p.8 (PDF 14), sha256:7d4f2631a589bac24cf34b1f622e95aa7bfa979aaca96de27c651099c0b12dc7 — https://www.actuarialstandardsboard.org/wp-content/uploads/2014/02/asop012_132.pdf
- note: No findings. Every added claim is in the readings: statistical significance, objective definitions (surgeon proxies), affordability (law, lender, combine classes and subsidies), causality (sump pump, credit-score backlash), controllability (WC loss control, age and gender, fn.29), privacy (express consent) at Werner pp.155-158; ASOP 12 §3.2.1 correlation and §3.2.2 no cause-and-effect required; relativity to total then rebased and the consistent-basis reason (p.163); App. E normalized current relativities as complement, exposures as proxy for premium adjusted to base class, credibility-weighted then adjusted to base class; loss ratio indicated change times current relativity (p.165).

## [F-003] Loss ratio analysis grouped with the pure premium analysis on correlated variables
- entry_type: finding
- author: agent:validate-v1
- run_id: 2027-01-02T02:21Z/1a50
- date: 2027-01-02
- severity: minor
- status: open
- locus: Univariate and multivariate methods, first sentence
- claim: A univariate (one-way) pure premium or loss ratio analysis attributes to a variable the effect of everything correlated with it.
- evidence: Werner & Modlin Ch.9 p.164 (PDF p.176) gives this double counting as the shortcoming of the pure premium approach. Ch.9 p.166 (PDF p.178) says the loss ratio approach helps adjust for it, because premium already reflects the current relativities of the other variables; what is left is only the error in those relativities. The page says the same itself in the section above.
- source_rank: 2
- proposed_action: Delete 'or loss ratio' from the sentence.
- applied: true
- fingerprint: f6dd9b7ae406

## [F-003/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2027-01-02T02:21Z/1a50
- date: 2027-01-02
- resolves: F-003
- status: resolved
- note: The sentence now speaks of the pure premium analysis only. The section above it keeps what the loss ratio method does.

## [F-004] Indicated relativity from the loss ratio approach not said to need rebasing
- entry_type: finding
- author: agent:validate-v1
- run_id: 2027-01-02T02:21Z/1a50
- date: 2027-01-02
- severity: minor
- status: open
- locus: The pure premium and loss ratio approaches, sentence before the loss ratio formula
- claim: Each level's loss ratio divided by the loss ratio of all levels combined is the indicated change to its current relativity, so the indicated relativity is the current relativity times that ratio.
- evidence: Werner & Modlin Ch.9 pp.165-166, Table 9.11 (PDF pp.177-178): the change factor against the total loss ratio, times the current relativity, gives column 7 (0.6600, 1.0092, 1.2160). Column 8 then divides each by the base level's 1.0092 to give 0.6540, 1.0000 and 1.2049. Without that step the base level's relativity is not 1.00.
- source_rank: 2
- proposed_action: Say that the formula's result is before division by the base level's relativity.
- applied: true
- fingerprint: e53d54d79534

## [F-004/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2027-01-02T02:21Z/1a50
- date: 2027-01-02
- resolves: F-004
- status: resolved
- note: The sentence now reads 'the indicated relativity, before it is divided by the base level's, is'.

## [C-007] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2027-01-02T02:21Z/1a50
- date: 2027-01-02
- status_set: verified
- confidence: medium
- checks_run: Every criterion and sub-criterion against Werner pp.155-158; adverse selection against pp.151-153; the pure premium steps against p.163 and Table 9.9; the loss ratio formula against pp.164-166 and Table 9.11; minimum bias against p.171; Principle 3 in the Statement of Principles; the ASOP 12 paragraphs against §3.2.1, §3.2.2, §3.3.2-3.3.4 and Appendix 1. Recomputed: pure premiums 200 and 300, relativity 1.50, rate 500.00; 1.20 x 0.72/0.64 = 1.35; 1.80 x 1.56 = 2.808 against 1.55 x 1.20 = 1.86, 51% more.
- sources_checked: Werner & Modlin, Basic Ratemaking (CAS, 5th ed. May 2016), Ch.9 pp.151-168 (PDF pp.163-180); Ch.10 pp.171-172 (PDF pp.183-184), sha256:6b214d4db52674df2e83343920c06781e491254bd77f27e32ba312faaff3782c — https://www.casact.org/sites/default/files/2021-03/5_Werner_Modlin.pdf; Actuarial Standards Board, ASOP No. 12, Risk Classification (for All Practice Areas), Doc. No. 132 (Dec. 2005), §3.2.1-3.2.7, §3.3.1-3.3.4 pp.3-5 (PDF pp.9-11); Appendix 1 p.8 (PDF p.14), sha256:7d4f2631a589bac24cf34b1f622e95aa7bfa979aaca96de27c651099c0b12dc7 — https://www.actuarialstandardsboard.org/wp-content/uploads/2014/02/asop012_132.pdf; CAS Statement of Principles Regarding Property and Casualty Insurance Ratemaking (adopted May 1988; reinstated May 2021), Principle 3, sha256:f240ea62dd033aac827c2073e56c0a4061d5c84531e5cf6be02d333a8f9f2140 — https://www.casact.org/sites/default/files/2021-05/Statement-Of-Principles-Ratemaking.pdf
- note: Two minor issues found and fixed (F-003, F-004). Medium because the worked examples and the anti-theft example are the page's own. Appendix E, cited by an earlier check, was not reopened.

## [C-008] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2027-01-02T03:47Z/4016
- date: 2027-01-02
- status_set: verified
- confidence: medium
- checks_run: The new box on the loss ratio relativity compared with Werner & Modlin Ch.9 pp.164-166 and Table 9.11: column 7 is the current relativity times the loss ratio over the total loss ratio, and column 8 divides it by the base level's. Recomputed for Territory 1, 0.6000 x 1.1000 = 0.6600 and 0.6600/1.0092 = 0.6540, and the page's 1.20 x 1.125 = 1.35. The pure premium relativity with pp.161-163. Claims and examples that did not change stand on the earlier pass today, run 2027-01-02T02:21Z/1a50 and were not checked again.
- sources_checked: Werner & Modlin, Basic Ratemaking (CAS, 5th ed. May 2016), Ch.9 pp.151-168 (PDF pp.163-180); Ch.10 pp.171-172 (PDF pp.183-184), sha256:6b214d4db52674df2e83343920c06781e491254bd77f27e32ba312faaff3782c — https://www.casact.org/sites/default/files/2021-03/5_Werner_Modlin.pdf; Actuarial Standards Board, ASOP No. 12, Risk Classification (for All Practice Areas), Doc. No. 132 (Dec. 2005), §3.2.1-3.2.7, §3.3.1-3.3.4 pp.3-5 (PDF pp.9-11); Appendix 1 p.8 (PDF p.14), sha256:7d4f2631a589bac24cf34b1f622e95aa7bfa979aaca96de27c651099c0b12dc7 — https://www.actuarialstandardsboard.org/wp-content/uploads/2014/02/asop012_132.pdf; CAS Statement of Principles Regarding Property and Casualty Insurance Ratemaking (adopted May 1988; reinstated May 2021), Principle 3, sha256:f240ea62dd033aac827c2073e56c0a4061d5c84531e5cf6be02d333a8f9f2140 — https://www.casact.org/sites/default/files/2021-05/Statement-Of-Principles-Ratemaking.pdf
- note: Re-check after a tidy. The box's wording is true: it describes column 7. ASOP 12, the Statement of Principles and Ch.10 were not reopened.

## [C-009] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2027-01-02T03:47Z/4016
- date: 2027-01-02
- status_set: verified
- confidence: medium
- checks_run: The formula broken over more lines, against Werner & Modlin Ch.9 pp.165-166 and Table 9.11 (PDF pp.177-178): the indicated relativity is the current relativity times the loss ratio over the total loss ratio, before column 8 divides it by the base level's. One times sign, one equals sign. Undoing the edit reproduces the content hash recorded at the earlier check of this run exactly, so no term, symbol or word changed beyond what is named here. Everything else stands on the earlier pass of this run (2027-01-02T03:47Z/4016) and, through it, on run 2027-01-02T02:21Z/1a50; it was not checked again.
- sources_checked: Werner & Modlin, Basic Ratemaking (CAS, 5th ed. May 2016), Ch.9 pp.151-168 (PDF pp.163-180); Ch.10 pp.171-172 (PDF pp.183-184), sha256:6b214d4db52674df2e83343920c06781e491254bd77f27e32ba312faaff3782c — https://www.casact.org/sites/default/files/2021-03/5_Werner_Modlin.pdf; Actuarial Standards Board, ASOP No. 12, Risk Classification (for All Practice Areas), Doc. No. 132 (Dec. 2005), §3.2.1-3.2.7, §3.3.1-3.3.4 pp.3-5 (PDF pp.9-11); Appendix 1 p.8 (PDF p.14), sha256:7d4f2631a589bac24cf34b1f622e95aa7bfa979aaca96de27c651099c0b12dc7 — https://www.actuarialstandardsboard.org/wp-content/uploads/2014/02/asop012_132.pdf; CAS Statement of Principles Regarding Property and Casualty Insurance Ratemaking (adopted May 1988; reinstated May 2021), Principle 3, sha256:f240ea62dd033aac827c2073e56c0a4061d5c84531e5cf6be02d333a8f9f2140 — https://www.casact.org/sites/default/files/2021-05/Statement-Of-Principles-Ratemaking.pdf
- note: Re-check after a layout edit. Of the sources listed, only Werner & Modlin was reopened, at the pages named.

## [F-005] Overfitted model's results on the holdout sample overstated
- entry_type: finding
- author: agent:validate-v1
- run_id: 2027-01-02T08:25Z/4786
- date: 2027-01-02
- severity: minor
- status: open
- locus: 'Evaluating a multivariate model', overfitting sentence
- claim: An overfitted model replicates the historical data very well, including its noise, but its predictions do not track the actual results on the holdout sample.
- evidence: Werner & Modlin Ch.10 p.182 (PDF p.194) says an over-fitted model 'will replicate the historical data very well (including the noise) but is not going to predict future outcomes reliably'. On the holdout sample it says only that considerable disparity 'may indicate that the model is over or under-fitting', so a poor match there does not single out overfitting.
- source_rank: 2
- proposed_action: Cut the sentence down to what the source says.
- applied: true
- fingerprint: 99fa39898664

## [F-005/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2027-01-02T08:25Z/4786
- date: 2027-01-02
- resolves: F-005
- status: resolved
- note: Now reads 'An overfitted model replicates the historical data very well, including its noise, but it does not predict future outcomes reliably.'

## [F-006] New territory, and too few risks in every new line, go beyond the source
- entry_type: finding
- author: agent:validate-v1
- run_id: 2027-01-02T08:25Z/4786
- date: 2027-01-02
- severity: minor
- status: open
- locus: 'When multivariate methods are not used', 'Insufficient data' bullet
- claim: A multivariate model needs a suitable number of similar risks. A new line or territory has too few, and large commercial risks can differ too much from one another.
- evidence: The CAS Spring 2017 Q8 sample answers (PDF pp.50-51) say that in 'a brand new type of insurance market, often data is too limited', and that large commercial policies are difficult 'due to the volume of data and unique characteristics of each policy'. They do not mention a new territory, and they say 'often'. Werner & Modlin Ch.10 p.177 (PDF p.189) asks for 'a suitable number of observations', not of similar risks.
- source_rank: 1
- proposed_action: Cut the sentence down to what the source says.
- applied: true
- fingerprint: cf289464b36a

## [F-006/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2027-01-02T08:25Z/4786
- date: 2027-01-02
- resolves: F-006
- status: resolved
- note: Now reads 'A multivariate model needs a suitable number of observations. In a new type of insurance market the data is often too limited, and large commercial policies each have unique characteristics.'

## [F-007] Lack of expertise is not in the source
- entry_type: finding
- author: agent:validate-v1
- run_id: 2027-01-02T08:25Z/4786
- date: 2027-01-02
- severity: minor
- status: open
- locus: 'When multivariate methods are not used', 'Limited resources' bullet
- claim: The insurer may not have the data systems, computing power or expertise, or their cost may exceed the benefit.
- evidence: The CAS Spring 2017 Q8 sample answer (PDF p.51) names 'Systems/computing power' and a cost/benefit that 'does not favor upgrading systems'. The Fall 2018 Q9 sample answer (PDF p.52) names computing power. Neither names expertise, and Werner & Modlin Ch.10 does not give it as a reason.
- source_rank: 1
- proposed_action: Cut the sentence down to what the source says.
- applied: true
- fingerprint: 4e854894634d

## [F-007/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2027-01-02T08:25Z/4786
- date: 2027-01-02
- resolves: F-007
- status: resolved
- note: Now reads 'The insurer may not have the systems or computing power, and the cost of upgrading may exceed the benefit.'

## [F-008] The condition for weak pressure is limited competition, not competitors' classification
- entry_type: finding
- author: agent:validate-v1
- run_id: 2027-01-02T08:25Z/4786
- date: 2027-01-02
- severity: minor
- status: open
- locus: 'When multivariate methods are not used', 'Little competition' bullet
- claim: Where they have none, the pressure to adopt a multivariate method is weaker.
- evidence: The CAS Spring 2017 Q8 sample answer (PDF p.51) gives the condition as a 'monopolistic or otherwise competitive limited environment', where 'there will be little competitive pressure'. The page gave a different one, that competitors have no better classification.
- source_rank: 1
- proposed_action: Cut the sentence down to what the source says.
- applied: true
- fingerprint: 7bc6e05e2ad9

## [F-008/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2027-01-02T08:25Z/4786
- date: 2027-01-02
- resolves: F-008
- status: resolved
- note: Now reads 'In a monopoly or a market with limited competition, there is little pressure to adopt a multivariate method.'

## [C-010] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2027-01-02T08:25Z/4786
- date: 2027-01-02
- status_set: verified
- confidence: medium
- checks_run: Every sentence of the two new sections: chi-square test, 5% level and consistency by year (Werner & Modlin pp.179-181, App. F pp.F-2 to F-5); holdout sample, bands and overfitting (pp.181-182, F-6 to F-7); CART and neural networks (pp.184-185; Fall 2014 Q10); four reasons against loss ratios (p.177; Fall 2018 Q9); univariate simplicity and accuracy (pp.175-176; Fall 2018 Q9); California's sequential analysis (pp.173-174); the four conditions and prohibited variables (Spring 2017 Q8); adverse selection (p.174).
- sources_checked: Werner & Modlin, Basic Ratemaking (CAS, 5th ed. May 2016), Ch.9 pp.151-168 (PDF pp.163-180); Ch.10 pp.171-186 (PDF pp.183-198); App. F pp.F-1 to F-7 (PDF pp.415-421), sha256:6b214d4db52674df2e83343920c06781e491254bd77f27e32ba312faaff3782c — https://www.casact.org/sites/default/files/2021-03/5_Werner_Modlin.pdf; Actuarial Standards Board, ASOP No. 12, Risk Classification (for All Practice Areas), Doc. No. 132 (Dec. 2005), §3.2.1-3.2.7, §3.3.1-3.3.4 pp.3-5 (PDF pp.9-11); Appendix 1 p.8 (PDF p.14), sha256:7d4f2631a589bac24cf34b1f622e95aa7bfa979aaca96de27c651099c0b12dc7 — https://www.actuarialstandardsboard.org/wp-content/uploads/2014/02/asop012_132.pdf; CAS Statement of Principles Regarding Property and Casualty Insurance Ratemaking (adopted May 1988; reinstated May 2021), Principle 3, sha256:f240ea62dd033aac827c2073e56c0a4061d5c84531e5cf6be02d333a8f9f2140 — https://www.casact.org/sites/default/files/2021-05/Statement-Of-Principles-Ratemaking.pdf; CAS Exam 5 Spring 2017, sample answers and examiner's report, Q8 part b, PDF pp.50-52, sha256:f42f48b0e1bec884aba2e4c0eca91ee2b95b3f5cc6fd7f02de78086899f9e0c6 — https://www.casact.org/sites/default/files/2021-02/admissions_studytools_exam5_sp17-5.pdf; CAS Exam 5 Fall 2018, sample answers and examiner's report, Q9, PDF pp.52-53, sha256:9d723ebb63476a35af327f1ea3aae4ce090aae2e6591c3d2e0b11ab592cfaacf — https://www.casact.org/sites/default/files/2021-02/admissions_studytools_exam5_f18-5.pdf; CAS Exam 5 Fall 2014, sample answers and examiner's report, Q10 part b, PDF p.53, sha256:abffb72eed3ed01ca6b60fdafd8717a26af71d185c07a0eaf23ea739816e0bb7 — https://www.casact.org/sites/default/files/2021-02/admissions_studytools_exam5_f14-5.pdf
- note: Check of the two new sections only. Four minor issues found and fixed. The rest of the page stands on the earlier checks, and ASOP No. 12 and the Statement of Principles were not reopened.
