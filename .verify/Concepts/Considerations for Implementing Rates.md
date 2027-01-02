---
target: Concepts/Considerations for Implementing Rates.md
created: 2026-09-13
---

## [F-001] Cost-of-phasing figure is not reproducible from the stated premise
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-09-13T04:49Z/f8d9
- date: 2026-09-13
- severity: minor
- status: open
- locus: Example 'Phasing a Large Increase', the deficiency calculation
- claim: If the book earns $40,000,000 and the shortfall is 9.1% of premium, the deficiency is roughly $40,000,000 x 0.091/1.20 = $3,000,000.
- evidence: Independent recomputation (rank 5 -- falsifies, does not confirm). The premise is a book earning $40M for a year at a level 9.1% below what the indication supports. Direct computations: premium required at the adequate level is $40M x 1.091 = $43.64M, so the shortfall is $3.64M; alternatively, reading the $40M as premium at the fully indicated level gives $40M x (1 - 1.10/1.20) = $3.33M. The page's divisor of 1.20 has no stated basis and matches neither reading ($40M x 0.091 / 1.20 = $3.03M), so the '$3,000,000' is not reproducible from the premise even as a rounded figure. For reference, Werner Ch.14 printed pp.263-264 (PDF pp.275-276) measures exactly this kind of shortfall directly in the fundamental insurance equation: its simple example compares the $235 average premium the company can charge with the $250 indicated and reports the resulting profit provision of -0.1%. The two other numbers in this example check out: 1.20/1.10 - 1 = +9.09%, and the Off-Balancing example is exact (1.060/1.035 = 1.0242; $480 x 1.0242 = $491.62; 1.06 x 1.035 = +9.7%).
- source_rank: 5
- proposed_action: State the basis for the 1.20 divisor or recompute the deficiency from the premise (~$3.3M-$3.6M on the two natural readings).
- applied: false
- fingerprint: 3e1337c92b0a

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-09-13T04:49Z/f8d9
- date: 2026-09-13
- status_set: verified
- confidence: medium
- checks_run: Non-pricing levers checked against Werner Ch.14 printed p.264: expense reduction; 'tighten the underwriting criteria or non-renew policies that have grossly inadequate premium'; coverage level change ('a homeowners insurer may adjust the policy to exclude coverage for mold losses... equivalent to a rate level increase'); and 'better loss control procedures' with the workers compensation medical-management/return-to-work example -- so all four of the page's bullets are sourced, as is the framing that companies in constrained markets 'rely on the information to improve profitability through these non-pricing solutions' (Ch.13 p.256). The off-balance display matches Werner p.276: 'The final term of the equation, which is the reciprocal of one plus the change in average rate differential, is commonly referred to as the off-balance factor.' Rate capping and its knock-on base-rate adjustment are Werner pp.280-281 (worked example: off-balance 0.9749 = 1/(1+2.57%), cap at 20%, base rate up 0.87% to cover the $8,459 shortfall). Recomputed the page's examples before reading them: 1.20/1.10-1 = +9.09% -> +9.1% correct; off-balance 1.060/1.035 = 1.024155 -> 1.0242, $480 x 1.0242 = $491.62, and the check 1.0242 x 1.035 = 1.0600, and 1.06 x 1.035 = 1.0971 = +9.7% -- all correct. Medium confidence because the phasing example's deficiency figure does not reproduce from its own premise (F-001).
- sources_checked: Werner & Modlin, Basic Ratemaking (CAS, 5th ed. May 2016), Ch.14 'Implementation', printed pp.263-264, 276 and 280-281 (PDF pp.275-276, 288, 292-293), and Ch.13 printed p.256 (PDF p.268), sha256:6b214d4db52674df2e83343920c06781e491254bd77f27e32ba312faaff3782c — https://www.casact.org/sites/default/files/old/studynotes_werner_modlin_ratemaking.pdf

## [F-001/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-10-09T19:04Z/2db6
- date: 2026-10-09
- resolves: F-001
- status: resolved
- note: Recomputed: 1.20/1.10 - 1 = 9.09%; with the $40M earned at the +10% level the deficiency is 40,000,000 x 0.0909 = $3.64M (Werner Ch.14 pp.263-264 measures the same gap directly in the fundamental insurance equation). The unexplained /1.20 is removed and the figure changed from ~$3,000,000 to ~$3,640,000.

## [C-002] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-10-09T19:04Z/2db6
- date: 2026-10-09
- status_set: verified
- confidence: medium
- checks_run: Non-pricing levers re-read against Werner p.264 — expense reduction added (it was missing), 'agency compensation' and 'claims handling' wording replaced by Werner's marketing and loss-control items. Base-rate display relabelled to Werner's 'change in average rate differential' (p.276, off-balance factor = reciprocal). Capping bullet rewritten to Werner's relativity capping (pp.280-283) and premium transition rule (p.284: 15% cap, 1.20/1.15 - 1 = 4.3%; base rate over whole period vs end of transition; overlapping transitions) — the unsourced 'two rate levels tracked for on-levelling' removed. Practical-constraints paragraph tied to Ch.13 systems constraints, Ch.14 communication, and the Ch.6 trend period running from the proposed effective date. Distribution-shift remark rewritten to Werner p.285. Examples recomputed: $3.64M; 1.060/1.035 = 1.0242, 480 x 1.0242 = 491.62, 1.06 x 1.035 = 1.097.
- sources_checked: Werner & Modlin, Basic Ratemaking (CAS, 5th ed. May 2016), Ch.14 pp.263-264, 276-285 (PDF pp.275-276, 288-297); Ch.13 pp.241-243, 256 (PDF pp.253-255, 268); Ch.6 p.113 (PDF p.125), sha256:6b214d4db52674df2e83343920c06781e491254bd77f27e32ba312faaff3782c — https://www.casact.org/sites/default/files/2021-03/5_Werner_Modlin.pdf
- note: F-001 fixed. Medium: worked examples are vault-authored.

