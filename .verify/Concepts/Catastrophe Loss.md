---
target: Concepts/Catastrophe Loss.md
created: 2026-09-12
---

## [F-001] Long-run cat-ratio experience period stated as 20-30 years; Werner says 10-30
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-09-12T20:15Z/4385
- date: 2026-09-12
- severity: minor
- status: open
- locus: Bullet 'Two ways to build the load' → 'Long-run historical'
- claim: 'express historical catastrophe losses as a ratio to a stable base … over 20-30 years'.
- evidence: Werner Ch. 6 p.98 (PDF p.110) describes the non-modelled cat procedure as using 'a long-term experience period (e.g., 10-30 years)', and adds the alternative of a long-term ratio of cat losses to exposure or to amount of insurance years — which the page otherwise reproduces correctly. The page's narrower 20-30 is attributed to Werner but is not what the text says. Werner & Modlin, Basic Ratemaking (CAS, 5th ed. May 2016), sha256:6b214d4db52674df2e83343920c06781e491254bd77f27e32ba312faaff3782c — https://www.casact.org/sites/default/files/old/studynotes_werner_modlin_ratemaking.pdf
- source_rank: 2
- proposed_action: Change 20-30 to 10-30 to match Werner p.98.
- applied: true
- fingerprint: b372daf6dace

## [F-002] Miscount of zero years and a wrong median in the ten-year cat history
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-09-12T20:15Z/4385
- date: 2026-09-12
- severity: minor
- status: open
- locus: Example 'Why Historical Averages Fail for Hurricane', first bullet of the answer
- claim: 'The median year is zero. Six of ten years had no catastrophe at all.'
- evidence: The stated history is 0, 1, 0, 4, 0, 0, 38, 2, 0, 1 ($M): five zeros, not six. Sorted, the 5th and 6th values are 0 and 1, so the median is $0.5M, not zero. The rest of the example reproduces exactly (sum 46 → mean 4.6M = 9.2% of 50M premium; dropping the 38M year gives 8/9 = 0.89M ≈ 1.8%; 4.6/0.9 ≈ a factor of five).
- source_rank: 5
- proposed_action: Correct to 'The median year is $0.5M' and 'Five of ten years'.
- applied: true
- fingerprint: 60fe16463f6a

## [F-001/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-09-12T20:15Z/4385
- date: 2026-09-12
- resolves: F-001
- status: resolved
- note: Corrected in this PR: experience period now reads 10-30 years, matching Werner p.98.

## [F-002/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-09-12T20:15Z/4385
- date: 2026-09-12
- resolves: F-002
- status: resolved
- note: Corrected in this PR: 'median year is $0.5M' and 'Five of ten years', matching the listed history.

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-09-12T20:15Z/4385
- date: 2026-09-12
- status_set: verified
- confidence: high
- checks_run: The remove-and-replace principle checked against Werner p.94 ('removing extraordinary events … and replacing them with a provision more in line with long-term expectations') and the order-of-operations caveat there; the two load-building routes checked against p.98 (long-term ratio to non-cat losses or to amount of insurance years) and pp.98-99 (modelled AAL for hurricane/earthquake, 'simply added to the non-catastrophe loss amount'); both examples recomputed from scratch ($42M/50,000 = $840 non-cat PP, $600K/10,000 = $60 load, $900 total vs $1,000 unadjusted = 11% overstatement; ten-year history sum $46M, mean $4.6M = 9.2% of premium, ex-$38M mean $0.89M = 1.8%, ratio ~5x) — the median and zero-count claims failed that recomputation (F-002).
- sources_checked: Werner & Modlin, Basic Ratemaking (CAS, 5th ed. May 2016), Ch. 6 pp.94 and 98-99 (PDF pp.106, 110-111), sha256:6b214d4db52674df2e83343920c06781e491254bd77f27e32ba312faaff3782c — https://www.casact.org/sites/default/files/old/studynotes_werner_modlin_ratemaking.pdf
- note: Two minor findings, both fixed: the 20-30 year window (Werner says 10-30) and the median/zero-count in example 2.

