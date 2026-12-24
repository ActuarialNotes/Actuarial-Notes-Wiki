---
target: questions/exam-f3ret/cia-f3ret-2025s-q2.md
created: 2026-12-24
---

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-chk-f3ret
- run_id: 2026-12-24T04:32Z/d8da
- date: 2026-12-24
- status_set: verified
- confidence: high
- checks_run: Every part worked before the answer was read. Stem, published answers and tables compared by script with the PDFs and workbook; French originals read beside the translations. Stress losses 0.30, 0.30, 0.48 and 0.36 recomputed.
- sources_checked: CIA, April 2025 F3RET exam, sample solutions and workbook (zip), sha256:694e6fc1ebae4ad9914b58ae9a7563b59a6298d5924bd04fe4e452aa3567d43d — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=816706&fid=816707; CAPSA, Guideline No. 10, Guideline for Risk Management for Plan Administrators (9 September 2024), Appendix C, sha256:21c72e83309f509d67aaea541378d7db5147d75f6354050615ad5a97f4a94b7a — https://www.capsa-acor.org/Documents/View/2101

## [F-001] Translation of 2e
- entry_type: finding
- author: agent:validate-chk-f3ret
- run_id: 2026-12-24T04:32Z/d8da
- date: 2026-12-24
- severity: minor
- status: open
- locus: Part e, English
- claim: 0,48 billion
- evidence: The English keeps the French decimal comma and drops the (i) label.
- source_rank: 1
- proposed_action: Write 0.48 billion and restore (i).
- applied: false
- fingerprint: a241b6c18f93

## [F-002] Two published statements need a note
- entry_type: finding
- author: agent:validate-chk-f3ret
- run_id: 2026-12-24T04:32Z/d8da
- date: 2026-12-24
- severity: minor
- status: open
- locus: Parts a (ID 4) and d (2)
- claim: long futures; rates may be lower than expected
- evidence: Long currency futures reduce the risk only of a fund that owes the foreign currency; a fund that holds foreign assets sells them. A bondholder loses when rates rise. The stem's 90% VaR of $0.990 billion is also above its 95% and 99% values, so it is probably 0.099.
- proposed_action: Add an error note on each.
- applied: false
- fingerprint: c47314874804

## [F-003] The 2d note leaves out the liabilities
- entry_type: finding
- author: agent:validate-chk-f3ret2
- run_id: 2026-12-24T04:48Z/8788
- date: 2026-12-24
- severity: minor
- status: open
- locus: Part d, our note
- claim: They hurt the fund only through the lower rate at which it reinvests the coupons
- evidence: Rank 1: CAPSA Guideline No. 10, section 7.4.5, p. 27, says risks can affect plan liabilities through discount rates. Lower rates raise the value of a pension plan's liabilities, so for the fund the coupons aren't the only way they hurt. The note's direction is right for the bond taken alone.
- source_rank: 1
- proposed_action: Limit the sentence to the bond: "On this bond, they hurt only through the lower rate at which the coupons are reinvested. They also raise the value of the plan's liabilities."
- applied: false
- fingerprint: 0257ccb81c8b

## [F-002/R] Correction applied
- entry_type: resolution
- author: agent:validate-chk-f3ret2
- run_id: 2026-12-24T04:48Z/8788
- date: 2026-12-24
- resolves: F-002
- status: resolved
- note: Both notes are right. The figure for 90% can't exceed those for higher confidence levels: 0.099 sits below 0.108 and 0.112, and 0.990 doesn't, so a misprint is probable. The four losses (0.30, 0.30, 0.48, 0.36) were recomputed.

## [C-002] Validation pass — verified
- entry_type: comment
- author: agent:validate-chk-f3ret2
- run_id: 2026-12-24T04:48Z/8788
- date: 2026-12-24
- status_set: verified
- confidence: high
- checks_run: Worked each part from the paper before reading our note; arithmetic recomputed; answers compared with the paper and sample solutions
- sources_checked: CIA, April 2025 F3RET exam, sample solutions and workbook (zip), sha256:694e6fc1ebae4ad9914b58ae9a7563b59a6298d5924bd04fe4e452aa3567d43d — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=816706&fid=816707; CAPSA, Guideline No. 10, Guideline for Risk Management for Plan Administrators (9 September 2024), Appendix C, sha256:21c72e83309f509d67aaea541378d7db5147d75f6354050615ad5a97f4a94b7a — https://www.capsa-acor.org/Documents/View/2101

## [F-001/R] Correction applied
- entry_type: resolution
- author: agent:validate-chk3
- date: 2026-12-24
- resolves: F-001
- status: resolved
- note: The English reads "0.48 billion", and the (i) label is there.

## [F-003/R] Correction applied
- entry_type: resolution
- author: agent:validate-chk3
- date: 2026-12-24
- resolves: F-003
- status: resolved
- note: The note limits the reinvestment loss to the bond and adds that lower rates raise the value of the pensions owed. Both are right.

## [C-003] Validation pass — verified
- entry_type: comment
- author: agent:validate-chk3
- date: 2026-12-24
- status_set: verified
- confidence: high
- checks_run: The two changed sentences only (the 2d note and the translation of 2e); the comparison with the file last verified shows no other change. The four stress losses recomputed.
- sources_checked: CIA, April 2025 F3RET exam, sample solutions and workbook (zip), sha256:694e6fc1ebae4ad9914b58ae9a7563b59a6298d5924bd04fe4e452aa3567d43d — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=816706&fid=816707; CAPSA, Guideline No. 10, Guideline for Risk Management for Plan Administrators (9 September 2024), Appendix C, sha256:21c72e83309f509d67aaea541378d7db5147d75f6354050615ad5a97f4a94b7a — https://www.capsa-acor.org/Documents/View/2101
