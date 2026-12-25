---
target: questions/exam-f3pc/cia-f3pc-2025s-q8.md
created: 2026-12-23
---

## [F-001] Two-row table heading run together
- entry_type: finding
- author: agent:validate-chk-pc-cia
- run_id: 2026-12-23T23:21Z/5bb8
- date: 2026-12-23
- severity: minor
- status: open
- locus: Stem, reserving data table
- claim: Liability for incurred claims Liability for insured claims | Risk adjustment
- evidence: Paper, p. 11: each group heading spans two columns, its amount and its risk adjustment.
- proposed_action: Name the group in each column's heading.
- applied: true
- fingerprint: 8fe5ea2faee4

## [F-002] Commercial property is left out of the incurred claims margin
- entry_type: finding
- author: agent:validate-chk-pc-cia
- run_id: 2026-12-23T23:21Z/5bb8
- date: 2026-12-23
- severity: major
- status: open
- locus: Part b (i), explanation
- claim: 893.75, or 983.125 with the multiplier
- evidence: Page 40.00 leaves the commercial property factor blank. OSFI's Minimum Capital Test guideline, section 4.2, has 10% for commercial property: 1,250 x 10% = 125. The total is 1,018.75, or 1,120.6 with the 1.10 multiplier.
- proposed_action: Keep the participant's words and list this under "Errors in this answer".
- applied: false
- fingerprint: 1da141195c07

## [F-003] The ratio is 172.5%, not 181%
- entry_type: finding
- author: agent:validate-chk-pc-cia
- run_id: 2026-12-23T23:21Z/5bb8
- date: 2026-12-23
- severity: major
- status: open
- locus: Part d, explanation
- claim: Insurance risk 2,029, total capital required 2,733, minimum 1,822, ratio 181%
- evidence: With part b (i) corrected: insurance risk 2,166, diversification credit 111, total 2,869, minimum 1,913, excess capital 1,387 and a ratio of 172.5%. It is still above the 150% target.
- proposed_action: Keep the participant's words and list this under "Errors in this answer".
- applied: false
- fingerprint: 37ffab005286

## [F-004] The ratios quoted start from other figures
- entry_type: finding
- author: agent:validate-chk-pc-cia
- run_id: 2026-12-23T23:21Z/5bb8
- date: 2026-12-23
- severity: minor
- status: open
- locus: Part e, explanation
- claim: 176% before and 130% after
- evidence: From the corrected part d, the ratio goes from 172.5% to 127.9%. The conclusion stands.
- proposed_action: Keep the participant's words and list this under "Errors in this answer".
- applied: false
- fingerprint: 541a5c5ab3f7

## [F-005] The return's lines are printed apart from their figures
- entry_type: finding
- author: agent:validate-chk-pc-cia
- run_id: 2026-12-23T23:21Z/5bb8
- date: 2026-12-23
- severity: minor
- status: open
- locus: Parts a, b and d, explanations
- claim: The line names of pages 20.00, 40.00, 40.05 and 10.00 come first and their figures follow in separate tables.
- evidence: In the sample solutions each figure sits on its line. All the figures are there, but a reader has to match them up.
- proposed_action: Rebuild the pages as tables from the sample solutions in the converter, for the English and the French.
- applied: false
- fingerprint: 08776d6957b6

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-chk-pc-cia
- run_id: 2026-12-23T23:21Z/5bb8
- date: 2026-12-23
- status_set: verified
- confidence: high
- checks_run: questions, points, tables and figures compared with the paper and answer workbook; answers compared with the sample solutions and their workbook; every calculation redone in code; objective and concept tags read against the CIA's syllabus; English translation read against the French
- sources_checked: CIA Exam F3PC April 2025 paper, Q8, pp. 11, 13, sha256:a053b7f9f5957bda1ad3e15fe10f0a8b56d9311e85ad8a2eee275bbc177cd768 — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=741299&fid=741308#member=April%202025%20F3PC%20Exam.pdf; CIA Exam F3PC April 2025 sample solutions, Q8, sha256:1573658ee964da66c94bd5928adc25d04444be98eb3ff215a2e7fec73269e39f — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=741299&fid=741308#member=April%202025%20F3PC%20Sample%20Solutions.pdf; CIA Exam F3PC April 2025 sample solutions workbook, Q8 tabs, sha256:3daabf4f3564277062242994d3a47319183838bcd0e67123af7cd50f84a8a7fb — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=741299&fid=741308#member=F3PC%20Sample%20Solutions.xlsx; OSFI, Minimum Capital Test Guideline (2025), chapters 1, 4 and 5, sha256:c9e2f9936a1a923ae85542d3be934bef36fa8f2aa45e80d11f70893d45596093 — https://www.osfi-bsif.gc.ca/en/guidance/guidance-library/minimum-capital-test-guideline-2025

## [F-001/R] Correction applied
- entry_type: resolution
- author: agent:validate-chk-pc-cia
- date: 2026-12-23
- resolves: F-001
- status: resolved
- note: Each column's heading names its group.

## [F-002/R] Correction applied
- entry_type: resolution
- author: agent:validate-chk-pc-cia
- date: 2026-12-23
- resolves: F-002
- status: resolved
- note: The error note under part b now says this, with the right figures. The answer is kept as the CIA printed it.

## [F-003/R] Correction applied
- entry_type: resolution
- author: agent:validate-chk-pc-cia
- date: 2026-12-23
- resolves: F-003
- status: resolved
- note: The error note under part d now says this, with the right figures. The answer is kept as the CIA printed it.

