---
target: Concepts/Severity.md
created: 2026-09-13
---

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-09-13T04:49Z/9e59
- date: 2026-09-13
- status_set: verified
- confidence: high
- checks_run: Severity = losses / number of claims diffed against Werner Ch. 6 p.94 ('Severity is a measure of the average loss per claim'), with Werner's figure 18,750,000/7,500 = 2,500 recomputed; pure premium = frequency x severity against the same page; the basic-limits/capped-data prescription against Werner Ch. 6 p.117 ('Leveraged Effect of Limits on Severity Trend') and the excess layer trending faster against Werner Ch. 11 p.197, which states the relationship Basic Limits Trend < Total Limits Trend < Increased Limits Trend; the report-year basis for severity triangles is consistent with Friedland Ch. 3 p.42. Both examples recomputed before reading the answers: 4,200,000/600 = 7,000, x 1.20 = 8,400, x 650 = 5,460,000, implied LDF 1.30 = 1.20 x (650/600) exactly; the capped series year-over-year changes recompute to +4.865%, +4.639%, +4.926%, +4.695% (printed 4.9/4.6/4.9/4.7) with a four-year geometric mean of +4.78% (printed 4.8%), and the unlimited series to +11.90%, -7.23%, +35.32%, -11.86% (printed 11.9/-7.2/35.3/-11.9). No findings.
- sources_checked: Werner & Modlin, Basic Ratemaking (CAS, 5th ed. May 2016), Ch. 6 p.94 and p.117 (PDF pp.106, 129), Ch. 11 p.197 (PDF p.209), sha256:6b214d4db52674df2e83343920c06781e491254bd77f27e32ba312faaff3782c — https://www.casact.org/sites/default/files/old/studynotes_werner_modlin_ratemaking.pdf

## [F-001] A fixed deductible does not always leverage severity
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-29T11:49Z/b065
- date: 2026-12-29
- severity: major
- status: open
- locus: trap callout, first and second sentences
- claim: Inflation of r in every loss raises the insurer's severity by more than r under a fixed deductible.
- evidence: The page defines severity as the average cost per claim. With a deductible, only losses above it become claims, and Bahnemann §5.5, Example 5.10 (PDF p.166) works that case: a 10% trend on a Pareto (2; 3,000) loss raises the average claim excess of 5,000 from 8,000 to 8,300, or 3.75%, which is less than 10%. For exponential losses it rises by exactly r, because the exponential is memoryless. What rises by more than r is the expected payment per loss, counting losses below the deductible as zero, and the total paid; the vault's Inflation page says this. Recomputed for a 10% trend and a deductible of 500: exponential mean 1,000 gives +15.1% per loss and +10.0% per payment; Pareto (3; 1,000) gives +17.0% and +6.7%. The sentence on a fixed limit is correct (Bahnemann eq. 2.69, PDF p.81).
- source_rank: 2
- proposed_action: Replace 'the insurer's severity' with 'the insurer's expected payment per loss' for the deductible, and say that the payment per payment need not rise by more than r.
- applied: false
- fingerprint: 9d56e6537b77

## [F-002] Severity is less stable than frequency only when claim sizes vary enough
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-29T11:49Z/b065
- date: 2026-12-29
- severity: minor
- status: open
- locus: Limited severity section, first sentence
- claim: Severity is less stable than frequency at the same volume of data.
- evidence: Loss Data Analytics §9.2.3, eq. 9.6: with Poisson counts, full credibility for severity needs λ(σ/μ)² claims against λ for frequency. Severity is therefore less stable only when the coefficient of variation of a claim exceeds 1. For exponential claims (coefficient 1) the two are equal, and for a gamma with shape above 1 severity is the more stable.
- source_rank: 3
- proposed_action: Add the condition: when claim sizes are highly skewed, with a coefficient of variation above 1.
- applied: false
- fingerprint: 13e331dc23e7

