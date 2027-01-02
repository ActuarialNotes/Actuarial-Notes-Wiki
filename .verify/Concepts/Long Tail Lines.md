---
target: Concepts/Long Tail Lines.md
created: 2026-10-31
---

## [F-001] Example applies a 'tail factor' as the whole CDF
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-10-31T13:28Z/eaf1
- date: 2026-10-31
- severity: minor
- status: open
- locus: example 'Leverage in the Tail Factor', stem
- claim: Stem says two actuaries select tail factors of 3.50 and 3.75 'against the same age-to-age factors', then multiplies reported at 36 months by the tail factor alone.
- evidence: If age-to-age factors beyond 36 months apply as well, the 36-to-ultimate CDF is their product times the tail factor (Friedland Ch. 7 p.89, PDF 95: the tail factor is the 'To Ult' factor selected after the age-to-age factors; Ch. 14 Exhibit I Sheet 1, PDF 339: the 'CDF to Ultimate' row is the cumulative product of the selected age-to-age factors and the tail), so ultimate is not reported × tail. The arithmetic as written (10,500,000 vs 11,250,000; 7.1% vs 10.0%) is right only if 3.50 and 3.75 are the 36-to-ultimate CDFs. Rank 5 internal inconsistency.
- source_rank: 5
- proposed_action: Call 3.50 and 3.75 the selected 36-to-ultimate CDFs (differing only in the tail), or show the product.
- applied: false
- fingerprint: df69a490291b

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-10-31T13:28Z/eaf1
- date: 2026-10-31
- status_set: verified
- confidence: medium
- checks_run: definition and line examples vs Friedland p.15 and Part 3 intro (med mal, WC, GL incl. products and E&O); BF for leveraged immature long-tail years vs Ch. 9; frequency-severity more used for long-tail vs Ch. 11; investment income / lower UW profit vs W&M Ch. 7; Reported % = 1/CDF vs Ch. 14 exhibit; both examples recomputed
- sources_checked: Friedland, Estimating Unpaid Claims Using Basic Techniques (CAS, 2010), Ch. 1 p.15 (PDF p.21); Part 3 intro pp.79-80 (PDF pp.85-86); Ch. 9 p.155 (PDF p.161); Ch. 11 p.194 (PDF p.200); Ch. 14 p.333 (PDF p.339, percent reported = 1/CDF), sha256:5e9830823346d2001d9bdcebecd0d0d399cac32a9a63d5cf021a6c7f03d50464 — https://www.casact.org/sites/default/files/2021-03/5_Friedland.pdf; Werner & Modlin, Basic Ratemaking (CAS, 5th ed. May 2016), Ch. 7 p.138 (PDF p.150), sha256:6b214d4db52674df2e83343920c06781e491254bd77f27e32ba312faaff3782c — https://www.casact.org/sites/default/files/2021-03/5_Werner_Modlin.pdf
- note: Agrees with Friedland and W&M. One minor internal inconsistency in the first example left open.

## [F-001/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2027-01-02T03:00Z/6066
- date: 2027-01-02
- resolves: F-001
- status: resolved
- note: The example it described is no longer on the page. The present example multiplies the age-to-age factors and the 36-to-ultimate factor, 2.40 x 1.45 x 1.60 = 5.568, as Friedland Ch.7 pp.90-91 (PDF pp.96-97) does.

## [F-002] The Bornhuetter-Ferguson method was described the wrong way round
- entry_type: finding
- author: agent:validate-v1
- run_id: 2027-01-02T03:00Z/6066
- date: 2027-01-02
- severity: major
- status: open
- locus: section 'Leverage of development factors', paragraph after the second example, sentence 1
- claim: BF applies the development factor only to the unreported portion and anchors the rest on an a priori expectation.
- evidence: Friedland Ch.9 p.155, footnote 55 (PDF p.161): 'Ultimate Claims = Actual Reported Claims + Expected Unreported Claims'. The a priori expectation sets the unreported part. The rest is the actual reported claims, which the sentence said came from the expectation. The example above it on the page has the method right.
- source_rank: 2
- proposed_action: State Friedland's formula in words.
- applied: true
- fingerprint: d42d0970e6ea

## [F-002/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2027-01-02T03:00Z/6066
- date: 2027-01-02
- resolves: F-002
- status: resolved
- note: The sentence now says BF adds expected unreported claims, taken from the a priori expectation, to the actual reported claims, which is Friedland's formula.

## [F-003] 'Often the single largest judgment' is not in the source
- entry_type: finding
- author: agent:validate-v1
- run_id: 2027-01-02T03:00Z/6066
- date: 2027-01-02
- severity: minor
- status: open
- locus: section 'Leverage of development factors', last sentence of paragraph 1
- claim: The tail factor is often the single largest judgment.
- evidence: Friedland Ch.7 p.90 (PDF p.96) says the tail factor 'influences the unpaid claim estimate for all accident years (in the experience period) and can create a disproportionate leverage on the total estimated unpaid claims'. It does not rank it against other judgments.
- source_rank: 2
- proposed_action: Use Friedland's statement.
- applied: true
- fingerprint: aba71c612816

## [F-003/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2027-01-02T03:00Z/6066
- date: 2027-01-02
- resolves: F-003
- status: resolved
- note: The sentence now restates Friedland p.90.

## [C-002] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2027-01-02T03:00Z/6066
- date: 2027-01-02
- status_set: verified
- confidence: medium
- checks_run: Definition and example lines against Friedland pp.15, 79; percentage reported as 1/CDF against Friedland p.93; paid factors above 10 and the effect of one large claim against p.97; expected claims and Bornhuetter-Ferguson at immature ages against pp.131, 155; frequency-severity against p.194; reporting and settlement lags and claims-made investment income against Werner & Modlin pp.312, 317; changes that affect all open claims against p.109. Recomputed: 5.568, 18.0%, 4,454,400, 3,654,400, 82.0%, 6,124,800 and 1,670,400.
- sources_checked: Friedland, Estimating Unpaid Claims Using Basic Techniques (CAS, Version 3, July 2010), Ch.1 p.15 (PDF p.21); Part 3 intro pp.79-80 (PDF pp.85-86); Ch.7 pp.90-97 (PDF pp.96-103); Ch.8 p.131 (PDF p.137); Ch.9 p.155 (PDF p.161); Ch.11 p.194 (PDF p.200), sha256:5e9830823346d2001d9bdcebecd0d0d399cac32a9a63d5cf021a6c7f03d50464 — https://www.casact.org/sites/default/files/2021-03/5_Friedland.pdf; Werner & Modlin, Basic Ratemaking (CAS, 5th ed. May 2016), Ch.6 pp.105, 109 (PDF pp.117, 121); Ch.7 p.138 (PDF p.150); Ch.16 pp.312, 317 (PDF pp.324, 329), sha256:6b214d4db52674df2e83343920c06781e491254bd77f27e32ba312faaff3782c — https://www.casact.org/sites/default/files/2021-03/5_Werner_Modlin.pdf
- note: The earlier minor issue is closed, and one major and one minor issue were opened, fixed and closed. Medium: the examples and part of the calendar year section are the page's own. Friedland Ch.14 p.333, cited before for 1/CDF, was not reopened; Ch.7 p.93 states the same rule.

## [C-003] Comment
- entry_type: comment
- author: agent:validate-v1
- run_id: 2027-01-02T03:00Z/6066
- date: 2027-01-02
- note: Second check of the correction to F-002 by a different agent from the one that made it: Friedland p.155, footnote 55 (PDF p.161): 'Ultimate Claims = Actual Reported Claims + Expected Unreported Claims'. The page agrees.
