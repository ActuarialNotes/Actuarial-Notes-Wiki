---
target: Concepts/Rating Algorithm.md
created: 2026-09-13
---

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-09-13T04:49Z/f8d9
- date: 2026-09-13
- status_set: verified
- confidence: high
- checks_run: Werner printed p.16 lists what a rating algorithm specifies -- the order in which rating variables are applied, 'how the effect of rating variables is applied in the calculation of premium (e.g., multiplicative, additive, or some unique mathematical expression)', the existence of maximum and minimum premiums (or maximum discount/surcharge), and 'specifics associated with any rounding that takes place' -- which is precisely the page's claim that order, rounding and capping are part of the algorithm rather than implementation detail. The WGIC examples (pp.27-28, 32) show the algorithm as an ordered chain of multiplicative relativities and credits, an additive expense constant, and a minimum-premium floor applied last, with rounding 'to the nearest penny after each step'. The multiplicative-from-log-link claim is Werner Ch.10 p.176: the output of a multiplicative GLM is 'a series of multipliers -- much like the insurance industry is accustomed to using in rating algorithms and rating manuals'. Recomputed both examples before reading the answers. Walk: 500 x 1.20 x 0.90 = 540.00; +25 = 565.00; x0.90 = 508.50; max(508.50, 400) = 508.50. Reordered: 540.00 x 0.90 = 486.00, +25 = 511.00; difference 2.50 -- as stated. Relativity change: 0.95/0.85 = 1.11765 = +11.8%; 355 x 1.11765 = 396.76, still below the 400 floor; capped policies 620 x 1.10 = 682; current 3,400x620 + 600x400 = 2,108,000 + 240,000 = 2,348,000; new 3,400x682 + 600x400 = 2,318,800 + 240,000 = 2,558,800; 2,558,800/2,348,000 - 1 = +8.98% -> +9.0%. Every figure reproduces. Noted but not filed: the header formula puts Fees outside (1-D) while the example adds a $25 policy fee inside it -- consistent if the fee is read as one of the additive terms A_j, which the example labels it. LaTeX balanced; links and embed resolve.
- sources_checked: Werner & Modlin, Basic Ratemaking (CAS, 5th ed. May 2016), Ch.2 'Rating Manuals', printed pp.13, 16, 27-28 and 31-32 (PDF pp.25, 28, 39-40, 43-44), and Ch.10 printed p.176 (PDF p.188), sha256:6b214d4db52674df2e83343920c06781e491254bd77f27e32ba312faaff3782c — https://www.casact.org/sites/default/files/old/studynotes_werner_modlin_ratemaking.pdf

## [F-001] Minimum-premium policies said to need a higher minimum to reach the intended level
- entry_type: finding
- author: agent:validate-v1
- run_id: 2027-01-02T02:21Z/1a50
- date: 2027-01-02
- severity: minor
- status: open
- locus: Example on the 11.8% relativity increase, last point
- claim: The capped policies need a second year to reach the intended level, and the minimum-premium policies never get there until the minimum itself is raised.
- evidence: Recomputed from the example: the new relativity puts these policies' rated premium at 355 x 0.95/0.85 = $396.76, and they pay the $400 minimum. They already pay more than the new relativity calls for, so raising the minimum would only move them further from it.
- source_rank: 5
- proposed_action: Say that they pay the minimum for as long as their rated premium is below it.
- applied: true
- fingerprint: bb4a4d402ba0

## [F-001/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2027-01-02T02:21Z/1a50
- date: 2027-01-02
- resolves: F-001
- status: resolved
- note: The clause now reads 'the minimum-premium policies pay $400 for as long as their rated premium is below it'. The 9.0% answer is unchanged.

## [F-002] Separate algorithm for each coverage stated as a rule
- entry_type: finding
- author: agent:validate-v1
- run_id: 2027-01-02T02:21Z/1a50
- date: 2027-01-02
- severity: nit
- status: open
- locus: Lead section, sentence after the list
- claim: A product with several coverages has a separate algorithm for each.
- evidence: Werner & Modlin Ch.2 p.16 (PDF p.28): 'If the insurance product contains multiple coverages, then separate rating algorithms by coverage may apply.'
- source_rank: 2
- proposed_action: Change 'has' to 'may have'.
- applied: true
- fingerprint: b2c41cc2e103

## [F-002/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2027-01-02T02:21Z/1a50
- date: 2027-01-02
- resolves: F-002
- status: resolved
- note: Changed to 'may have a separate algorithm for each'.

## [C-002] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2027-01-02T02:21Z/1a50
- date: 2027-01-02
- status_set: verified
- confidence: medium
- checks_run: Definition, place in the rating manual and the four instructions against Werner pp.13-16; base risk p.14; multipliers and addends p.15; the formula's shape against the workers compensation algorithm p.32 (relativities and credits, then the expense constant, then the minimum); multiplicative GLM output Ch.10 p.176. Recomputed: 540.00, 565.00, 508.50 and 511.00, difference 2.50; 11.8%, 396.76, 2,348,000, 2,558,800 and +9.0%.
- sources_checked: Werner & Modlin, Basic Ratemaking (CAS, 5th ed. May 2016), Ch.2 pp.13-16, 28, 31-32 (PDF pp.25-28, 40, 43-44); Ch.10 p.176 (PDF p.188), sha256:6b214d4db52674df2e83343920c06781e491254bd77f27e32ba312faaff3782c — https://www.casact.org/sites/default/files/2021-03/5_Werner_Modlin.pdf
- note: Two small issues found and fixed (F-001, F-002). Medium: the general formula, the advice on re-rating, and the remarks on renewal capping and system limits are the page's own, as are the examples. Werner pp.27 and 31, cited before, give further examples of the same kind; p.27 was not reopened.

## [C-003] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2027-01-02T03:47Z/4016
- date: 2027-01-02
- status_set: verified
- confidence: medium
- checks_run: Only a paragraph split. Multipliers and addends, and the explicit instructions, compared with Werner & Modlin Ch.2 p.15; an expense constant added after the multiplicative factors with p.32; multiplicative GLM output with Ch.10 p.176. Claims and examples that did not change stand on the earlier pass today, run 2027-01-02T02:21Z/1a50 and were not checked again.
- sources_checked: Werner & Modlin, Basic Ratemaking (CAS, 5th ed. May 2016), Ch.2 pp.13-16, 28, 31-32 (PDF pp.25-28, 40, 43-44); Ch.10 p.176 (PDF p.188), sha256:6b214d4db52674df2e83343920c06781e491254bd77f27e32ba312faaff3782c — https://www.casact.org/sites/default/files/2021-03/5_Werner_Modlin.pdf
- note: Re-check after a split; nothing lost. Ch.2 pp.13-14, 16, 28 and 31 were not reopened.