## [F-003] A model's catastrophe provision is said always to be at the future cost level
- entry_type: finding
- author: agent:validate-v1
- run_id: 2027-01-02T02:21Z/1a50
- date: 2027-01-02
- severity: major
- status: open
- locus: 'Modeled catastrophe provision', first paragraph, and the closing trap
- claim: The model's provision is at ultimate and at the future cost level, so it is added to the non-catastrophe losses after they have been developed and trended.
- evidence: Werner & Modlin Ch. 6 p. 94 (PDF p. 106) gives the rule with a condition: 'if a catastrophe model outputs ultimate catastrophe losses expected in the future policy period, this provision should be added to non-catastrophe losses that have already been trended and developed to ultimate.' Not every model's output is at that level. In the SOA's GI 101 past solutions (PDF p. 281) expected earthquake claims stated at an October 1, 2020 cost level are trended for exposure and for 33 months of severity, 225,000 to 273,352.46, before the pure premium is calculated, and PDF p. 302 explains why two such trend adjustments must be made. A student who takes the page's rule as it stands would leave out that trend.
- source_rank: 2
- proposed_action: State the rule with Werner & Modlin's condition, in the paragraph and in the trap.
- applied: true
- fingerprint: 7260569bd3c1

## [F-003/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2027-01-02T02:21Z/1a50
- date: 2027-01-02
- resolves: F-003
- status: resolved
- note: Both sentences now carry the condition: when the model's provision is the ultimate losses expected in the future policy period, it is added after the other losses have been developed and trended (Werner & Modlin p. 94, PDF p. 106).

## [F-004] No word on a model run at an earlier cost level
- entry_type: finding
- author: agent:validate-v1
- run_id: 2027-01-02T02:21Z/1a50
- date: 2027-01-02
- severity: minor
- status: open
- locus: 'Modeled catastrophe provision', after the first paragraph
- claim: The page covers only a modeled provision already at the future cost level, and its $600,000 and $60 example does not say what cost level the model's output is at.
- evidence: SOA GI 101 past solutions, PDF p. 302: 'modeled catastrophe claims must be trended from February 1, 2022 to July 1, 2022 for exposure trend to reflect in-force exposures' and then 'to mid-point of future rating period for severity trend to reflect the cost level in the future rating period'. The page is linked from those questions.
- source_rank: 1
- proposed_action: Add one sentence: where the model used an earlier in-force date or cost level, its expected loss is first trended for exposure to the current book and for severity to the average loss date of the future period. In the first example, say the $600,000 is at the future cost level.
- applied: false
- fingerprint: 8f6dc4db57d3

## [F-005] Two statements not found in a source
- entry_type: finding
- author: agent:validate-v1
- run_id: 2027-01-02T02:21Z/1a50
- date: 2027-01-02
- severity: minor
- status: open
- locus: Introduction, last paragraph, and 'Catastrophe losses in reserving', first two sentences
- claim: The definition is applied consistently across years, and catastrophe claims have different frequency, severity, reporting and development patterns whose combination in one triangle adds volatility to the IBNR.
- evidence: Werner & Modlin Ch. 6 p. 98 (PDF p. 110) says only that companies 'may have alternative definitions for their own internal procedures'. The CAS Fall 2014 Exam 5 report, Q24 (PDF pp. 83-85), supports removing storm losses before applying development factors, because the factors come from years with no severe storm. It does not compare frequency, severity or reporting patterns, and nothing else read for this check does.
- source_rank: 2
- proposed_action: Cite a reserving text for the first two sentences of the reserving section, or cut them to the development point the 2014 report supports. Mark the consistency remark as good practice or remove it.
- applied: false
- fingerprint: ab1b00c25dc4

