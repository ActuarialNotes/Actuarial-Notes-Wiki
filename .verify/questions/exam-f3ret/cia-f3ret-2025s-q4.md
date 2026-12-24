---
target: questions/exam-f3ret/cia-f3ret-2025s-q4.md
created: 2026-12-23
---

## [F-001] Totals outside their table
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T01:03Z/5441
- date: 2026-12-23
- severity: nit
- status: open
- locus: Part d, explanation
- claim: The two totals stood below the table as "101.9417476: 71.3592233", and 99% was a heading with no name.
- evidence: CIA F3RET sample solutions workbook, tab F3RET Q4.d.i, cells C47 to I51.
- source_rank: 1
- proposed_action: Match the published page.
- applied: true
- fingerprint: 3067ba36579d

## [F-001/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T01:03Z/5441
- date: 2026-12-23
- resolves: F-001
- status: resolved
- note: Corrected on the page to match the CIA's workbook.

## [F-002] The answer says the opposite of its own figures
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T01:03Z/5441
- date: 2026-12-23
- severity: major
- status: open
- locus: Part d, explanation
- claim: Therefore the EPV will always be lower than the actual bond price.
- evidence: As the CIA published it (sample solutions, p.12), in a participant's words. The answer's own EPV, 101.64, is higher than the price of 100. The price is lower because investors ask for a premium for bearing default risk, so the default probability it implies (5.71%) is above the 1% of the random walk.
- source_rank: 1
- proposed_action: Keep the participant's words and list this under "Errors in this answer".
- applied: false
- fingerprint: 75931508fa4a

## [F-003] No published answer to (iii)
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T01:03Z/5441
- date: 2026-12-23
- severity: minor
- status: open
- locus: Part e, explanation
- claim: (iii) No solutions deemed sufficient were available.
- evidence: CIA sample solutions, p.12. With the published 5.71% and the 1% real-world default probability, the premium in probability terms is 4.71%.
- source_rank: 1
- proposed_action: Add a worked answer marked as Actuarial Notes' own.
- applied: false
- fingerprint: c63b6f12b0e7

## [F-004] Two parts treat recovery differently
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T01:03Z/5441
- date: 2026-12-23
- severity: nit
- status: open
- locus: Parts d and e, explanations
- claim: Part d applies the 70% recovery to coupon and face; Part e applies it to face only.
- evidence: CIA workbook: tab F3RET Q4.d.i cell F48 is 0.7 x coupon; tab F3RET Q4.e.i cell C53 has recovery on the face alone. On Part e's basis the EPV is 101.60; on Part d's basis the default probability is 6.35%.
- source_rank: 1
- proposed_action: Add a note giving both conventions.
- applied: false
- fingerprint: a02263aff9a7

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-23T01:03Z/5441
- date: 2026-12-23
- status_set: verified
- confidence: high
- checks_run: text comparison with the publisher's question and solution documents both ways; part points; answer placement; tables and pictures against the page; figures recomputed; objective and concept tags read against the question; English translation read against the French
- sources_checked: CIA, FCIA Exam 3 Retirement benefits, April 2025 (one ZIP): exam p.7-8 (file sha256:c52bef22fb2b6f1a9230e5a73aa2f4a470973e158b7fef432dcaccd059739881), sample solutions pp.11-12 (file sha256:11eb5ce2cfd2372ef50462959729a2683543d0da2f57cc3b007c6d8165cab9a6), sample solutions workbook tabs Q4.d.i and Q4.e.i; ZIP sha256:694e6fc1ebae4ad9914b58ae9a7563b59a6298d5924bd04fe4e452aa3567d43d — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=816706&fid=816707
- note: Recomputed: EPV 101.6359 and risk-neutral default probability 5.71% (recovery on face only). The answer to (d)(ii) contradicts its figures and has an open issue.

## [F-002/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T01:03Z/5441
- date: 2026-12-23
- resolves: F-002
- status: resolved
- note: The callout says the EPV, 101.64, is above the price of 100, and why.

