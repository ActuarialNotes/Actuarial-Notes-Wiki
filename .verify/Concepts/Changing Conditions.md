---
target: Concepts/Changing Conditions.md
created: 2026-10-31
---

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-10-31T13:31Z/75be
- date: 2026-10-31
- status_set: verified
- confidence: high
- checks_run: definition and the development technique's assumptions vs Ch. 7 p. 96; internal/external change list vs Ch. 4 p. 44 and the interview questions pp. 45-50 (claims, underwriting, data processing, reinsurance, senior management incl. marketing); the four 'which estimate each change biases' bullets vs the Ch. 15 p. 349 table (increasing claim ratios: dev 602 = true 602, EC -843, BF-rep 439, BF-paid 159, CC 506; case strengthening: dev-rep 501, BF-rep 458, CC 470 vs true 253, paid and EC = 253; product mix: every method below 2,391); responses vs Ch. 13 pp. 283-284 (data selection/rearrangement, homogeneous groups, B-S adjustments) and Ch. 10 p. 177 (Cape Cod on-level/trend/tort-reform adjustment); both examples recomputed (11.6M, 10.0M, 10.8M, 10.0M; true IBNR 4.2M); links resolve
- sources_checked: Friedland, Estimating Unpaid Claims Using Basic Techniques (CAS, 2010), Ch. 4 pp. 44-50 (understanding the environment; interview questions); Ch. 6 pp. 63-77; Ch. 7 pp. 96-105 (assumptions, Scenarios 1-4, product mix); Ch. 8 pp. 137-139; Ch. 9 pp. 157-161; Ch. 10 pp. 177-179; Ch. 13 pp. 283-284; Ch. 15 p. 349 (summary table of estimated IBNR), sha256:5e9830823346d2001d9bdcebecd0d0d399cac32a9a63d5cf021a6c7f03d50464 — https://www.casact.org/sites/default/files/2021-03/5_Friedland.pdf
- note: Every claim checked against Friedland; no discrepancy found.

## [C-002] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-10-31T17:32Z/cde6
- date: 2026-10-31
- status_set: verified
- confidence: high
- checks_run: BF bullet: Ch.9 p.152 'reporting and payment patterns used in the BF methods are the same as those selected in the development method'; Fall 2015 Q22(b) examiner's report (rank 1): BF 'inappropriate because the changing severity would also impact the % unreported', sample answers 'use report year data' / 'use a F-S technique and modify the severity'; Ch.13 p.283 report-year substitution; Ch.11 p.204 regulatory-reform adjustment. Payment-date bullet: Ch.5 p.55 incremental cells = amounts paid in each 12-month calendar period; Spring 2017 Q23(a) sample answer (rank 1) 'Adjust the paid claims before 12/31/2014' and examiner's common errors (adjusting post-decision payments; not carrying the 2013/2014-diagonal adjustment into later cumulative cells); Ch.8 p.133 restate as if in new legal environment; writer's 10% example checked (cells on the change year's and earlier diagonals x1.10, later left) and the bank's Q23 recomputed (468, 582, 510; 1,050/468 etc.; 619 x 3.09375 = 1,915); rest of page unchanged since this morning's pass
- sources_checked: Friedland, Estimating Unpaid Claims Using Basic Techniques (CAS, 2010), Ch.5 p.55-56 (PDF 61-62) incremental paid triangle by calendar period; Ch.8 p.133 (PDF 139) reform restatement; Ch.9 p.152 (PDF 158) BF uses the development technique's patterns; Ch.11 pp.204, 209-210 (PDF 210, 215-216) reform-adjusted and trended severities; Ch.13 p.283 (PDF 289) report-year data after a legal shift, sha256:5e9830823346d2001d9bdcebecd0d0d399cac32a9a63d5cf021a6c7f03d50464 — https://www.casact.org/sites/default/files/2021-03/5_Friedland.pdf; CAS Exam 5 Spring 2017 — sample answers and examiner's report, Q23 part a, pp.88-89, sha256:f42f48b0e1bec884aba2e4c0eca91ee2b95b3f5cc6fd7f02de78086899f9e0c6 — https://www.casact.org/sites/default/files/2021-02/admissions_studytools_exam5_sp17-5.pdf; CAS Exam 5 Fall 2015 — sample answers and examiner's report, Q22 part b, p.85, sha256:a3367c88f08abf0726c14d2034c8772c03594cbcf07494b93b35b6433dbca42c — https://www.casact.org/sites/default/files/2021-02/admissions_studytools_exam5_f15-5.pdf
- note: The writer's flagged payment-date restatement is a fair general statement: no single Friedland page prints the procedure, but the CAS Spring 2017 Q23 sample answer and examiner's report (rank 1) apply exactly it, and Ch.5 supplies why it works on incremental cells. Kept; content shared with FAM/ASTAM untouched.

