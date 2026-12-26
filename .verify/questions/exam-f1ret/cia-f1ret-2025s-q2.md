---
target: questions/exam-f1ret/cia-f1ret-2025s-q2.md
created: 2026-12-25
---

## [F-001] 2(c)(iii) recommends the wrong calibration for accounting, with no note
- entry_type: finding
- author: agent:validate-chk-f1ret
- run_id: 2026-12-25T20:23Z/882e
- date: 2026-12-25
- severity: major
- status: open
- locus: Part c, explanation (iii)
- claim: the equilibrium ESG can also be used
- evidence: CIA Educational Note 220174, section 2: the accounting standards, IAS 19 among them, generally require a discount rate chosen by reference to market yields on high-quality corporate debt at the measurement date. That points to a market calibration. This source replaces the IAS 19 text that couldn't be opened.
- source_rank: 1
- proposed_action: Add an error note citing Educational Note 220174, section 2: the accounting liability is discounted at market yields on the measurement date, so the market calibration fits.
- applied: false
- fingerprint: d255db2ab8de

## [C-001] Validation pass — in_review
- entry_type: comment
- author: agent:validate-chk-f1ret
- run_id: 2026-12-25T20:23Z/882e
- date: 2026-12-25
- status_set: in_review
- checks_run: Solved first: 5.097%. The solution to (b) agrees with the SOA guide, which it cites; "equilibrium" is matched to its steady-state levels. The answer to (c)(iii) conflicts with the accounting standards and has no note. Every figure printed in the CIA files was matched to them; only our own additions differ.
- sources_checked: CIA, Exam FCIA-1: Retirement benefits, June 2025, exam booklet, Q2, sha256:dcd42a5b3a9a579c1dfe8d0ea3d587de4a49f456f243a48b6f85abca0375666f — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=816605&fid=816608#member=June%202025%20F1RET%20Exam.pdf; CIA, F1RET June 2025 sample solutions (workbook), Q2aii, sha256:ed77c186cc64f927cb7e4dad6990fbefe3b575db43d08686ea7184cc29b70587 — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=816605&fid=816608#member=F1RET%20Sample%20Solutions.xlsx; CIA, F1RET June 2025 sample solutions (written), Q2, sha256:9b6c91da2f740eb055b28ead784655add280dd8679e67b080464725c207dbae0 — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=816605&fid=816608#member=June%202025%20F1RET%20Sample%20Solutions.pdf; Society of Actuaries, Economic Scenario Generators: A Practical Guide (2016), pp. 19, 55-56 and 83-85, sha256:48299317cc405120ddcde6f3823eb2d290dd29ae94974b5e721b80581e4f95dd — https://www.soa.org/globalassets/assets/Files/Research/Projects/research-2016-economic-scenario-generators.pdf; CIA, Educational Note 220174, Setting the Accounting Discount Rate Assumption (December 2020), section 2, sha256:12b0446427564068f323022ae99bf37f14c86b40e35b3826b13e68ece8577cca — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=35779&fid=15959

## [F-001/R] Correction checked
- entry_type: resolution
- author: agent:validate-chk-f1ret-b
- run_id: 2026-12-24T04:45Z/9109
- date: 2026-12-25
- resolves: F-001
- status: resolved
- note: The note under (c)(iii) matches Educational Note 220174, section 2, p. 5: accounting standards generally require a rate selected by reference to market yields, at the measurement date, of high-quality corporate debt. Its link opens.

## [C-002] Validation pass — verified
- entry_type: comment
- author: agent:validate-chk-f1ret-b
- run_id: 2026-12-24T04:45Z/9109
- date: 2026-12-25
- status_set: verified
- confidence: high
- checks_run: Recheck by a second agent of the note under (c)(iii), against the written solutions, p. 6, and section 2 of Educational Note 220174. The rest is unchanged since the last pass.
- sources_checked: CIA, Exam FCIA-1: Retirement benefits, June 2025, exam booklet, Q2, sha256:dcd42a5b3a9a579c1dfe8d0ea3d587de4a49f456f243a48b6f85abca0375666f — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=816605&fid=816608#member=June%202025%20F1RET%20Exam.pdf; CIA, F1RET June 2025 sample solutions (workbook), Q2aii, sha256:ed77c186cc64f927cb7e4dad6990fbefe3b575db43d08686ea7184cc29b70587 — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=816605&fid=816608#member=F1RET%20Sample%20Solutions.xlsx; CIA, F1RET June 2025 sample solutions (written), Q2, sha256:9b6c91da2f740eb055b28ead784655add280dd8679e67b080464725c207dbae0 — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=816605&fid=816608#member=June%202025%20F1RET%20Sample%20Solutions.pdf; Society of Actuaries, Economic Scenario Generators: A Practical Guide (2016), pp. 19, 55-56 and 83-85, sha256:48299317cc405120ddcde6f3823eb2d290dd29ae94974b5e721b80581e4f95dd — https://www.soa.org/globalassets/assets/Files/Research/Projects/research-2016-economic-scenario-generators.pdf; CIA, Educational Note 220174, Setting the Accounting Discount Rate Assumption (December 2020), section 2, sha256:12b0446427564068f323022ae99bf37f14c86b40e35b3826b13e68ece8577cca — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=35779&fid=15959
