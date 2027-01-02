---
target: Concepts/IBNR.md
created: 2026-10-31
---

## [F-001] Claim count triangle is one way, not the only way, to split pure IBNR from IBNER
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-10-31T13:30Z/1f80
- date: 2026-10-31
- severity: minor
- status: open
- locus: bullet 3, line 22
- claim: Splitting the two requires a claim count triangle: develop counts to ultimate, subtract reported counts to get unreported claims, and value them at an expected severity.
- evidence: Friedland Ch.17 p.389 (PDF 395) gives the counts-times-severity test as 'One method', and footnote 92: 'actuaries may rely on report year analysis, frequency-severity techniques, or other approaches to estimate the proportion of total IBNR that is pure IBNR. Actuaries often rely on judgment for this allocation.' Ch.3 p.42 (PDF 48): report year data can 'test the adequacy of case outstanding on known claims'.
- source_rank: 2
- proposed_action: Change 'requires' to present the count method as one approach and name the alternatives from fn.92. Needs rewording — left for an author.
- applied: false
- fingerprint: 76e282cda73f

## [F-002] 'No pure IBNR' on a claims-made book is stated without Friedland's exceptions
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-10-31T13:30Z/1f80
- date: 2026-10-31
- severity: minor
- status: open
- locus: bullet 6, line 25
- claim: A claims-made book has no pure IBNR by construction — every claim in a report year is already reported — so its IBNR is entirely IBNER.
- evidence: Friedland Ch.3 p.42 (PDF 48): the number of claims in a report year is fixed at the close of the year 'other than for claims reported but not recorded', and 'some claims-made policies have extended reporting endorsements that may not be coded as a new policy, and hence development beyond 12 months may be possible even for annual policies'. Ch.1 p.14 (PDF 20): broad IBNR also includes claims in transit and reopened claims. Ch.12 p.265 (PDF 271) says only that claims-made claims for a period are known at its end.
- source_rank: 2
- proposed_action: Qualify the bullet with the claims-in-transit and extended-reporting exceptions. Needs rewording — left for an author.
- applied: false
- fingerprint: 18995ab633c0

## [F-003] Unsourced: late-reported claims tend to be smaller
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-10-31T13:30Z/1f80
- date: 2026-10-31
- severity: minor
- status: open
- locus: Example 'Splitting Pure IBNR from IBNER', answer, line 64
- claim: The 8,000 expected severity on unreported claims is usually below the average reported severity, because late-reported claims tend to be smaller.
- evidence: Not in Friedland (full-text search of 'late reported'/'late-reported': PDF pp.66, 101, 429). Its only general statement about late reporting, Pinto and Gogol quoted at p.95 (PDF 101), attributes slow excess development in part to late-reported claims, which does not support the claim. Stated as fact with no source.
- source_rank: 2
- proposed_action: Source it or remove the sentence.
- applied: false
- fingerprint: c0b646951b16

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-10-31T13:30Z/1f80
- date: 2026-10-31
- status_set: verified
- confidence: medium
- checks_run: Broad/narrow IBNR and IBNER definitions vs p.14; IBNR = ultimate - reported, unpaid = case + IBNR vs p.80; method roles (CL, BF, expected claims) vs Ch.7-9; split method vs p.389 and fn.92; claims-made vs p.42 and Ch.12; both examples recomputed independently (800,000; 400,000; 700,000; 1,400,000; 480,000; 920,000; 66%) — agree.
- sources_checked: Friedland, Estimating Unpaid Claims Using Basic Techniques (CAS, Version 3, July 30 2010), Ch.1 pp.13-14 (PDF 19-20); Part 3 intro pp.79-80 (PDF 85-86); Ch.3 p.42 (PDF 48); Ch.7 p.95 (PDF 101); Ch.17 pp.388-389 (PDF 394-395), sha256:5e9830823346d2001d9bdcebecd0d0d399cac32a9a63d5cf021a6c7f03d50464 — https://www.casact.org/sites/default/files/2021-03/5_Friedland.pdf
- note: Definitions and formulas check against Friedland. Three minor findings stay open: the count triangle is one way to split IBNR, not the only one; the claims-made bullet lacks Friedland's exceptions; and the late-reported severity claim has no source.

## [F-001/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2027-01-02T03:00Z/6066
- date: 2027-01-02
- resolves: F-001
- status: resolved
- note: The page now calls the claim count method one method and names report year analysis, frequency-severity techniques and judgment (Friedland p.389 and footnote 92).

## [F-002/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2027-01-02T03:00Z/6066
- date: 2027-01-02
- resolves: F-002
- status: resolved
- note: The page now says claims reported but not recorded, and extended reporting endorsements not coded as new policies, can add claims after the period ends (Friedland p.42).

## [F-003/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2027-01-02T03:00Z/6066
- date: 2027-01-02
- resolves: F-003
- status: resolved
- note: The sentence about late-reported claims being smaller is no longer on the page.