## [F-001] Every technique is said to understate for growth in a slower-developing segment, without the higher claim ratio that causes part of it
- entry_type: finding
- author: agent:validate-v1
- run_id: 2027-01-02T03:00Z/6066
- date: 2027-01-02
- severity: major
- status: open
- locus: table of biases, last column heading, and the last sentence of the paragraph under the table
- claim: Growth in a slower-developing segment: Expected claims understates; A shift toward a faster-developing segment does the reverse of the last column ... and the techniques overstate.
- evidence: In Friedland's example the growing segment also has a higher claim ratio: 80% for commercial automobile against 70% for private passenger (Ch.7 p.104, PDF p.110). Her reason for the expected claims shortfall is that ratio: 'since commercial automobile has a higher ultimate claim ratio, the actuary needs to modify the expected claim ratio assumption. Without such modification, the estimated IBNR from both the expected claims and the Bornhuetter-Ferguson methods proves inadequate' (Ch.9 p.160, PDF p.166). The expected claims technique uses no development pattern, so slower development alone does not change its estimate.
- source_rank: 2
- proposed_action: Add the higher claim ratio to the column heading, and limit the last sentence to the techniques that use the factors.
- applied: true
- fingerprint: 808db762028b

## [F-001/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2027-01-02T03:00Z/6066
- date: 2027-01-02
- resolves: F-001
- status: resolved
- note: The heading is now 'Growth in a slower-developing segment with a higher claim ratio', and the sentence on the opposite shift ends 'the techniques that use them overstate' (Friedland pp.104, 160).

## [F-002] Friedland is said to run every technique through faster settlement
- entry_type: finding
- author: agent:validate-v1
- run_id: 2027-01-02T03:00Z/6066
- date: 2027-01-02
- severity: minor
- status: open
- locus: sentence before the table of biases
- claim: Friedland runs each technique, unadjusted, through these changes.
- evidence: The book's scenarios are rising claim ratios, stronger case reserves, both together and a changing product mix (Ch.7 pp.98, 103; table in Ch.15 p.349, PDF p.355). None is a change in settlement speed. The entries in the faster settlement column follow from Ch.13 p.292 (PDF p.298), where 'the rate of settlement has increased, and thus, an unadjusted paid claim development method would likely result in an overstated unpaid claim estimate'.
- source_rank: 2
- proposed_action: Except faster settlement from the sentence.
- applied: true
- fingerprint: 5077172360c4

## [F-002/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2027-01-02T03:00Z/6066
- date: 2027-01-02
- resolves: F-002
- status: resolved
- note: Now reads 'through all of these changes except faster settlement'.

