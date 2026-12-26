---
target: questions/exam-f3ret/cia-f3ret-2025s-q6.md
created: 2026-12-24
---

## [C-001] Validation pass — in_review
- entry_type: comment
- author: agent:validate-chk-f3ret
- run_id: 2026-12-24T04:32Z/d8da
- date: 2026-12-24
- status_set: in_review
- checks_run: Every part worked before the answer was read. Stem, published answers and tables compared by script with the PDFs and workbook; French originals read beside the translations. 24, 0.67, 1.1705, 6.51%, 0.5405 and 4.62% recomputed. 6d(ii) is wrong as published and carries no note.
- sources_checked: CIA, April 2025 F3RET exam, sample solutions and workbook (zip), sha256:694e6fc1ebae4ad9914b58ae9a7563b59a6298d5924bd04fe4e452aa3567d43d — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=816706&fid=816707; Huang & Lalani, Corporate Pension Risk Management and Corporate Finance (SOA, 2015), pp. 9, 14, 20-21 and 27, sha256:a65dd876e022aa509512ea026b66de0f4423835b23a6056f346594ddbc32ddf7 — https://www.soa.org/globalassets/assets/files/research/projects/research-2015-corporate-pension-risk-management.pdf

## [F-001] The published 6d(ii) is wrong: the hurdle rate doesn't fall
- entry_type: finding
- author: agent:validate-chk-f3ret
- run_id: 2026-12-24T04:32Z/d8da
- date: 2026-12-24
- severity: major
- status: open
- locus: Part d(ii)
- claim: the hurdle rate will be lower under the holistic balance sheet
- evidence: Moving pension assets to debt lowers the pension asset beta to 0.54625. The beta of the operating assets belongs to the business and stays 0.5405, so the hurdle rate stays 4.62%. What falls is the equity beta, from 2.00 to 1.71 (Huang & Lalani, pp. 20-21). If 6c is instead recomputed with the equity beta held at 2, the operating beta is 0.698 and the rate rises to 5.09%. It isn't lower either way.
- source_rank: 1
- proposed_action: Add an error note with these figures. Someone other than its author should check it.
- applied: false
- fingerprint: f3832ae653fc

## [F-001/R] Correction applied
- entry_type: resolution
- author: agent:validate-chk-f3ret2
- run_id: 2026-12-24T04:48Z/8788
- date: 2026-12-24
- resolves: F-001
- status: resolved
- note: The note is right. Recomputed: operating-asset beta 0.54045 and hurdle 4.62% unchanged by the plan's mix; plan-asset beta 0.54625 and equity beta 1.711 after the change; 5.09% only if the equity beta is held at 2.

## [C-002] Validation pass — verified
- entry_type: comment
- author: agent:validate-chk-f3ret2
- run_id: 2026-12-24T04:48Z/8788
- date: 2026-12-24
- status_set: verified
- confidence: high
- checks_run: Worked each part from the paper before reading our note; arithmetic recomputed; answers compared with the paper and sample solutions
- sources_checked: CIA, April 2025 F3RET exam, sample solutions and workbook (zip), sha256:694e6fc1ebae4ad9914b58ae9a7563b59a6298d5924bd04fe4e452aa3567d43d — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=816706&fid=816707; Huang & Lalani, Corporate Pension Risk Management and Corporate Finance (SOA, 2015), pp. 9, 14, 20-21 and 27, sha256:a65dd876e022aa509512ea026b66de0f4423835b23a6056f346594ddbc32ddf7 — https://www.soa.org/globalassets/assets/files/research/projects/research-2015-corporate-pension-risk-management.pdf
