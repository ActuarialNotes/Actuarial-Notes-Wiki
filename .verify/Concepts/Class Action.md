---
target: Concepts/Class Action.md
created: 2026-12-25
---

## [F-001] One of the B.C. requirements is missing
- entry_type: finding
- author: agent:validate-chk-6u-us
- run_id: 2026-12-25T22:41Z/173e
- date: 2026-12-25
- severity: minor
- status: open
- locus: The numbered list on certification
- claim: certifies it only if it finds four things
- evidence: Class Proceedings Act, RSBC 1996 c. 50, s. 4(1) has five requirements. The first is that the pleadings disclose a cause of action.
- source_rank: 1
- proposed_action: Add as item 1 "Pleadings that disclose a cause of action.", make the class "An identifiable class of two or more people.", and link s. 4 at https://www.bclaws.gov.bc.ca/civix/document/id/complete/statreg/96050_01
- applied: false
- fingerprint: 9a31366720b0

## [F-002] Older claims with no source
- entry_type: finding
- author: agent:validate-chk-6u-us
- run_id: 2026-12-25T22:41Z/173e
- date: 2026-12-25
- severity: minor
- status: open
- locus: The Canadian and general sections
- claim: That certification usually forces a settlement and refusal usually ends the matter; the kinds of action insurers face; the reserving section; Ontario, Quebec and B.C. as the main venues; Quebec as the most permissive; filings rising; cost rules making Canada less expansive than the U.S. The arithmetic in the example is right.
- evidence: The page cites no source for these claims, and none was opened for them in this pass.
- source_rank: 5
- proposed_action: Cite an Exam 6C reading for the Canadian trends, or cut the claims about frequency and venue.
- applied: false
- fingerprint: 5c7f802d1599

## [C-001] Validation pass — in_review
- entry_type: comment
- author: agent:validate-chk-6u-us
- run_id: 2026-12-25T22:41Z/173e
- date: 2026-12-25
- status_set: in_review
- checks_run: The U.S. section is right against Rule 23 and § 1332(d). The B.C. test omits one requirement, and the other Canadian claims have no source.
- sources_checked: Federal Rules of Civil Procedure, Rule 23(a), (b)(3), (c)(2), (c)(3) and (e), sha256:848b4a4a20bd575075cc7a03503b84063ceed7a0cd6dfd8727605b88def50f49 — https://www.govinfo.gov/content/pkg/USCODE-2023-title28/pdf/USCODE-2023-title28-app-federalru-dup1-rule23.pdf; 28 U.S.C. § 1332, § 1332(d)(2), (5) and (6), sha256:b8746a7e5fa99850b433edddb3a3bcb43ee74fee7a5a058e3edc201f6988cf7b — https://www.govinfo.gov/content/pkg/USCODE-2023-title28/pdf/USCODE-2023-title28-partIV-chap85-sec1332.pdf; British Columbia, Class Proceedings Act, RSBC 1996 c. 50, s. 4(1), sha256:fa273e307fac523c08d2d661095a5d9dbab7e082ce8b4133829c7576eb2d45bf — https://www.bclaws.gov.bc.ca/civix/document/id/complete/statreg/96050_01

## [F-001/R] Fix rechecked
- entry_type: resolution
- author: agent:validate-chk-6u-us
- date: 2026-12-25
- resolves: F-001
- status: resolved
- note: Applied. The new text was read against the source it links.

## [F-002/R] Fix rechecked
- entry_type: resolution
- author: agent:validate-chk-6u-us
- date: 2026-12-25
- resolves: F-002
- status: resolved
- note: Applied. The new text was read against the source it links.

## [F-003] The no-costs rule starts with the certification application
- entry_type: finding
- author: agent:validate-chk-6u-us
- date: 2026-12-25
- severity: nit
- status: open
- locus: "Legal costs"
- claim: In British Columbia each side normally bears its own from certification on.
- evidence: Class Proceedings Act, RSBC 1996 c. 50, s. 37(1) bars costs on the application for certification itself.
- source_rank: 1
- proposed_action: Replace "from certification on" with "from the certification application on".
- applied: false
- fingerprint: 0a2555fc4e71

## [F-004] "Both" has no clear antecedent
- entry_type: finding
- author: agent:validate-chk-6u-us
- date: 2026-12-25
- severity: nit
- status: open
- locus: Last sentence of the paragraph on growth
- claim: Both are among the tort litigation trends an actuary follows.
- evidence: The sentences before it name class actions, two provinces and the case count.
- source_rank: 1
- proposed_action: Replace with "Class actions are among the [[Tort Litigation|tort litigation]] trends an actuary follows."
- applied: false
- fingerprint: 2f6b5405360b