## [F-003] Four responses are all credited to Berquist and Sherman
- entry_type: finding
- author: agent:validate-v1
- run_id: 2027-01-02T03:00Z/6066
- date: 2027-01-02
- severity: minor
- status: open
- locus: 'Responding to a change', first sentence
- claim: Berquist and Sherman's responses, as Friedland presents them, are:
- evidence: Friedland Ch.13 p.283 (PDF p.289): 'Berquist and Sherman present two alternatives for the actuary in addressing such situations: Treat problem areas through data selection and rearrangement; Treat problem areas through data adjustment'. Putting the expected claim ratio on the current level comes from Chs. 8 and 10 (pp.133, 176), not from them.
- source_rank: 2
- proposed_action: Name their two responses, and give the change to the a priori as an addition.
- applied: true
- fingerprint: 3c850d9ae8c7

## [F-003/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2027-01-02T03:00Z/6066
- date: 2027-01-02
- resolves: F-003
- status: resolved
- note: Now reads 'Berquist and Sherman respond by selecting and rearranging the data or by adjusting it. With a change to the a priori, the responses are:'.

## [C-003] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2027-01-02T03:00Z/6066
- date: 2027-01-02
- status_set: verified
- confidence: medium
- checks_run: Internal and external changes (pp.44-50), assumptions of each technique (pp.96-97), every cell of the bias table against p.349 or, for faster settlement, p.292; case strengthening (pp.101-102, 158, 178); policy year, report year and homogeneous groups (p.283); retention and development (p.95); legal change against the Fall 2015 Q22 sample answers and report; restating payments before a date against Spring 2017 Q23. Recomputed: 2.000, 11,600,000, 10,000,000, 10,800,000, 10,000,000; 7,000,000/0.70 = 10,000,000 and 10,800,000; reform factor 0.80.
- sources_checked: Friedland, Estimating Unpaid Claims Using Basic Techniques (CAS, Version 3, July 2010), Ch.4 pp.44-50 (PDF pp.50-56); Ch.5 pp.55-56 (PDF pp.61-62) incremental paid triangle by calendar period; Ch.7 pp.95-105 (PDF pp.101-111) assumptions, scenarios and product mix; Ch.8 pp.133, 137-138 (PDF pp.139, 143-144); Ch.9 pp.152, 158-160 (PDF pp.158, 164-166); Ch.10 pp.176, 178-179 (PDF pp.182, 184-185); Ch.11 pp.204, 209-210 (PDF pp.210, 215-216); Ch.13 pp.283-284, 292 (PDF pp.289-290, 298); Ch.14 pp.331-332 (PDF pp.337-338); Ch.15 p.349 (PDF p.355), sha256:5e9830823346d2001d9bdcebecd0d0d399cac32a9a63d5cf021a6c7f03d50464 — https://www.casact.org/sites/default/files/2021-03/5_Friedland.pdf; CAS Exam 5 Spring 2017 — sample answers and examiner's report, Q23 part a, pp.88-89, sha256:f42f48b0e1bec884aba2e4c0eca91ee2b95b3f5cc6fd7f02de78086899f9e0c6 — https://www.casact.org/sites/default/files/2021-02/admissions_studytools_exam5_sp17-5.pdf; CAS Exam 5 Fall 2015 — sample answers and examiner's report, Q22 part b, p.85, sha256:a3367c88f08abf0726c14d2034c8772c03594cbcf07494b93b35b6433dbca42c — https://www.casact.org/sites/default/files/2021-02/admissions_studytools_exam5_f15-5.pdf
- note: One major and two minors corrected to Friedland. Medium because the examples, the reading of a gap between paid and reported estimates and the two ways of handling new reinsurance terms are the page's own reasoning.

## [C-004] Comment
- entry_type: comment
- author: agent:validate-v1
- run_id: 2027-01-02T03:00Z/6066
- date: 2027-01-02
- note: Second check of the correction to F-001 by a different agent from the one that made it: Friedland p.160 (PDF p.166) says the expected claims IBNR is inadequate because commercial automobile 'has a higher ultimate claim ratio'. The book runs only the slower segment. The limit on the opposite case follows from the expected claims technique using no development pattern. The page agrees.

