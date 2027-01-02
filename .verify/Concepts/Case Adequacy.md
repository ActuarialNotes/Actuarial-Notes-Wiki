---
target: Concepts/Case Adequacy.md
created: 2026-10-31
---

## [F-001] Strengthening said to make recent age-to-age factors fall
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-10-31T13:31Z/75be
- date: 2026-10-31
- severity: major
- status: open
- locus: bullet 2 (Strengthening)
- claim: Strengthening raises reported losses immediately, so recent age-to-age factors fall (more of the ultimate is already booked).
- evidence: Friedland Ch. 7 p. 102 (PDF p.108), Scenario 3: 'the age-to-age factors are also higher along the latest two diagonals where the insurer strengthened the adequacy of the case outstanding ... an increase in case outstanding adequacy can lead to higher cumulative claim development factors.' The observed factors on the strengthened diagonals rise; only the factors that *should* apply going forward are lower ('we actually need a lower CDF-to-ultimate factor not a higher factor'). The page's clause states the opposite of what the triangle shows.
- source_rank: 2
- proposed_action: Delete the contradicted clause (done). Optionally add, from Ch. 7 p. 102, that the observed age-to-age factors along the strengthened diagonals rise, which is why the reported development method doubly overstates — that is new prose for a human to write.
- applied: true
- fingerprint: c8083db70a26

## [F-001/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-10-31T13:31Z/75be
- date: 2026-10-31
- resolves: F-001
- status: resolved
- note: Deleted the clause 'so recent age-to-age factors fall (more of the ultimate is already booked)'; the bullet now says only what Friedland supports.

## [F-002] Adequacy ratio formula appears in no source
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-10-31T13:31Z/75be
- date: 2026-10-31
- severity: minor
- status: open
- locus: second display formula
- claim: Adequacy ratio = Case reserve at valuation / Eventual settlement value
- evidence: Friedland never names 'case adequacy' (0 hits) or an adequacy ratio; it measures adequacy through average case outstanding, the paid-to-reported ratio and average reported/paid claims (Ch. 6 pp. 68-76; Ch. 13 p. 285). The definition is reasonable but unsourced as a formula.
- source_rank: 2
- proposed_action: Keep only if a source can be cited, or mark it as an illustrative definition.
- applied: false
- fingerprint: a0277f4ec83d

## [F-003] Detecting a Shift: stated size of strengthening does not match the table
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-10-31T13:31Z/75be
- date: 2026-10-31
- severity: minor
- status: open
- locus: example 'Detecting a Shift', answer paras 2 and 4
- claim: Strengthening of roughly 55-65% over and above the ~5% severity trend; factors 'built for a book that reserved 60% lighter'.
- evidence: Recomputed (rank 5) from the page's own table: latest-diagonal jumps are 9,400/5,700 = +64.9%, 14,000/8,400 = +66.7%, 18,100/12,000 = +50.8%; net of one year of 5% trend these are +57%, +59%, +44%, i.e. about 44-59%, not 55-65%. A 60% strengthening means the old reserves were 1/1.6 = 62.5% of the new, i.e. ~37.5% lighter, not '60% lighter'.
- source_rank: 5
- proposed_action: Restate the range as roughly 45-60% over trend and reword 'reserved 60% lighter' (e.g. 'reserved at about 60% less adequacy'); author's call.
- applied: false
- fingerprint: 799605a27fb2

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-10-31T13:31Z/75be
- date: 2026-10-31
- status_set: verified
- confidence: medium
- checks_run: avg case O/S definition vs Ch. 6 Table 11; column-wise diagnostic vs Ch. 6 p. 76 and Ch. 13 p. 285; effect on reported development, paid immunity, Cape Cod double effect vs Chs. 7, 9, 10, 15; B-S remedy (latest diagonal kept, selected severity trend) vs Ch. 13 pp. 286-287; both examples recomputed line by line
- sources_checked: Friedland, Estimating Unpaid Claims Using Basic Techniques (CAS, 2010), Ch. 6 pp. 68-76 (paid-to-reported, average case outstanding, stable columns grow with inflation); Ch. 7 pp. 101-103 (Scenario 3); Ch. 9 p. 158; Ch. 10 p. 178 (Cape Cod reflects higher reported claims); Ch. 13 pp. 285-287 (B-S case adjustment); Ch. 15 p. 349, sha256:5e9830823346d2001d9bdcebecd0d0d399cac32a9a63d5cf021a6c7f03d50464 — https://www.casact.org/sites/default/files/2021-03/5_Friedland.pdf
- note: One major contradiction fixed (F-001). Two minor findings left open: an unsourced adequacy-ratio formula (F-002) and loose percentages in an example (F-003). Weakening being the 'more dangerous direction' is reasoning that is not in Friedland.

