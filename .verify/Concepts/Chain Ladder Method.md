---
target: Concepts/Chain Ladder Method.md
created: 2026-10-31
---

## [F-001] Data-driven claim overlooks benchmark factors and selection judgment
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-10-31T13:29Z/3355
- date: 2026-10-31
- severity: minor
- status: open
- locus: Further points, third bullet
- claim: It is entirely data-driven: nothing external — premium, exposure, rate level or judgment about the year — enters the estimate.
- evidence: Friedland, Estimating Unpaid Claims Using Basic Techniques (CAS, 2010) Ch.7 says the opposite on two counts: PDF p.94 (printed 88) — when the insurer's own experience has limited credibility 'there may be a need to supplement ... with certain benchmarks', including industry development patterns; PDF p.102 (printed 96) — for a new line or a small insurer 'the development technique is still often used ... actuaries ... rely on benchmark patterns'; PDF p.95 (printed 89) — 'We use actuarial judgment to select these factors'. Premium and rate level do not enter, which is the true part. sha256:5e9830823346d2001d9bdcebecd0d0d399cac32a9a63d5cf021a6c7f03d50464 — https://www.casact.org/sites/default/files/2021-03/5_Friedland.pdf
- source_rank: 2
- proposed_action: Narrow the bullet to premium/exposure/a priori: the method uses no expected-loss input, but factor selection is judgmental and may use external benchmark patterns.
- applied: false
- fingerprint: c19b6aa40f24

## [F-002] Cross-check labelled 'corrected treatment' uses the uncorrected diagonal
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-10-31T13:29Z/3355
- date: 2026-10-31
- severity: nit
- status: open
- locus: Example 'Where the Chain Ladder Breaks', BF cross-check
- claim: BF as a cross-check, using the corrected treatment: $4,500,000 + 0.6875 × 0.65 × $14,000,000 = $10,756,000
- evidence: Recomputed (rank 5): 4,500,000 + 0.6875 × 9,100,000 = 10,756,250, so the arithmetic is right, but the $4.5M reported figure includes the $1.5M shock claim — it is the uncorrected diagonal, not 'the corrected treatment'. BF takes reported at face value (Friedland Ch.9, PDF p.159, printed 153: 'Ultimate Claims = Actual Reported Claims + (Expected Claims) x (% Unreported)'), so the label, not the number, is what is off.
- source_rank: 5
- proposed_action: Drop 'using the corrected treatment', or say BF is applied to the reported figure as it stands.
- applied: false
- fingerprint: b168837223cf

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-10-31T13:29Z/3355
- date: 2026-10-31
- status_set: verified
- confidence: high
- checks_run: independent recomputation of both worked examples (CDFs 1.081/1.265/1.898, ultimates 1,108/1,139/1,186, IBNR 883; 14.4M, 11.8M, 10,756,250); assumptions diffed against Friedland Ch.7 key assumptions (PDF p.90) and 'When the Development Technique Works' (PDF pp.101-103); leverage/immature-year claim against PDF p.103
- sources_checked: Friedland, Estimating Unpaid Claims Using Basic Techniques (CAS, 2010), Ch.7 Development Technique, PDF pp.90-103 (printed 84-97): key assumptions, mechanics, when it works, sha256:5e9830823346d2001d9bdcebecd0d0d399cac32a9a63d5cf021a6c7f03d50464 — https://www.casact.org/sites/default/files/2021-03/5_Friedland.pdf; Friedland, Estimating Unpaid Claims Using Basic Techniques (CAS, 2010), Ch.9, PDF p.158-159 (printed 152-153), sha256:5e9830823346d2001d9bdcebecd0d0d399cac32a9a63d5cf021a6c7f03d50464 — https://www.casact.org/sites/default/files/2021-03/5_Friedland.pdf
- note: Formulas, assumptions and both examples agree with Friedland Ch.7; one minor overstatement and one nit left open for the maintainer.

## [F-003] The test of the chain ladder factor uses the wrong regression
- entry_type: finding
- author: agent:validate-v1
- run_id: 2027-01-02T03:00Z/6066
- date: 2027-01-02
- severity: major
- status: open
- locus: section 'The chain ladder in Exam 7', sentence 3
- claim: Testing the model checks that this factor, the slope of next-age claims on current claims, is significant.
- evidence: Venter p.814 (PDF p.8): 'it is only the incrementals that are being predicted ... In a cumulative-to-cumulative regression, the significance of the difference of the factor from unity is what needs to be tested.' His factor is applied to the cumulative losses to estimate the next period's incremental losses (p.808, PDF p.2). CAS Exam 7 Spring 2018 Q10 regresses the incremental loss at 24 months on the cumulative loss at 12 months. The slope of cumulative claims at the next age on current claims can pass a test against zero even when the new claims do not depend on the claims to date.
- source_rank: 2
- proposed_action: Describe the factor tested as the slope of the next period's incremental claims on the claims to date.
- applied: true
- fingerprint: 76d87bd07d1a

## [F-003/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2027-01-02T03:00Z/6066
- date: 2027-01-02
- resolves: F-003
- status: resolved
- note: The clause now reads 'the slope of the next period's incremental claims on the claims to date', which is Venter's f(d) and the regression in the Spring 2018 question.