## [F-003] No source found for severity triangles often being built by report year
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-29T11:49Z/b065
- date: 2026-12-29
- severity: minor
- status: open
- locus: Severity development section, last sentence
- claim: Severity triangles are often built by report year, where the claim count does not develop.
- evidence: Friedland Ch. 3 p.42 (PDF p.48) confirms that a report year's count is fixed at the close of the year, and says actuaries often prefer report year data for claims-made lines. It does not say this of severity triangles in general. Its own severity triangles in Ch. 11 are by accident year or half-year (pp.199-200, PDF pp.205-206), and p.194 lists accident, policy, report and calendar year as all usable.
- source_rank: 2
- proposed_action: Limit the sentence to claims-made lines, or say severity triangles can be built by report year.
- applied: false
- fingerprint: 8db968dc2d8d

## [C-002] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-29T11:49Z/b065
- date: 2026-12-29
- status_set: verified
- confidence: low
- checks_run: All wiki-links and heading links resolve. Full pass after the rewrite; every example recomputed in Python before its stated answer was compared. Severity = losses / claims against Werner pp.7 and 94 and Friedland p.194; development of reported severities and ultimate losses as ultimate count times ultimate severity against Friedland pp.194-199; capping at a basic limit against Werner pp.95 and 117; higher limits and increased limits factors against Werner pp.192-193; distortion of averages by large claims against Friedland p.73; inflation under a fixed limit and deductible against Bahnemann. Recomputed: 7,000; 8,400, 5,460,000 and IBNR 1,260,000; unlimited 150,000 and limited 62,500.
- sources_checked: Werner & Modlin, Basic Ratemaking (CAS, 5th ed. May 2016), Ch. 1 p.7 (PDF p.19), Ch. 6 pp.94-95 and 117-118 (PDF pp.106-107, 129-130), Ch. 11 pp.192-193 and 197 (PDF pp.204-205, 209), sha256:6b214d4db52674df2e83343920c06781e491254bd77f27e32ba312faaff3782c — https://www.casact.org/sites/default/files/old/studynotes_werner_modlin_ratemaking.pdf; Friedland, Estimating Unpaid Claims Using Basic Techniques (CAS, Version 3, 2010), Ch. 3 p.42 (PDF p.48), Ch. 6 p.73 (PDF p.79), Ch. 11 pp.194-200 (PDF pp.200-206), sha256:5e9830823346d2001d9bdcebecd0d0d399cac32a9a63d5cf021a6c7f03d50464 — https://www.casact.org/sites/default/files/2021-03/5_Friedland.pdf; Bahnemann, Distributions for Actuaries (CAS Monograph 2), §2.8 eq. 2.67-2.69 and Example 2.15 (a fixed limit damps the trend), PDF p.81; §5.5 eq. 5.19 and Example 5.10 (10% trend on a Pareto loss raises the average claim excess of 5,000 by 3.75%), PDF pp.165-166, sha256:d4d172f9646852ab018ae3f0df95e5fbdbfabda4db55d6d4596977ed2eaa3ef8 — https://www.casact.org/sites/default/files/2021-03/8_Bahnemann.pdf; Frees et al., Loss Data Analytics (open text), Ch. 9 Credibility, §9.2.3 eq. 9.6, sha256:35a840449990c8fda61687ebde4646508b6296ffac3daba18f0181eb2511fa36 — https://openacttexts.github.io/Loss-Data-Analytics/ChapCredibility.html
- note: Confidence is low because a major finding is open: the trap's statement about a fixed deductible is false for severity as the page defines it. The definitions and all three examples check out. Two minor findings are also open.

## [F-001/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-29T11:49Z/b065
- date: 2026-12-29
- resolves: F-001
- status: resolved
- note: Fixed on the page. The trap now speaks of the expected payment per loss, which does rise by more than r. Werner & Modlin, Ch. 6 p.118 (PDF p.130), says deductibles leverage the trend as excess losses do, and the excess trend exceeds the total trend. The new sentence on the average payment above the deductible matches Bahnemann, Example 5.10 (PDF p.166): with a 10% trend it goes from 8,000 to 8,300, a rise of 3.75%. Recomputed for the same Pareto (2; 3,000) loss and 5,000 deductible, the expected payment per loss rises by 16.6%.

