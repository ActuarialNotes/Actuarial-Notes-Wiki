---
target: Concepts/Claims Processing Changes.md
created: 2026-10-31
---

## [F-001] BF listed as a method that does not depend on the recent diagonal
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-10-31T13:31Z/75be
- date: 2026-10-31
- severity: major
- status: open
- locus: example 'Two Changes at Once', answer item 2
- claim: Lean on methods that do not depend on the triangle's recent diagonal at all: the expected claims technique and BF with an externally derived ELR.
- evidence: Friedland Ch. 9 p. 158: BF ultimate = actual reported (or paid) claims + expected unreported (unpaid); in Scenario 3 'the reported Bornhuetter-Ferguson technique produces an estimate of IBNR that is greater than the actual IBNR' because the CDFs rise with case strengthening; Ch. 15 p. 349 table: BF-reported 458 vs true 253. Only the expected claims technique is unaffected (253). BF depends on the latest diagonal and on the distorted CDFs even with an external ELR.
- source_rank: 2
- proposed_action: Delete BF from that list (done).
- applied: true
- fingerprint: 2d2a5569edc1

## [F-001/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-10-31T13:31Z/75be
- date: 2026-10-31
- resolves: F-001
- status: resolved
- note: Removed 'and [[Bornhuetter-Ferguson Method|BF]] with an externally derived ELR' from the list; the expected claims technique is the one method Friedland shows unaffected.

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-10-31T13:31Z/75be
- date: 2026-10-31
- status_set: verified
- confidence: medium
- checks_run: diagonal effect vs Ch. 6 p. 75 ('effect on the entire portfolio of outstanding claims'); disposal rate and avg case O/S as the two diagnostics vs Ch. 6 and Ch. 13; direction of bias vs Ch. 7 and Ch. 13 p. 291; method list vs Chs. 9 and 15; disposal-rate frequency-severity vs Ch. 11; links resolve
- sources_checked: Friedland, Estimating Unpaid Claims Using Basic Techniques (CAS, 2010), Ch. 4 pp. 44-47; Ch. 6 pp. 68-76 (management reports, closed-to-reported, average values, CNP, footnote 29); Ch. 7 pp. 96-103; Ch. 9 p. 158; Ch. 11 p. 206; Ch. 13 pp. 283-293; Ch. 15 p. 349, sha256:5e9830823346d2001d9bdcebecd0d0d399cac32a9a63d5cf021a6c7f03d50464 — https://www.casact.org/sites/default/files/2021-03/5_Friedland.pdf
- note: One major error fixed (F-001). 'The intuitive answer is usually the wrong sign' is the page's own commentary.

## [F-002] A rise in average case outstanding is read as proof of stronger reserves while settlement is also speeding up
- entry_type: finding
- author: agent:validate-v1
- run_id: 2027-01-02T03:00Z/6066
- date: 2027-01-02
- severity: minor
- status: open
- locus: second example, second point of the answer
- claim: The average case outstanding rising faster than trend shows case reserves strengthened, which overstates reported development.
- evidence: Friedland Ch.6 p.76 (PDF p.82): 'before accepting that there has been a change in the adequacy of case outstanding, we must ask what effect, if any, is the change in claims settlement having on the average case outstanding. If smaller claims are settling more quickly, we are then left with only the more complex and more expensive claims. This, in and of itself, would lead to an increase down the columns in the average case outstanding.' In this example the disposal rate has risen from 57% to 71%, so part of the rise may come from settlement.
- source_rank: 2
- proposed_action: Say the rise points to stronger case reserves, and that faster settlement may account for part of it.
- applied: true
- fingerprint: 423be88b968d

## [F-002/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2027-01-02T03:00Z/6066
- date: 2027-01-02
- resolves: F-002
- status: resolved
- note: Now reads 'points to stronger case reserves, which overstate reported development. Part of the rise may come from the faster settlement, which leaves the more expensive claims open' (Friedland p.76).

## [C-002] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2027-01-02T03:00Z/6066
- date: 2027-01-02
- status_set: verified
- confidence: medium
- checks_run: Whole page: kinds of change (pp.44-48), which triangle each channel distorts (pp.96-97, 101-102), effect on every open accident year (p.71), disposal rate (p.206), average case outstanding (p.72), each row of the diagnostic table (pp.68, 71-72, 75), large and small claims (p.284), ALAE payment timing (interview question 14, p.46), paid factors after a settlement speed-up (p.292), expected claims unaffected by case adequacy (p.138). Both examples' direction of bias worked through.
- sources_checked: Friedland, Estimating Unpaid Claims Using Basic Techniques (CAS, Version 3, July 2010), Ch.4 pp.44-48 (PDF pp.50-54): changes in claims management and the interview questions; Ch.6 pp.68-76 (PDF pp.74-82): paid-to-reported, closed-to-reported, average case outstanding, footnote 29; Ch.7 pp.96-97, 101-102 (PDF pp.102-103, 107-108); Ch.8 p.138 (PDF p.144); Ch.9 p.158 (PDF p.164); Ch.11 p.206 (PDF p.212); Ch.13 pp.283-292 (PDF pp.289-298); Ch.15 p.349 (PDF p.355), sha256:5e9830823346d2001d9bdcebecd0d0d399cac32a9a63d5cf021a6c7f03d50464 — https://www.casact.org/sites/default/files/2021-03/5_Friedland.pdf
- note: One minor corrected to Friedland p.76. Medium because the examples and the cushioning of reported claims when payments speed up are the page's own reasoning.

## [C-003] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2027-01-02T03:47Z/4016
- date: 2027-01-02
- status_set: verified
- confidence: medium
- checks_run: Split paragraph on large and small claims against Friedland p.284 (PDF p.290); changes in handling against p.71 footnote 29 (PDF p.77) and the questions for a claims executive on p.46 (PDF p.52). Claims the tidy did not change stand on the earlier pass of 2027-01-02, run 2027-01-02T03:00Z/6066, and were not re-checked here.
- sources_checked: Friedland, Estimating Unpaid Claims Using Basic Techniques (CAS, Version 3, July 2010), Ch.4 pp.44-48 (PDF pp.50-54): changes in claims management and the interview questions; Ch.6 pp.68-76 (PDF pp.74-82): paid-to-reported, closed-to-reported, average case outstanding, footnote 29; Ch.7 pp.96-97, 101-102 (PDF pp.102-103, 107-108); Ch.8 p.138 (PDF p.144); Ch.9 p.158 (PDF p.164); Ch.11 p.206 (PDF p.212); Ch.13 pp.283-292 (PDF pp.289-298); Ch.15 p.349 (PDF p.355), sha256:5e9830823346d2001d9bdcebecd0d0d399cac32a9a63d5cf021a6c7f03d50464 — https://www.casact.org/sites/default/files/2021-03/5_Friedland.pdf
- note: Paragraphs were split with no sentence changed. The other Friedland pages cited were reopened only in part.