## [C-002] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-10-31T17:32Z/cde6
- date: 2026-10-31
- status_set: verified
- confidence: high
- checks_run: settlement-rate bullet diffed against p.72 ('insurers are able to close the less complicated and less expensive claims the quickest') and p.76 ('If smaller claims are settling more quickly, we are then left with only the more complex and more expensive claims ... would lead to an increase down the columns in the average case outstanding ... determine how much ... is truly due to a systemic change ... and how much is due to a different mix of claims'); closed-to-reported diagnostic p.72; rest of page unchanged since this morning's pass
- sources_checked: Friedland, Estimating Unpaid Claims Using Basic Techniques (CAS, 2010), Ch.6 Development Triangle as a Diagnostic Tool, PDF pp.78, 82 (printed 72, 76): settlement emphasis, less complicated claims close quickest, average case outstanding vs mix of claims, sha256:5e9830823346d2001d9bdcebecd0d0d399cac32a9a63d5cf021a6c7f03d50464 — https://www.casact.org/sites/default/files/2021-03/5_Friedland.pdf
- note: New bullet agrees with Friedland Ch.6. Prior minor findings F-002 (adequacy-ratio formula unsourced) and F-003 (example percentages) remain open.

## [F-002/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2027-01-02T03:00Z/6066
- date: 2027-01-02
- resolves: F-002
- status: resolved
- note: The adequacy ratio formula is no longer on the page.

## [F-003/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2027-01-02T03:00Z/6066
- date: 2027-01-02
- resolves: F-003
- status: resolved
- note: The size range and the '60% lighter' phrase are no longer on the page. The example now states the jumps as 65% and 67%, which recompute.

## [F-004] Case adequacy and settlement rate are called the two distortions of the development technique
- entry_type: finding
- author: agent:validate-v1
- run_id: 2027-01-02T03:00Z/6066
- date: 2027-01-02
- severity: minor
- status: open
- locus: first paragraph, second sentence
- claim: so a change in it is one of the two distortions of the development technique, the settlement rate being the other.
- evidence: Friedland Ch.7 p.97 (PDF p.103) names more: stable case adequacy is a primary assumption of the reported method and a stable settlement rate of the paid method, and 'These methods also assume that the type of claim has not changed during the period and the claim reporting lags ... have not changed'. Page 96 (PDF p.102) adds deductibles, reinsurance limits and tort reform.
- source_rank: 2
- proposed_action: Say which version of the technique each change distorts, without counting them as the only two.
- applied: true
- fingerprint: a9326113a85f

## [F-004/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2027-01-02T03:00Z/6066
- date: 2027-01-02
- resolves: F-004
- status: resolved
- note: Now reads 'so a change in it distorts that technique, as a change in the settlement rate distorts the paid development technique' (Friedland p.97).