## [C-003] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-10-31T17:32Z/b3a4
- date: 2026-10-31
- status_set: verified
- confidence: medium
- checks_run: Additions diffed: capping reasons vs Ch.14 p.283 ('reduce the probability that the insured shops for a better deal'; 'a regulation or law may limit the increase'); approximated average rate differential vs pp.272-274 (S approximated as the product of exposure-weighted average differentials; additive discounts subtracted from one; distributional bias as the shortcoming, $217.96 vs $218.07); competitive comparisons vs Ch.13 pp.247-248 (sample risks / market basket fn.46, quoted risks, existing insureds; base rate advantage). Rest unchanged since 2026-10-09.
- sources_checked: Werner & Modlin, Basic Ratemaking (CAS, 5th ed. May 2016), Ch. 13 pp. 247-248 (PDF pp. 259-260); Ch. 14 pp. 263-264, 272-274, 283 (PDF pp. 275-276, 284-286, 295), sha256:6b214d4db52674df2e83343920c06781e491254bd77f27e32ba312faaff3782c — https://www.casact.org/sites/default/files/2021-03/5_Werner_Modlin.pdf
- note: Clean pass on the additions. Medium: vault-authored examples.

## [C-004] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2027-01-02T02:21Z/1a50
- date: 2027-01-02
- status_set: verified
- confidence: medium
- checks_run: Base rate formula without additive premium and the off-balance factor compared with pp.275-276; the capped relativity with Tables 14.10-14.11; transition rules with pp.283-284; the in-force distribution and uneven profitability with pp.284-285; the approximated average differential and distributional bias with pp.272-275; non-pricing solutions with pp.263-264; competitive comparisons with Ch.13 pp.247-248; communication with pp.286-287. Recomputed: 1.0242, $491.59, +9.7%; 1.20/(0.9749 x 1.15) x 0.80 = 0.8563, $8,459/$975,889 = 0.87%; 1.20/1.15 = 4.3%; 9.1% and $3.64 million.
- sources_checked: Werner & Modlin, Basic Ratemaking (CAS, 5th ed. May 2016), Ch.13 pp.247-248, 256 (PDF pp.259-260, 268); Ch.14 pp.263-264, 271-276, 279-287 (PDF pp.275-276, 283-288, 291-299), sha256:6b214d4db52674df2e83343920c06781e491254bd77f27e32ba312faaff3782c — https://www.casact.org/sites/default/files/2021-03/5_Werner_Modlin.pdf
- note: Whole page re-read after its rewrite; nothing wrong found. Medium: two examples are the page's own.

## [C-005] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2027-01-02T03:47Z/4016
- date: 2027-01-02
- status_set: verified
- confidence: medium
- checks_run: The new box on the base rate compared with Werner & Modlin Ch.14 pp.275-276, where the same result follows when there is no current or proposed additive premium. Recomputed 1.060/1.035 = 1.0242 and $491.59. The split transition-rule paragraph with pp.283-284, and the capping example with pp.280-281. Claims and examples that did not change stand on the earlier pass today, run 2027-01-02T02:21Z/1a50 and were not checked again.
- sources_checked: Werner & Modlin, Basic Ratemaking (CAS, 5th ed. May 2016), Ch.13 pp.247-248, 256 (PDF pp.259-260, 268); Ch.14 pp.263-264, 271-276, 279-287 (PDF pp.275-276, 283-288, 291-299), sha256:6b214d4db52674df2e83343920c06781e491254bd77f27e32ba312faaff3782c — https://www.casact.org/sites/default/files/2021-03/5_Werner_Modlin.pdf
- note: Re-check after a tidy. The box's condition is the source's and nothing was lost in the split. Ch.13 and Ch.14 pp.263-264, 271 and 285-287 were not reopened.

## [C-006] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2027-01-02T03:47Z/4016
- date: 2027-01-02
- status_set: verified
- confidence: medium
- checks_run: The formula broken over more lines, against Werner & Modlin Ch.14 p.276 (PDF p.288): with the current and proposed additive premium zero, the base rate changes by one plus the overall change over one plus the change in average rate differential. Undoing the edit reproduces the content hash recorded at the earlier check of this run exactly, so no term, symbol or word changed beyond what is named here. Everything else stands on the earlier pass of this run (2027-01-02T03:47Z/4016) and, through it, on run 2027-01-02T02:21Z/1a50; it was not checked again.
- sources_checked: Werner & Modlin, Basic Ratemaking (CAS, 5th ed. May 2016), Ch.13 pp.247-248, 256 (PDF pp.259-260, 268); Ch.14 pp.263-264, 271-276, 279-287 (PDF pp.275-276, 283-288, 291-299), sha256:6b214d4db52674df2e83343920c06781e491254bd77f27e32ba312faaff3782c — https://www.casact.org/sites/default/files/2021-03/5_Werner_Modlin.pdf
- note: Re-check after a layout edit. Of the sources listed, only Werner & Modlin was reopened, at the pages named.