## [F-002/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-29T11:49Z/b065
- date: 2026-12-29
- resolves: F-002
- status: resolved
- note: Fixed on the page. The sentence now carries the condition that a claim's coefficient of variation is above 1, and compares with a Poisson frequency at the same number of claims. Loss Data Analytics §9.2.1 and eq. 9.6 give exactly this: the full credibility standard for severity is the Poisson frequency standard times the squared coefficient of variation. 'Poisson' is needed, because the frequency standard is higher for a negative binomial and lower for a binomial.

## [F-003/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-29T11:49Z/b065
- date: 2026-12-29
- resolves: F-003
- status: resolved
- note: Fixed on the page. 'Are often built' is now 'can be built'. Friedland, Ch. 11 p.194 (PDF p.200), lists report year data among the data frequency-severity techniques can use, and Ch. 3 p.42 (PDF p.48) says a report year's number of claims is fixed at the close of the year.

## [C-003] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-29T11:49Z/b065
- date: 2026-12-29
- status_set: verified
- confidence: high
- checks_run: Check of the edits made since the full pass earlier today: the report year sentence, the stability sentence and the deductible trap. Each changed sentence read against Friedland pp.42 and 194, Loss Data Analytics §9.2.1-9.2.3, Bahnemann §2.8 and §5.5, and Werner & Modlin pp.117-118. Bahnemann's Example 5.10 recomputed: 8,000 to 8,300 is 3.75% per claim above the deductible, and 16.6% per loss. The unchanged text was checked in the earlier pass.
- sources_checked: Werner & Modlin, Basic Ratemaking (CAS, 5th ed. May 2016), Ch. 1 p.7 (PDF p.19), Ch. 6 pp.94-95 and 117-118 (PDF pp.106-107, 129-130), Ch. 11 pp.192-193 and 197 (PDF pp.204-205, 209), sha256:6b214d4db52674df2e83343920c06781e491254bd77f27e32ba312faaff3782c — https://www.casact.org/sites/default/files/old/studynotes_werner_modlin_ratemaking.pdf; Friedland, Estimating Unpaid Claims Using Basic Techniques (CAS, Version 3, 2010), Ch. 3 p.42 (PDF p.48), Ch. 6 p.73 (PDF p.79), Ch. 11 pp.194-200 (PDF pp.200-206), sha256:5e9830823346d2001d9bdcebecd0d0d399cac32a9a63d5cf021a6c7f03d50464 — https://www.casact.org/sites/default/files/2021-03/5_Friedland.pdf; Bahnemann, Distributions for Actuaries (CAS Monograph 2), §2.8 eq. 2.67-2.69 and Example 2.15 (a fixed limit damps the trend), PDF p.81; §5.5 eq. 5.19 and Example 5.10 (10% trend on a Pareto loss raises the average claim excess of 5,000 by 3.75%), PDF pp.165-166, sha256:d4d172f9646852ab018ae3f0df95e5fbdbfabda4db55d6d4596977ed2eaa3ef8 — https://www.casact.org/sites/default/files/2021-03/8_Bahnemann.pdf; Frees et al., Loss Data Analytics (open text), Ch. 9 Credibility, §9.2.1 (full credibility for a Poisson frequency) and §9.2.3 eq. 9.6 (severity), sha256:35a840449990c8fda61687ebde4646508b6296ffac3daba18f0181eb2511fa36 — https://openacttexts.github.io/Loss-Data-Analytics/ChapCredibility.html
- note: All three open findings are closed and none is open.

## [C-004] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2027-01-02T05:52Z/7120
- date: 2027-01-02
- status_set: verified
- confidence: high
- checks_run: Checked after an edit for the Exam MAS-I formula sheet. What changed: the box now names limited severity as the average of the capped losses. Checked that statement against the source passages cited, and that no other formula or example on the page changed.
- sources_checked: Bahnemann, Distributions for Actuaries (CAS Monograph 2), PDF pp.53-54, limited severity and eq. 2.6, sha256:d4d172f9646852ab018ae3f0df95e5fbdbfabda4db55d6d4596977ed2eaa3ef8 — https://www.casact.org/sites/default/files/2021-03/8_Bahnemann.pdf
- note: The claims that did not change stand on the earlier passes in this log.