## [F-004] Bornhuetter-Ferguson is described as the additive model
- entry_type: finding
- author: agent:validate-v1
- run_id: 2027-01-02T03:00Z/6066
- date: 2027-01-02
- severity: minor
- status: open
- locus: section 'The chain ladder in Exam 7', last sentence
- claim: An additive model, in which the future emergence does not depend on the claims to date, is the Bornhuetter-Ferguson alternative.
- evidence: Venter p.828 (PDF p.22) treats them separately: the Bornhuetter-Ferguson methods 'take expected emergence in each period to be a percentage of ultimate losses', while the Cape Cod and additive chain ladder methods assume years with low or high losses to date 'will have the same expected future dollar development'. The Spring 2018 Exam 7 Q10 answers describe the additive model as not linked to loss to date, without calling it Bornhuetter-Ferguson.
- source_rank: 2
- proposed_action: Remove 'is the Bornhuetter-Ferguson alternative'.
- applied: true
- fingerprint: 0132822e6d28

## [F-004/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2027-01-02T03:00Z/6066
- date: 2027-01-02
- resolves: F-004
- status: resolved
- note: The sentence now describes the additive model only, as the Spring 2018 Exam 7 Q10 answers do.

## [F-001/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2027-01-02T03:00Z/6066
- date: 2027-01-02
- resolves: F-001
- status: resolved
- note: The sentence is gone. The page now says the method uses no premium, exposure or a priori expectation, and that 'Selecting the factors still takes judgment, and a small or new book uses benchmark patterns', which is Friedland Ch.7 pp.88-89, 96 (PDF pp.94-95, 102).

## [F-002/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2027-01-02T03:00Z/6066
- date: 2027-01-02
- resolves: F-002
- status: resolved
- note: The Bornhuetter-Ferguson cross-check and its label are no longer on the page.

## [C-002] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2027-01-02T03:00Z/6066
- date: 2027-01-02
- status_set: verified
- confidence: medium
- checks_run: Whole page read: definition, key and implicit assumptions (p.84), seven steps, CDFs and ultimate claims (pp.85-92), IBNR and unpaid claims (pp.92-93), when the technique works, leverage (pp.95-97), effect of stronger case reserves and of a mix change (pp.101-105), removal of large claims (p.73), Exam 7 paragraph against Venter and the Spring 2018 answers. Recomputed: 1,161,875 and 53.8%; factors 1.522, 1.500, 1.511, 1.171; CDFs 1.050, 1.230, 1.859; ultimates 1,076, 1,107, 1,162; IBNR 795; 1,107,000, 207,000, 300,000, 507,000; 14.4M at 103%, 4.8M, 9.6M, 11.1M at 79%; trap 1,673.
- sources_checked: Friedland, Estimating Unpaid Claims Using Basic Techniques (CAS, Version 3, July 2010), Ch.7 pp.84-105 (PDF pp.90-111); Ch.6 p.73 (PDF p.79); Ch.9 pp.152-155 (PDF pp.158-161), sha256:5e9830823346d2001d9bdcebecd0d0d399cac32a9a63d5cf021a6c7f03d50464 — https://www.casact.org/sites/default/files/2021-03/5_Friedland.pdf; Venter, Testing the Assumptions of Age-to-Age Factors (PCAS 1998), pp.808-814, 816, 828-831 (PDF pp.2-8, 10, 22-25), sha256:58523222aa33f1b8c82455818e8c2da1b8f24aee7d83badf8c88d2f71a638dcb — https://www.casact.org/sites/default/files/database/proceed_proceed98_980807.pdf; CAS Exam 7 Spring 2018, sample answers and examiner's report, Q10 (PDF pp.67-69), sha256:b5f6e6454919cfb04da8295ac4a70c89af58e770707daa4faf575bdca8a4fa6b — https://www.casact.org/sites/default/files/2021-03/18-7_0.pdf
- note: One major and one minor finding opened, fixed and closed; F-001 and F-002 closed. Medium: the examples are the page's own, and the effects of faster recording and of longer-tailed claims on the factors are short deductions from Friedland's assumptions.

## [C-003] Comment
- entry_type: comment
- author: agent:validate-v1
- run_id: 2027-01-02T03:00Z/6066
- date: 2027-01-02
- note: Second check of the correction to F-003 by a different agent from the one that made it: Venter p.814 (PDF p.8) says 'it is only the incrementals that are being predicted', and that a cumulative regression must test the factor's difference from one. The page agrees.

## [C-004] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2027-01-02T03:47Z/4016
- date: 2027-01-02
- status_set: verified
- confidence: medium
- checks_run: Split paragraph on leverage, large claims and where the method works against Friedland pp.96-97 (PDF pp.102-103); assumptions and case strengthening against pp.95-98, 101-102 (PDF pp.101-104, 107-108). Claims the tidy did not change stand on the earlier pass of 2027-01-02, run 2027-01-02T03:00Z/6066, and were not re-checked here.
- sources_checked: Friedland, Estimating Unpaid Claims Using Basic Techniques (CAS, Version 3, July 2010), Ch.7 pp.84-105 (PDF pp.90-111); Ch.6 p.73 (PDF p.79); Ch.9 pp.152-155 (PDF pp.158-161), sha256:5e9830823346d2001d9bdcebecd0d0d399cac32a9a63d5cf021a6c7f03d50464 — https://www.casact.org/sites/default/files/2021-03/5_Friedland.pdf; Venter, Testing the Assumptions of Age-to-Age Factors (PCAS 1998), pp.808-814, 816, 828-831 (PDF pp.2-8, 10, 22-25), sha256:58523222aa33f1b8c82455818e8c2da1b8f24aee7d83badf8c88d2f71a638dcb — https://www.casact.org/sites/default/files/database/proceed_proceed98_980807.pdf; CAS Exam 7 Spring 2018, sample answers and examiner's report, Q10 (PDF pp.67-69), sha256:b5f6e6454919cfb04da8295ac4a70c89af58e770707daa4faf575bdca8a4fa6b — https://www.casact.org/sites/default/files/2021-03/18-7_0.pdf
- note: Paragraphs were split with no sentence changed. Not reopened: Venter and the Exam 7 Spring 2018 report.