## [F-004] It was unclear which technique understates after a legal change raises severity
- entry_type: finding
- author: agent:validate-v1
- run_id: 2027-01-02T03:47Z/4016
- date: 2027-01-02
- severity: minor
- status: open
- locus: 'Responding to a change', paragraph on a legal change that lowers severity, last sentence
- claim: One that raises severity makes it understate, and the development technique recognizes the change only as it emerges in the claims.
- evidence: The sentence follows one about the Bornhuetter-Ferguson technique, so 'it' reads as that technique. The CAS Exam 5 Fall 2019 sample answers to Q23 (PDF p.84), on a reform that raised severity, say it of the development technique: 'Historical loss development factors were too low. With the increase in severity, the estimate as of 2015 was too low.' They call Bornhuetter-Ferguson 'Stable because the expected claims ratio would have been selected to incorporate increase in severity.' Friedland has no example of a legal change that raises severity. Ch.7 p.96 (PDF p.102) says only that after a major reform past development may not predict future claims.
- source_rank: 1
- proposed_action: Replace 'it' with 'the development technique'.
- applied: true
- fingerprint: 74f060e25a69

## [F-004/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2027-01-02T03:47Z/4016
- date: 2027-01-02
- resolves: F-004
- status: resolved
- note: Now reads 'A legal change that raises severity makes the development technique understate, and the technique recognizes the change only as it emerges in the claims.'

## [C-005] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2027-01-02T03:47Z/4016
- date: 2027-01-02
- status_set: verified
- confidence: medium
- checks_run: The corrected sentence against the CAS Fall 2019 Q23 sample answers (PDF pp.84-85); a legal change that lowers severity against the Fall 2015 Q22 report (PDF pp.84-85); payments before a date against the Spring 2017 Q23 report (PDF pp.88-89); the split paragraph under the table against Friedland pp.101-102, 104-105, 158-160, 178-179 (PDF pp.107-108, 110-111, 164-166, 184-185). Claims the tidy did not change stand on the earlier pass of 2027-01-02, run 2027-01-02T03:00Z/6066, and were not re-checked here.
- sources_checked: Friedland, Estimating Unpaid Claims Using Basic Techniques (CAS, Version 3, July 2010), Ch.4 pp.44-50 (PDF pp.50-56); Ch.5 pp.55-56 (PDF pp.61-62) incremental paid triangle by calendar period; Ch.7 pp.95-105 (PDF pp.101-111) assumptions, scenarios and product mix; Ch.8 pp.133, 137-138 (PDF pp.139, 143-144); Ch.9 pp.152, 158-160 (PDF pp.158, 164-166); Ch.10 pp.176, 178-179 (PDF pp.182, 184-185); Ch.11 pp.204, 209-210 (PDF pp.210, 215-216); Ch.13 pp.283-284, 292 (PDF pp.289-290, 298); Ch.14 pp.331-332 (PDF pp.337-338); Ch.15 p.349 (PDF p.355), sha256:5e9830823346d2001d9bdcebecd0d0d399cac32a9a63d5cf021a6c7f03d50464 — https://www.casact.org/sites/default/files/2021-03/5_Friedland.pdf; CAS Exam 5 Spring 2017 — sample answers and examiner's report, Q23 part a, pp.88-89, sha256:f42f48b0e1bec884aba2e4c0eca91ee2b95b3f5cc6fd7f02de78086899f9e0c6 — https://www.casact.org/sites/default/files/2021-02/admissions_studytools_exam5_sp17-5.pdf; CAS Exam 5 Fall 2015 — sample answers and examiner's report, Q22 part b, p.85, sha256:a3367c88f08abf0726c14d2034c8772c03594cbcf07494b93b35b6433dbca42c — https://www.casact.org/sites/default/files/2021-02/admissions_studytools_exam5_f15-5.pdf; CAS Exam 5 Fall 2019, sample answers and examiner's report, Q23, pp.84-85, sha256:51609658f7f72676944585c38f8eb3bbb52fcdafc58070de5524051435100df0 — https://www.casact.org/sites/default/files/2021-02/admissions_studytools_exam5_f19-5.pdf
- note: One unclear pronoun corrected. The reworded sentence on the diagnostics says what it said before.