## [C-002] Validation pass — verified
- entry_type: comment
- author: agent:validate-chk-6u-us
- date: 2026-12-25
- status_set: verified
- confidence: medium
- checks_run: Every Canadian figure and rule matches the source linked. The U.S. section is unchanged since the pass that checked it.
- sources_checked: Federal Rules of Civil Procedure, Rule 23(a), (b)(3), (c)(2), (c)(3) and (e), sha256:848b4a4a20bd575075cc7a03503b84063ceed7a0cd6dfd8727605b88def50f49 — https://www.govinfo.gov/content/pkg/USCODE-2023-title28/pdf/USCODE-2023-title28-app-federalru-dup1-rule23.pdf; 28 U.S.C. § 1332, § 1332(d)(2), (5) and (6), sha256:b8746a7e5fa99850b433edddb3a3bcb43ee74fee7a5a058e3edc201f6988cf7b — https://www.govinfo.gov/content/pkg/USCODE-2023-title28/pdf/USCODE-2023-title28-partIV-chap85-sec1332.pdf; British Columbia, Class Proceedings Act, RSBC 1996 c. 50, s. 4(1), sha256:fa273e307fac523c08d2d661095a5d9dbab7e082ce8b4133829c7576eb2d45bf — https://www.bclaws.gov.bc.ca/civix/document/id/complete/statreg/96050_01; Law Commission of Ontario, Class Actions, 2019, PDF pages 13, 22 to 24, 47, 54, 86 and 134, sha256:0e72f7c026ddef317c52d491c20d58808fa11f93cf77f50a5b9bd9c88d8ba0be — https://www.lco-cdo.org/wp-content/uploads/2019/07/LCO-Class-Actions-Report-FINAL-July-17-2019.pdf; SOA, Tort Law study note, section 6.2, PDF pages 63 to 65, sha256:5316698581bb73d51dbcfb9a74ea92254fed6fc2b018253e2b26abc346ca2a6f — https://www.soa.org/globalassets/assets/files/edu/2025/fall/study-note/2025-11-gi-201-study-note-tort-law.pdf; Allstate Insurance Company, 2025 statutory notes, PDF pages 47 and 48, sha256:a5e27827a681eccff1593a306558d276acd3525b6fe814dc6ca82fa1022c4f50 — https://www.allstatecorporation.com/resources/allstate/attachments/about/2025-4th-quarter-aic-quarterly-statutory-info.pdf; Friedland, Estimating Unpaid Claims Using Basic Techniques, PDF page 201, sha256:5e9830823346d2001d9bdcebecd0d0d399cac32a9a63d5cf021a6c7f03d50464 — https://www.casact.org/sites/default/files/2021-03/5_Friedland.pdf; CIA, Financial Condition Testing educational note, PDF page 48, sha256:5502a6c0c143d68852377d0e92c15559af43b28ed56481dd75c4faf5edf5d3e0 — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=36179&fid=16915

## [F-003/R] Fix rechecked
- entry_type: resolution
- author: agent:validate-chk-6u-us
- date: 2026-12-25
- resolves: F-003
- status: resolved
- note: Applied as worded.

## [F-004/R] Fix rechecked
- entry_type: resolution
- author: agent:validate-chk-6u-us
- date: 2026-12-25
- resolves: F-004
- status: resolved
- note: Applied as worded.

## [C-003] Validation pass — verified
- entry_type: comment
- author: agent:validate-chk-6u-us
- date: 2026-12-25
- status_set: verified
- confidence: medium
- checks_run: Reread whole after the fixes. The British Columbia costs line matches s. 37(1) of the Class Proceedings Act. Nothing else changed since the last pass, whose sources carry forward.
- sources_checked: Federal Rules of Civil Procedure, Rule 23(a), (b)(3), (c)(2), (c)(3) and (e), sha256:848b4a4a20bd575075cc7a03503b84063ceed7a0cd6dfd8727605b88def50f49 — https://www.govinfo.gov/content/pkg/USCODE-2023-title28/pdf/USCODE-2023-title28-app-federalru-dup1-rule23.pdf; 28 U.S.C. § 1332, § 1332(d)(2), (5) and (6), sha256:b8746a7e5fa99850b433edddb3a3bcb43ee74fee7a5a058e3edc201f6988cf7b — https://www.govinfo.gov/content/pkg/USCODE-2023-title28/pdf/USCODE-2023-title28-partIV-chap85-sec1332.pdf; British Columbia, Class Proceedings Act, RSBC 1996 c. 50, s. 4(1), sha256:fa273e307fac523c08d2d661095a5d9dbab7e082ce8b4133829c7576eb2d45bf — https://www.bclaws.gov.bc.ca/civix/document/id/complete/statreg/96050_01; Law Commission of Ontario, Class Actions, 2019, PDF pages 13, 22 to 24, 47, 54, 86 and 134, sha256:0e72f7c026ddef317c52d491c20d58808fa11f93cf77f50a5b9bd9c88d8ba0be — https://www.lco-cdo.org/wp-content/uploads/2019/07/LCO-Class-Actions-Report-FINAL-July-17-2019.pdf; SOA, Tort Law study note, section 6.2, PDF pages 63 to 65, sha256:5316698581bb73d51dbcfb9a74ea92254fed6fc2b018253e2b26abc346ca2a6f — https://www.soa.org/globalassets/assets/files/edu/2025/fall/study-note/2025-11-gi-201-study-note-tort-law.pdf; Allstate Insurance Company, 2025 statutory notes, PDF pages 47 and 48, sha256:a5e27827a681eccff1593a306558d276acd3525b6fe814dc6ca82fa1022c4f50 — https://www.allstatecorporation.com/resources/allstate/attachments/about/2025-4th-quarter-aic-quarterly-statutory-info.pdf; Friedland, Estimating Unpaid Claims Using Basic Techniques, PDF page 201, sha256:5e9830823346d2001d9bdcebecd0d0d399cac32a9a63d5cf021a6c7f03d50464 — https://www.casact.org/sites/default/files/2021-03/5_Friedland.pdf; CIA, Financial Condition Testing educational note, PDF page 48, sha256:5502a6c0c143d68852377d0e92c15559af43b28ed56481dd75c4faf5edf5d3e0 — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=36179&fid=16915