## [C-002] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-23T01:03Z/5441
- date: 2026-12-23
- status_set: verified
- confidence: high
- checks_run: editor's notes recomputed and read against the source; placement; the rest of the page unchanged since the last check
- sources_checked: CIA, FCIA Exam 3 Retirement benefits, April 2025 (one ZIP): exam p.7-8 (file sha256:c52bef22fb2b6f1a9230e5a73aa2f4a470973e158b7fef432dcaccd059739881), sample solutions pp.11-12 (file sha256:11eb5ce2cfd2372ef50462959729a2683543d0da2f57cc3b007c6d8165cab9a6), sample solutions workbook tabs Q4.d.i and Q4.e.i; ZIP sha256:694e6fc1ebae4ad9914b58ae9a7563b59a6298d5924bd04fe4e452aa3567d43d — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=816706&fid=816707
- note: Recomputed: EPV 101.64; implied default probability 5.71%. Part e (iii) still has no answer.

## [C-003] Validation pass — in_review
- entry_type: comment
- author: agent:validate-chk-f3ret
- run_id: 2026-12-24T04:32Z/d8da
- date: 2026-12-24
- status_set: in_review
- checks_run: Every part worked before the answer was read. Stem, published answers and tables compared by script with the PDFs and workbook; French originals read beside the translations. Expected present value 101.6359 recomputed. 4e(i): 35q = 2 gives 5.71% when only face is recovered, and 31.5q = 2 gives 6.35% on 4d's basis. 4e(iii): 104.685, expected loss 0.315% and premium 1.685% recomputed; the solution states both definitions. Left in review because the layout of 4d is being changed.
- sources_checked: CIA, April 2025 F3RET exam, sample solutions and workbook (zip), sha256:694e6fc1ebae4ad9914b58ae9a7563b59a6298d5924bd04fe4e452aa3567d43d — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=816706&fid=816707

## [F-005] The 4d note repeats 5.71% without its basis
- entry_type: finding
- author: agent:validate-chk-f3ret
- run_id: 2026-12-24T04:32Z/d8da
- date: 2026-12-24
- severity: minor
- status: open
- locus: Part d, error note
- claim: 5.71%
- evidence: 4d recovers face and coupon, and on that basis the break-even default probability is 2/31.5 = 6.35%. 5.71% is 2/35, with face alone recovered.
- proposed_action: Write '5.71% in part e, or 6.35% if the coupon is also recovered as in (i)'. The note's conclusion doesn't change.
- applied: false
- fingerprint: fe4c24005a3d

## [F-003/R] Correction applied
- entry_type: resolution
- author: agent:validate-chk-f3ret
- run_id: 2026-12-24T04:32Z/d8da
- date: 2026-12-24
- resolves: F-003
- status: resolved
- note: Answered by Actuarial Notes in the solutions sidecar. Checked by an agent that did not write it: 1.685% as expected return less the risk-free rate, with the 4.71 points of default probability given as the other definition.

## [F-004/R] Correction applied
- entry_type: resolution
- author: agent:validate-chk-f3ret2
- run_id: 2026-12-24T04:48Z/8788
- date: 2026-12-24
- resolves: F-004
- status: resolved
- note: The edited note now states how each part treats recovery.

## [F-005/R] Correction applied
- entry_type: resolution
- author: agent:validate-chk-f3ret2
- run_id: 2026-12-24T04:48Z/8788
- date: 2026-12-24
- resolves: F-005
- status: resolved
- note: The note now gives the basis of each figure. Recomputed: 5.714% (2/35) with recovery on the face only, 6.349% with the coupon included, present value 101.636.

## [C-004] Validation pass — verified
- entry_type: comment
- author: agent:validate-chk-f3ret2
- run_id: 2026-12-24T04:48Z/8788
- date: 2026-12-24
- status_set: verified
- confidence: high
- checks_run: Worked each part from the paper before reading our note; arithmetic recomputed; answers compared with the paper and sample solutions
- sources_checked: CIA, April 2025 F3RET exam, sample solutions and workbook (zip), sha256:694e6fc1ebae4ad9914b58ae9a7563b59a6298d5924bd04fe4e452aa3567d43d — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=816706&fid=816707