## [C-006] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2027-01-02T08:25Z/4786
- date: 2027-01-02
- status_set: verified
- confidence: medium
- checks_run: The new passage and formula against the sample answers to Spring 2019 Q19 (PDF p.79). Recomputed with f = 1 - 0.20 = 0.80: 625 + 0.80 x (1,285 x 1.385 - 625) = 1,549, and for Bornhuetter-Ferguson 625 + 0.80 x (660 + 1,500 x (1 - 1/1.385)) = 1,486, which the key prints as 1,487 from rounded steps. The report lists as mistakes reducing paid claims, and not reducing the case reserves or the IBNR.
- sources_checked: Friedland, Estimating Unpaid Claims Using Basic Techniques (CAS, Version 3, July 2010), Ch.4 pp.44-50 (PDF pp.50-56); Ch.5 pp.55-56 (PDF pp.61-62) incremental paid triangle by calendar period; Ch.7 pp.95-105 (PDF pp.101-111) assumptions, scenarios and product mix; Ch.8 pp.133, 137-138 (PDF pp.139, 143-144); Ch.9 pp.152, 158-160 (PDF pp.158, 164-166); Ch.10 pp.176, 178-179 (PDF pp.182, 184-185); Ch.11 pp.204, 209-210 (PDF pp.210, 215-216); Ch.13 pp.283-284, 292 (PDF pp.289-290, 298); Ch.14 pp.331-332 (PDF pp.337-338); Ch.15 p.349 (PDF p.355), sha256:5e9830823346d2001d9bdcebecd0d0d399cac32a9a63d5cf021a6c7f03d50464 — https://www.casact.org/sites/default/files/2021-03/5_Friedland.pdf; CAS Exam 5 Spring 2017 — sample answers and examiner's report, Q23 part a, pp.88-89, sha256:f42f48b0e1bec884aba2e4c0eca91ee2b95b3f5cc6fd7f02de78086899f9e0c6 — https://www.casact.org/sites/default/files/2021-02/admissions_studytools_exam5_sp17-5.pdf; CAS Exam 5 Fall 2015 — sample answers and examiner's report, Q22 part b, p.85, sha256:a3367c88f08abf0726c14d2034c8772c03594cbcf07494b93b35b6433dbca42c — https://www.casact.org/sites/default/files/2021-02/admissions_studytools_exam5_f15-5.pdf; CAS Exam 5 Fall 2019, sample answers and examiner's report, Q23, pp.84-85, sha256:51609658f7f72676944585c38f8eb3bbb52fcdafc58070de5524051435100df0 — https://www.casact.org/sites/default/files/2021-02/admissions_studytools_exam5_f19-5.pdf; CAS Exam 5 Spring 2019, sample answers and examiner's report, Q19, PDF p.79, sha256:528ef0f6936b8ab1fbd373dde3fb2b3d065aeb0cd04cc443b136c052195d79c6 — https://www.casact.org/sites/default/files/2021-02/admissions_studytools_exam5_sp19-5.pdf
- note: Check of the new passage only. No issues found. The case outstanding must also be from before the change; the page covers this by defining unpaid claims as the estimate before the change. The other sources were not reopened.

## [C-007] Correction to the check above
- entry_type: comment
- author: agent:validate-v1
- run_id: 2027-01-02T08:25Z/4786
- date: 2027-01-02
- note: The Bornhuetter-Ferguson recomputation is 1,486.57, which rounds to the sample answers' 1,487. The check above gives it as 1,486 and puts the difference down to rounded steps, which is wrong. There is no difference.
