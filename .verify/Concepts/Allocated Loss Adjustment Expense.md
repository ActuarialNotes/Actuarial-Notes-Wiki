---
target: Concepts/Allocated Loss Adjustment Expense.md
created: 2026-10-31
---

## [F-001] ALAE is not necessarily in case reserves
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-10-31T13:30Z/1f80
- date: 2026-10-31
- severity: major
- status: open
- locus: bullet 1, line 20
- claim: Because ALAE attaches to a claim, it is captured in case reserves and can be developed in a triangle exactly like indemnity.
- evidence: Friedland Ch.16 p.370 (PDF 376): 'Many insurers record only ALAE payments and do not separately estimate case outstanding for ALAE.' p.371 (PDF 377): a reported ALAE technique is used only 'When separate case outstanding for ALAE exists'. The development point itself is supported: 'All of the development techniques described in Part 3 can be used with ALAE' (p.370).
- source_rank: 2
- proposed_action: Delete 'it is captured in case reserves and' (the clause the source contradicts); keep the development point.
- applied: true
- fingerprint: 7809dbf55c2d

## [F-001/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-10-31T13:30Z/1f80
- date: 2026-10-31
- resolves: F-001
- status: resolved
- note: Clause deleted in this change; the bullet now says only that ALAE can be developed in a triangle, which Friedland p.370 states.

## [F-002] 'Friedland gives three approaches' does not match Ch.16
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-10-31T13:30Z/1f80
- date: 2026-10-31
- severity: minor
- status: open
- locus: bullet 1, line 20
- claim: Friedland gives three approaches: develop a combined loss-and-ALAE triangle, develop ALAE separately in its own triangle, or develop a ratio of ALAE to loss and apply it to projected losses.
- evidence: Friedland Ch.16 p.371 (PDF 377) demonstrates 'four projection techniques for ALAE': reported ALAE development, paid ALAE development, development of the ratio of paid ALAE-to-paid claims (multiplicative), and the same ratio with additive development factors (p.374, PDF 380). Combining ALAE with claims is mentioned (p.370) as something actuaries 'often' do 'due to data limitations', not presented as one of her techniques. The page's count and framing are not Friedland's.
- source_rank: 2
- proposed_action: Restate as Friedland's four projection techniques (reported, paid, paid-ratio multiplicative, paid-ratio additive), keeping the combined-data caveat from p.370. Needs new wording — left for an author.
- applied: false
- fingerprint: ec7016f0cd4c