## [F-004] The 50% and 100% split was given as the classical ULAE technique's standard step
- entry_type: finding
- author: agent:validate-v1
- run_id: 2027-01-02T03:00Z/6066
- date: 2027-01-02
- severity: minor
- status: open
- locus: IBNR on claims-made coverage and report years, second paragraph
- claim: In the classical technique for unpaid ULAE, the ULAE ratio is applied in full to pure IBNR and at 50% to the case outstanding plus IBNER.
- evidence: Friedland Ch.17 p.388 (PDF p.394): the technique's step is 'Apply 50% of the selected ULAE ratio to case outstanding and 100% of the selected ULAE ratio to IBNR', the broad IBNR. Page 389 (PDF p.395) adds the split as what the actuary would do 'theoretically'. In her example the two give $27.8 million and $21.1 million.
- source_rank: 2
- proposed_action: Say 'in theory' before the split.
- applied: true
- fingerprint: b9be1d5b27cb

## [F-004/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2027-01-02T03:00Z/6066
- date: 2027-01-02
- resolves: F-004
- status: resolved
- note: The sentence now begins 'In theory', as Friedland does on p.389.

## [F-005] The table of IBNR formulas did not say which CDF it uses
- entry_type: finding
- author: agent:validate-v1
- run_id: 2027-01-02T03:00Z/6066
- date: 2027-01-02
- severity: minor
- status: open
- locus: IBNR under the reserving methods, table
- claim: Bornhuetter-Ferguson IBNR is Expected Claims x (1 - 1/CDF), with the CDF not named as the reported one.
- evidence: Friedland Ch.9 p.153 (PDF p.159): the percentage unreported is '1.00 minus the inverse of the cumulative reported claim development factor', and the paid CDF gives the percentage unpaid. Page 155, footnote 55 (PDF p.161): expected unreported claims equal the estimated IBNR 'for the reported Bornhuetter-Ferguson projection'. With a paid CDF the table's Bornhuetter-Ferguson row gives expected unpaid claims instead.
- source_rank: 2
- proposed_action: Say that the table applies to methods run on reported claims with the reported CDF.
- applied: true
- fingerprint: f11862b8e7d7

## [F-005/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2027-01-02T03:00Z/6066
- date: 2027-01-02
- resolves: F-005
- status: resolved
- note: The sentence above the table now says the methods are applied to reported claims, with the CDF for reported claims.

## [F-006] The case outstanding technique was said to develop only claims with a case reserve
- entry_type: finding
- author: agent:validate-v1
- run_id: 2027-01-02T03:00Z/6066
- date: 2027-01-02
- severity: minor
- status: open
- locus: IBNR under the reserving methods, paragraph after the table
- claim: The technique develops only claims that already carry a case reserve.
- evidence: Friedland Ch.12 p.265 (PDF p.271): the method assumes 'claims activity related to IBNR is related consistently to claims already reported'. Page 267 (PDF p.273) takes estimated IBNR from it as projected ultimate claims less reported claims, so late-reported claims are in the projection, in proportion to case outstanding.
- source_rank: 2
- proposed_action: State the assumption in Friedland's terms.
- applied: true
- fingerprint: 43262bea6815

## [F-006/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2027-01-02T03:00Z/6066
- date: 2027-01-02
- resolves: F-006
- status: resolved
- note: The sentence now states Friedland's assumption (p.265).

## [C-002] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2027-01-02T03:00Z/6066
- date: 2027-01-02
- status_set: verified
- confidence: medium
- checks_run: Broad and narrow IBNR, IBNER and the four components compared with Friedland p.14; IBNR and unpaid claims identities with p.80; claim count method and alternatives with p.389 and footnote 92; claims-made and report year statements with pp.42-43; ULAE percentages with pp.388-389; each row of the methods table with Ch.7 to 9; case outstanding technique with p.265. Recomputed $800,000, $400,000, $700,000; $1,400,000, 60 claims, $9,643, $578,571, $821,429.
- sources_checked: Friedland, Estimating Unpaid Claims Using Basic Techniques (CAS, Version 3, July 2010), Ch.1 pp.13-14 (PDF pp.19-20); Ch.3 pp.42-43 (PDF pp.48-49); Part 3 introduction pp.79-80 (PDF pp.85-86); Ch.7 p.95 (PDF p.101), sha256:5e9830823346d2001d9bdcebecd0d0d399cac32a9a63d5cf021a6c7f03d50464 — https://www.casact.org/sites/default/files/2021-03/5_Friedland.pdf; Friedland, Estimating Unpaid Claims Using Basic Techniques (CAS, Version 3, July 2010), Ch.9 pp.153-155, 160 (PDF pp.159-161, 166); Ch.12 pp.265-267 (PDF pp.271-273); Ch.14 p.332 (PDF p.338); Ch.17 pp.388-389 (PDF pp.394-395), sha256:5e9830823346d2001d9bdcebecd0d0d399cac32a9a63d5cf021a6c7f03d50464 — https://www.casact.org/sites/default/files/2021-03/5_Friedland.pdf
- note: Whole page re-read after its rewrite. Three older findings are closed because the page now carries what they asked for. Three new minor errors were corrected. Medium: the examples are the page's own.