## [F-004/R] Correction applied
- entry_type: resolution
- author: agent:validate-chk-pc-cia
- date: 2026-12-23
- resolves: F-004
- status: resolved
- note: The error note under part e now says this, with the right figures. The answer is kept as the CIA printed it.

## [C-002] Validation pass — in_review
- entry_type: comment
- author: agent:validate-chk-pc-cia
- date: 2026-12-23
- status_set: in_review
- checks_run: questions, points, tables and figures compared with the paper and answer workbook; answers compared with the sample solutions and their workbook; every calculation redone in code; objective and concept tags read against the CIA's syllabus; English translation read against the French; error notes, where there are any, recomputed and read against the sources
- sources_checked: CIA Exam F3PC April 2025 paper, Q8, pp. 11, 13, sha256:a053b7f9f5957bda1ad3e15fe10f0a8b56d9311e85ad8a2eee275bbc177cd768 — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=741299&fid=741308#member=April%202025%20F3PC%20Exam.pdf; CIA Exam F3PC April 2025 sample solutions, Q8, sha256:1573658ee964da66c94bd5928adc25d04444be98eb3ff215a2e7fec73269e39f — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=741299&fid=741308#member=April%202025%20F3PC%20Sample%20Solutions.pdf; CIA Exam F3PC April 2025 sample solutions workbook, Q8 tabs, sha256:3daabf4f3564277062242994d3a47319183838bcd0e67123af7cd50f84a8a7fb — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=741299&fid=741308#member=F3PC%20Sample%20Solutions.xlsx; OSFI, Minimum Capital Test Guideline (2025), chapters 1, 4 and 5, sha256:c9e2f9936a1a923ae85542d3be934bef36fa8f2aa45e80d11f70893d45596093 — https://www.osfi-bsif.gc.ca/en/guidance/guidance-library/minimum-capital-test-guideline-2025
- note: The checks pass. The file carries Actuarial Notes' own additions (an English translation, an error note, or both), so it stays in review until a person has read them.

## [C-003] Validation pass — verified
- entry_type: comment
- author: agent:validate-chk-pc-cia2
- run_id: 2026-12-24T00:19Z/602c
- date: 2026-12-24
- status_set: verified
- confidence: high
- checks_run: second agent's check of the text Actuarial Notes wrote: each English translation read against the French sentence by sentence, every figure compared; each error note recomputed or read against the answer and its source. The CIA's own text, figures and tags were checked in the pass before this one.
- sources_checked: CIA Exam F3PC April 2025 paper, Q8, pp. 11, 13, sha256:a053b7f9f5957bda1ad3e15fe10f0a8b56d9311e85ad8a2eee275bbc177cd768 — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=741299&fid=741308#member=April%202025%20F3PC%20Exam.pdf; CIA Exam F3PC April 2025 sample solutions, Q8, sha256:1573658ee964da66c94bd5928adc25d04444be98eb3ff215a2e7fec73269e39f — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=741299&fid=741308#member=April%202025%20F3PC%20Sample%20Solutions.pdf; CIA Exam F3PC April 2025 sample solutions workbook, Q8 tabs, sha256:3daabf4f3564277062242994d3a47319183838bcd0e67123af7cd50f84a8a7fb — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=741299&fid=741308#member=F3PC%20Sample%20Solutions.xlsx; OSFI, Minimum Capital Test Guideline (2025), chapters 1, 4 and 5, sha256:c9e2f9936a1a923ae85542d3be934bef36fa8f2aa45e80d11f70893d45596093 — https://www.osfi-bsif.gc.ca/en/guidance/guidance-library/minimum-capital-test-guideline-2025
- note: A second agent, which did not write this text, has checked it, which is enough to verify it (maintainer's decision, 24 Dec 2026). No person has read it yet, so its label stays.

## [C-004] Validation pass — verified
- entry_type: comment
- author: agent:validate-chk-6u-us2
- run_id: 2026-12-25T23:14Z/74ed
- date: 2026-12-25
- status_set: verified
- confidence: high
- checks_run: Recheck of the figures corrected in the answer's tables. Each changed row was matched to its row in the CIA's sample solutions workbook, and every changed cell was formatted again from its stored value and number format by separate code. The rest of the file was compared with the version last checked.
- sources_checked: CIA Exam F3PC April 2025 paper, Q8, pp. 11, 13, sha256:a053b7f9f5957bda1ad3e15fe10f0a8b56d9311e85ad8a2eee275bbc177cd768 — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=741299&fid=741308#member=April%202025%20F3PC%20Exam.pdf; CIA Exam F3PC April 2025 sample solutions, Q8, sha256:1573658ee964da66c94bd5928adc25d04444be98eb3ff215a2e7fec73269e39f — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=741299&fid=741308#member=April%202025%20F3PC%20Sample%20Solutions.pdf; CIA Exam F3PC April 2025 sample solutions workbook, Q8 tabs, sha256:3daabf4f3564277062242994d3a47319183838bcd0e67123af7cd50f84a8a7fb — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=741299&fid=741308#member=F3PC%20Sample%20Solutions.xlsx; OSFI, Minimum Capital Test Guideline (2025), chapters 1, 4 and 5, sha256:c9e2f9936a1a923ae85542d3be934bef36fa8f2aa45e80d11f70893d45596093 — https://www.osfi-bsif.gc.ca/en/guidance/guidance-library/minimum-capital-test-guideline-2025
- note: Every changed figure agrees with the workbook, and nothing else in the text changed.