## [C-002] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2027-01-02T02:21Z/1a50
- date: 2027-01-02
- status_set: verified
- confidence: medium
- checks_run: Definition and peril list against p. 98; PCS $25 million definition and 'insurance companies may have alternative definitions' against p. 98; exclusion from trend and development data against pp. 108 and 112; AIY pure premium formula against Appendix B Non-Modeled Cat exhibit (0.110 x 1.012 x 262.21 = 29.11) and Fall 2014 Q5, which applies a separate catastrophe ULAE ratio; 10-30 years and the hail-concentration caveat against p. 98; dividing the per-exposure load by average trended on-level premium against Spring 2016 Q8 (235 / average premium = 14.97%); modeled perils, model builders and concentration actions against pp. 98-99; unidentified catastrophe estimated as reported less expected/CDF against Fall 2014 Q24 (20,000 - 100,000/8 = 7,500). Recomputed: 42,000,000/50,000 = 840, 600,000/10,000 = 60, 900 against 1,000; 0.20 x 300 x 1.05 = 63.00; ten-year mean 4.6M, 0.89M without the 38M year, ratio 5.2. Links and figure resolve.
- sources_checked: Werner & Modlin, Basic Ratemaking (CAS, 5th ed. May 2016), Ch. 6 pp.94-99, 108, 112, 122 (PDF pp.106-111, 120, 124, 134); Appendix B pp.B-1-B-6 and B-8 (PDF pp.359-364, 366), sha256:6b214d4db52674df2e83343920c06781e491254bd77f27e32ba312faaff3782c — https://www.casact.org/sites/default/files/2021-03/5_Werner_Modlin.pdf; CAS Exam 5 Fall 2014 — exam and examiner's report, Q5 and Q24, PDF pp.41, 83-85, sha256:abffb72eed3ed01ca6b60fdafd8717a26af71d185c07a0eaf23ea739816e0bb7 — https://www.casact.org/sites/default/files/2021-02/admissions_studytools_exam5_f14-5.pdf; CAS Exam 5 Spring 2016 — exam and examiner's report, Q8, PDF pp.49-52, sha256:cceff1e20d684ed64664ee84a16b65b9483edd9ba83516968b42f4a4bc987ef3 — https://www.casact.org/sites/default/files/2021-02/admissions_studytools_exam5_sp16-5.pdf; SOA GI 101 Curated Past Exam Solutions, earthquake catastrophe loading questions, PDF pp.281, 302-303, sha256:05316ce3c58d448624e0b5e212918033e1a55934f09023a2376af04473b86cf0 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gi-101-solutions.pdf
- note: One major issue corrected (the model provision's cost level was stated without Werner & Modlin's condition). Two minor issues left open because they need new wording or another source. Medium: the examples are the page's own. The earlier citation is the same file at an older address; its pages were re-read here.

## [C-003] Comment
- entry_type: comment
- author: agent:validate-v1
- run_id: 2027-01-02T02:21Z/1a50
- date: 2027-01-02
- note: Second check of the F-003 correction by a different agent from the one that wrote it: Werner & Modlin p.94 (PDF p.106) says 'if a catastrophe model outputs ultimate catastrophe losses expected in the future policy period', the provision is added to losses already trended and developed. The corrected text agrees.

## [C-004] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2027-01-02T03:47Z/4016
- date: 2027-01-02
- status_set: verified
- confidence: medium
- checks_run: The split paragraph on the modeled provision keeps its condition, ultimate losses expected in the future policy period, as Werner & Modlin p.94 has it. The split reserving paragraph against the CAS Fall 2014 report, Q24 (PDF pp.83-85): expected reported 100,000/8 = 12,500, storm loss the 7,500 excess. No wording changed. Read the edit and the whole page. Claims the edit did not touch rest on the earlier check (2027-01-02T02:21Z/1a50) and were not checked again.
- sources_checked: Werner & Modlin, Basic Ratemaking (CAS, 5th ed. May 2016), Ch. 6 pp.94-99, 108, 112, 122 (PDF pp.106-111, 120, 124, 134); Appendix B pp.B-1-B-6 and B-8 (PDF pp.359-364, 366), sha256:6b214d4db52674df2e83343920c06781e491254bd77f27e32ba312faaff3782c — https://www.casact.org/sites/default/files/2021-03/5_Werner_Modlin.pdf; CAS Exam 5 Fall 2014 — exam and examiner's report, Q5 and Q24, PDF pp.41, 83-85, sha256:abffb72eed3ed01ca6b60fdafd8717a26af71d185c07a0eaf23ea739816e0bb7 — https://www.casact.org/sites/default/files/2021-02/admissions_studytools_exam5_f14-5.pdf; CAS Exam 5 Spring 2016 — exam and examiner's report, Q8, PDF pp.49-52, sha256:cceff1e20d684ed64664ee84a16b65b9483edd9ba83516968b42f4a4bc987ef3 — https://www.casact.org/sites/default/files/2021-02/admissions_studytools_exam5_sp16-5.pdf; SOA GI 101 Curated Past Exam Solutions, earthquake catastrophe loading questions, PDF pp.281, 302-303, sha256:05316ce3c58d448624e0b5e212918033e1a55934f09023a2376af04473b86cf0 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gi-101-solutions.pdf
- note: F-004 and F-005 stay open. Werner & Modlin pp.98-99, 108, 112 and 122 and Appendix B, the 2016 exam report and the SOA solutions were not reopened. Checked after an edit that split paragraphs or moved a condition into a formula.