## [F-003] Unsourced ALAE-ratio ranges by line
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-10-31T13:30Z/1f80
- date: 2026-10-31
- severity: minor
- status: open
- locus: bullet 3, line 22; Example 1, line 42
- claim: The ALAE ratio varies enormously by line — roughly 30-50% of indemnity in professional liability, 15-25% in general liability, 10-15% in auto liability, and a few percent in property. (Example 1: a 35% ratio is at the high end for GL.)
- evidence: No such ranges appear in Friedland (full-text search of the ALAE chapters, PDF 375-391; Ch.16's only example is an auto property damage insurer whose selected paid ALAE ratios are below 1%, p.374). Werner & Modlin Ch.6 pp.121-122 gives none either. The figures are stated as fact with no source.
- source_rank: 2
- proposed_action: Source the ranges to a syllabus reading or published study, or remove them and the dependent sentence in Example 1.
- applied: false
- fingerprint: d91b710cc00e

## [F-004] Unsourced claims: ALAE countercyclical to indemnity; treaty treatment of ALAE
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-10-31T13:30Z/1f80
- date: 2026-10-31
- severity: minor
- status: open
- locus: bullets 4-5, lines 23-24
- claim: ALAE can be countercyclical to indemnity ... A 'defence and settle' strategy shift moves both components, in opposite directions. / Treaties differ on whether ALAE is included within the limit, shared pro rata, or added on top.
- evidence: Full-text search of Friedland: 'countercycl' 0 hits; Ch.14 'Reinsurance and Aggregate Limits' (PDF 336-338) does not discuss how ALAE is treated under a treaty. Werner & Modlin p.121 says only that the actuary must understand whether ALAE are subject to the policy limits. Neither claim is in the Exam 5 readings.
- source_rank: 2
- proposed_action: Source both to a syllabus reading or remove them.
- applied: false
- fingerprint: c0f7261b9c25

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-10-31T13:30Z/1f80
- date: 2026-10-31
- status_set: verified
- confidence: medium
- checks_run: Definition and examples (legal, expert witness, independent adjusters if assigned) vs Friedland p.369 and p.386; combined vs separate development and the different-pattern caveat vs p.370; ratio approach vs pp.371-374; formulas (Loss & ALAE = Indemnity + ALAE; ALAE ratio) consistent with p.371; both examples recomputed independently (35,000; 135,000; 35%; 2,280,000; 880,000; 61% vs 63% paid) — agree.
- sources_checked: Friedland, Estimating Unpaid Claims Using Basic Techniques (CAS, Version 3, July 30 2010), Part 4 intro p.369 (PDF 375); Ch.16 pp.370-374 (PDF 376-380); Ch.17 p.386 (PDF 392); Ch.1 p.15 (PDF 21), sha256:5e9830823346d2001d9bdcebecd0d0d399cac32a9a63d5cf021a6c7f03d50464 — https://www.casact.org/sites/default/files/2021-03/5_Friedland.pdf; Werner & Modlin, Basic Ratemaking (CAS, 5th ed. 2016), Ch.6 'Loss Adjustment Expenses', pp.121-122 (PDF 133-134), sha256:6b214d4db52674df2e83343920c06781e491254bd77f27e32ba312faaff3782c — https://www.casact.org/sites/default/files/2021-03/5_Werner_Modlin.pdf
- note: The definition, the triangle-development point and the different-pattern caveat check against Friedland Ch.16. One contradicted clause (ALAE always in case reserves) deleted. Three minor findings stay open: Friedland's techniques miscounted, unsourced ALAE-ratio ranges, and unsourced countercyclical/treaty claims.

## [C-002] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-10-31T17:32Z/4562
- date: 2026-10-31
- status_set: verified
- confidence: medium
- checks_run: Ratio-of-paid-ALAE-to-paid-claims material vs Ch.16: four projection techniques and Wiser's additive-stability quote (PDF 377, printed 371); stability assumption, defense strategy and external vs internal counsel, error-in-ultimate-claims disadvantage, leverage advantage, judgmental selection for 2007-08 when 0.0102 looks high from recording changes or unusually large expenses (PDF 379); additive factors as successive differences, cumulative addition from the oldest age, ultimate ratio = latest diagonal + cumulative factor, unpaid = ultimate - paid (PDF 379-380). The second disadvantage clause (a distorted latest ratio carries through) is the development technique's mechanics applied to the ratio and is what Friedland's 0.0102 example shows; the 'ALAE alone is not exposed to claim errors' sentence is true by construction. Neither is a quotation. Examples recomputed (35,000; 135,000; 35%; 2,280,000; 880,000; 61%/63%).
- sources_checked: Friedland, Estimating Unpaid Claims Using Basic Techniques (CAS, Version 3, 2010), Ch.16 pp.371-374 (PDF 377-380), sha256:5e9830823346d2001d9bdcebecd0d0d399cac32a9a63d5cf021a6c7f03d50464 — https://www.casact.org/sites/default/files/2021-03/5_Friedland.pdf
- note: Additions check against Friedland Ch.16. F-002 ('three approaches', left as is at the coordinator's instruction because G8 quotes depend on it), F-003 and F-004 still open.

## [F-002/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2027-01-02T03:00Z/6066
- date: 2027-01-02
- resolves: F-002
- status: resolved
- note: The page no longer attributes a count of approaches to Friedland. It covers combining with claims, reported and paid ALAE development, and the ratio with multiplicative or additive factors (pp.370-374).

## [F-003/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2027-01-02T03:00Z/6066
- date: 2027-01-02
- resolves: F-003
- status: resolved
- note: The ALAE ratio ranges by line and the sentence that used them are no longer on the page.

## [F-004/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2027-01-02T03:00Z/6066
- date: 2027-01-02
- resolves: F-004
- status: resolved
- note: The countercyclical claim is gone. The three treaty treatments now on the page are Friedland's (Ch.3 p.34, PDF p.40).

## [F-005] The ratio of paid ALAE to claims was applied to ultimate claims without saying claims only
- entry_type: finding
- author: agent:validate-v1
- run_id: 2027-01-02T03:00Z/6066
- date: 2027-01-02
- severity: minor
- status: open
- locus: Ratio of paid ALAE to paid claims, bullet for Ultimate Claims
- claim: Ultimate Claims is the selected ultimate claims of the accident year.
- evidence: Friedland Ch.16 pp.371-373 (PDF pp.377-379) develops the ratio of paid ALAE to 'paid claims only' and multiplies it by ultimate claims only. Elsewhere in the book 'claims' includes ALAE (p.16, PDF p.22), so the word 'only' matters.
- source_rank: 2
- proposed_action: Say the ultimate claims exclude ALAE.
- applied: true
- fingerprint: fec9b8238974

## [F-005/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2027-01-02T03:00Z/6066
- date: 2027-01-02
- resolves: F-005
- status: resolved
- note: The bullet now says ultimate claims only, without ALAE.

## [F-006] A cap on loss and ALAE together was stated for every excess treaty
- entry_type: finding
- author: agent:validate-v1
- run_id: 2027-01-02T03:00Z/6066
- date: 2027-01-02
- severity: minor
- status: open
- locus: ALAE in excess of loss reinsurance, second sentence
- claim: In excess pricing, a cap on each occurrence applies to its loss and ALAE together.
- evidence: Clark, Basics of Reinsurance Pricing p.24: the limit 'applies to the sum' only where ALAE is part of loss. In the pro rata treatment, ALAE is allocated in proportion to the loss in the layer, and Clark's second example (p.25) puts $780,000 of loss and ALAE in a $600,000 layer. Friedland Ch.3 p.34 (PDF p.40) lists the same alternatives.
- source_rank: 2
- proposed_action: Limit the sentence to treaties that include ALAE with the claim amount.
- applied: true
- fingerprint: d3aad416cd65

## [F-006/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2027-01-02T03:00Z/6066
- date: 2027-01-02
- resolves: F-006
- status: resolved
- note: The sentence now applies only when ALAE is included with the claim amount (Clark p.24).

## [C-003] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2027-01-02T03:00Z/6066
- date: 2027-01-02
- status_set: verified
- confidence: medium
- checks_run: Definition, ULAE contrast and DCC and A&O compared with Friedland p.9; combining with claims and the timing difference with p.370; reported, paid, ratio and additive techniques, Wiser's remark, the advantages and disadvantages with pp.371-374; removing a large claim with the Spring 2017 Q25 report; excess of loss treatments with p.34 and Clark pp.24-25; capped losses and litigation raising the ALAE ratio with the Exam 8 Fall 2014 Q21 report. Recomputed $35,000, $135,000, 35%; 0.030, 0.028, 0.029, 0.010, 0.099, $198,000, $144,000.
- sources_checked: Friedland, Estimating Unpaid Claims Using Basic Techniques (CAS, Version 3, July 2010), Ch.1 pp.9, 16 (PDF pp.15, 22); Ch.3 pp.31, 34 (PDF pp.37, 40); Ch.16 pp.370-374 (PDF pp.376-380); Ch.17 p.386 (PDF p.392), sha256:5e9830823346d2001d9bdcebecd0d0d399cac32a9a63d5cf021a6c7f03d50464 — https://www.casact.org/sites/default/files/2021-03/5_Friedland.pdf; Werner & Modlin, Basic Ratemaking (CAS, 5th ed. May 2016), Ch.6 pp.121-122 (PDF pp.133-134), sha256:6b214d4db52674df2e83343920c06781e491254bd77f27e32ba312faaff3782c — https://www.casact.org/sites/default/files/2021-03/5_Werner_Modlin.pdf; Clark, Basics of Reinsurance Pricing (CAS Study Note, rev. 2014), pp.24-25, sha256:1c4429fee538cc8d90157c1849ca689a3a2173a2670fc57f212d866b493e2c63 — https://www.casact.org/sites/default/files/2021-03/8_Clark.pdf; CAS Exam 5 Spring 2017, sample answers and examiner's report, Q25, PDF p.94, sha256:f42f48b0e1bec884aba2e4c0eca91ee2b95b3f5cc6fd7f02de78086899f9e0c6 — https://www.casact.org/sites/default/files/2021-02/admissions_studytools_exam5_sp17-5.pdf; CAS Exam 8 Fall 2014, sample answers and examiner's report, Q21, PDF pp.91-94, sha256:305e1211892c48fd58bd8be8038483992fba1100023d37422a2bca209f90ada1 — https://www.casact.org/sites/default/files/2021-03/14-8_0.pdf
- note: Whole page re-read after its rewrite. Three older findings closed and two minor errors corrected. Medium: the examples are the page's own.