## [C-003] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2027-01-02T03:00Z/6066
- date: 2027-01-02
- status_set: verified
- confidence: medium
- checks_run: Whole page: average case outstanding (p.72), comparison down the column (pp.75-76), severity trend from average paid claims (p.286), table of effects against p.349 (true IBNR 253; reported development 501, reported BF 458, Cape Cod 470, paid and expected claims 253), overstatement largest for the youngest year (Exhibit III Sheet 11: 141,659 at 12 months down to 13,589 at 48), settlement rate check (pp.72, 76), case adjustment (p.286); steady average reported claims with rising case outstanding against the Spring 2019 Q14 sample answers; staffing and residuals against Exam 7 Spring 2018 Q15 and Spring 2019 Q7. Recomputed: 65%, 67%; 6,349, 1,269,800, 2,269,800.
- sources_checked: Friedland, Estimating Unpaid Claims Using Basic Techniques (CAS, Version 3, July 2010), Ch.6 pp.68, 72-76 (PDF pp.74, 78-82): paid-to-reported ratio, average case outstanding, settlement of less complicated claims, mix of open claims; Ch.7 pp.96-97, 101-102, 124 (PDF pp.102-103, 107-108, 130); Ch.9 pp.158-159 (PDF pp.164-165); Ch.10 p.178 (PDF p.184); Ch.11 p.212 (PDF p.218); Ch.13 pp.285-288 (PDF pp.291-294); Ch.15 p.349 (PDF p.355), sha256:5e9830823346d2001d9bdcebecd0d0d399cac32a9a63d5cf021a6c7f03d50464 — https://www.casact.org/sites/default/files/2021-03/5_Friedland.pdf; CAS Exam 5 Spring 2019 — sample answers and examiner's report, Q14, pp.67-68 (average case outstanding rising with average reported claims on trend), sha256:528ef0f6936b8ab1fbd373dde3fb2b3d065aeb0cd04cc443b136c052195d79c6 — https://www.casact.org/sites/default/files/2021-02/admissions_studytools_exam5_sp19-5.pdf; CAS Exam 7 Spring 2018 — sample answers and examiner's report, Q15 part a, PDF p.82 (increased claims staffing), sha256:b5f6e6454919cfb04da8295ac4a70c89af58e770707daa4faf575bdca8a4fa6b — https://www.casact.org/sites/default/files/2021-03/18-7_0.pdf; CAS Exam 7 Spring 2019 — sample answers and examiner's report, Q7, PDF pp.55-57 (case reserve strengthening and residuals), sha256:f6c6d52b71498f5c65eae5da824d1f74f31bf531f5059dcc64f0bfcf7c4b8416 — https://www.casact.org/sites/default/files/2021-03/19-7_0.pdf
- note: One minor corrected; two older minors closed because their text has gone. Medium because the examples and the paragraph on excess layers, merged companies and benchmark factors are the page's own reasoning, not found in a source read here.

## [C-004] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2027-01-02T03:47Z/4016
- date: 2027-01-02
- status_set: verified
- confidence: medium
- checks_run: Check of the tidy only, by an agent that did not write it. Diff read: three paragraphs split, and the sentence that the average case outstanding should be flat down a column now ends the paragraph on comparing columns; it keeps both its conditions. Opened Friedland pp.285-287 (the test against average paid claims, paid-to-reported ratios falling, the adjustment from the latest diagonal, unadjusted factors overstating). They agree with the page. Not reopened: the other Friedland pages and the three examiners' reports. Unchanged claims stand on the earlier pass of 2027-01-02 (run 2027-01-02T03:00Z/6066).
- sources_checked: Friedland, Estimating Unpaid Claims Using Basic Techniques (CAS, Version 3, July 2010), Ch.6 pp.68, 72-76 (PDF pp.74, 78-82): paid-to-reported ratio, average case outstanding, settlement of less complicated claims, mix of open claims; Ch.7 pp.96-97, 101-102, 124 (PDF pp.102-103, 107-108, 130); Ch.9 pp.158-159 (PDF pp.164-165); Ch.10 p.178 (PDF p.184); Ch.11 p.212 (PDF p.218); Ch.13 pp.285-288 (PDF pp.291-294); Ch.15 p.349 (PDF p.355), sha256:5e9830823346d2001d9bdcebecd0d0d399cac32a9a63d5cf021a6c7f03d50464 — https://www.casact.org/sites/default/files/2021-03/5_Friedland.pdf; CAS Exam 5 Spring 2019 — sample answers and examiner's report, Q14, pp.67-68 (average case outstanding rising with average reported claims on trend), sha256:528ef0f6936b8ab1fbd373dde3fb2b3d065aeb0cd04cc443b136c052195d79c6 — https://www.casact.org/sites/default/files/2021-02/admissions_studytools_exam5_sp19-5.pdf; CAS Exam 7 Spring 2018 — sample answers and examiner's report, Q15 part a, PDF p.82 (increased claims staffing), sha256:b5f6e6454919cfb04da8295ac4a70c89af58e770707daa4faf575bdca8a4fa6b — https://www.casact.org/sites/default/files/2021-03/18-7_0.pdf; CAS Exam 7 Spring 2019 — sample answers and examiner's report, Q7, PDF pp.55-57 (case reserve strengthening and residuals), sha256:f6c6d52b71498f5c65eae5da824d1f74f31bf531f5059dcc64f0bfcf7c4b8416 — https://www.casact.org/sites/default/files/2021-03/19-7_0.pdf
- note: Split, with one sentence moved.
