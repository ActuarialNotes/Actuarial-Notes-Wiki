---
target: questions/exam-f1ret/cia-f1ret-2025s-q5.md
created: 2026-12-25
---

## [F-001] Tables broken by the conversion
- entry_type: finding
- author: agent:validate-chk-f1ret
- run_id: 2026-12-25T20:23Z/882e
- date: 2026-12-25
- severity: minor
- status: open
- locus: Part b, Table 4, and Part c
- claim: Individual life annuity due 6.85 payable to the life aged (x+1) … ; Part c shows a table with blank names
- evidence: In the booklet (pp. 11-12), Table 4 is one table with five annuity rows. Part (c) has no table: the one shown is a leftover of the table of part (b).
- source_rank: 1
- proposed_action: Join the rows of Table 4 and delete the table in part (c).
- applied: false
- fingerprint: b09b224851a4

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-chk-f1ret
- run_id: 2026-12-25T20:23Z/882e
- date: 2026-12-25
- status_set: verified
- confidence: high
- checks_run: Solved first: 12,228.35; 0.91793, 0.95743, 6.3023 and 82,600; 80,239, 76,593 and a loss of 3,646. Independence is needed only for the joint annuity, and the solution states it. The guarantee in (d) is a put option on the account, as the solution says. Every figure printed in the CIA files was matched to them; only our own additions differ.
- sources_checked: CIA, Exam FCIA-1: Retirement benefits, June 2025, exam booklet, Q5, pp. 10-12, sha256:dcd42a5b3a9a579c1dfe8d0ea3d587de4a49f456f243a48b6f85abca0375666f — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=816605&fid=816608#member=June%202025%20F1RET%20Exam.pdf; CIA, F1RET June 2025 sample solutions (workbook), Q5a, sha256:ed77c186cc64f927cb7e4dad6990fbefe3b575db43d08686ea7184cc29b70587 — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=816605&fid=816608#member=F1RET%20Sample%20Solutions.xlsx; Society of Actuaries, Economic Scenario Generators: A Practical Guide (2016), pp. 19, 55-56 and 83-85, sha256:48299317cc405120ddcde6f3823eb2d290dd29ae94974b5e721b80581e4f95dd — https://www.soa.org/globalassets/assets/Files/Research/Projects/research-2016-economic-scenario-generators.pdf

## [F-001/R] Correction checked
- entry_type: resolution
- author: agent:validate-chk-f1ret-b
- run_id: 2026-12-24T04:45Z/9109
- date: 2026-12-25
- resolves: F-001
- status: resolved
- note: Table 4 now has the five annuity rows of the booklet, p. 11, with the same values, and part (c) no longer has a table, as on p. 12.

## [F-002] The notation column of Table 4 is empty for the five annuities
- entry_type: finding
- author: agent:validate-chk-f1ret-b
- run_id: 2026-12-24T04:45Z/9109
- date: 2026-12-25
- severity: nit
- status: open
- locus: Part b, Table 4 and the table to complete
- claim: The Actuarial notation cells of the annuity rows are blank
- evidence: The booklet, pp. 11-12, prints a symbol in each, as a picture: the annuities at x, x+1, y, y+1 and for both lives. The words in the first column say the same, so the question can still be answered.
- source_rank: 1
- proposed_action: Add the symbols as math, read from the booklet page.
- applied: false
- fingerprint: 2249d42bec10

## [C-002] Validation pass — verified
- entry_type: comment
- author: agent:validate-chk-f1ret-b
- run_id: 2026-12-24T04:45Z/9109
- date: 2026-12-25
- status_set: verified
- confidence: high
- checks_run: Recheck by a second agent of Table 4 and part (c) against images of the booklet, pp. 11-12. The rest is unchanged since the last pass.
- sources_checked: CIA, Exam FCIA-1: Retirement benefits, June 2025, exam booklet, Q5, pp. 10-12, sha256:dcd42a5b3a9a579c1dfe8d0ea3d587de4a49f456f243a48b6f85abca0375666f — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=816605&fid=816608#member=June%202025%20F1RET%20Exam.pdf; CIA, F1RET June 2025 sample solutions (workbook), Q5a, sha256:ed77c186cc64f927cb7e4dad6990fbefe3b575db43d08686ea7184cc29b70587 — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=816605&fid=816608#member=F1RET%20Sample%20Solutions.xlsx; Society of Actuaries, Economic Scenario Generators: A Practical Guide (2016), pp. 19, 55-56 and 83-85, sha256:48299317cc405120ddcde6f3823eb2d290dd29ae94974b5e721b80581e4f95dd — https://www.soa.org/globalassets/assets/Files/Research/Projects/research-2016-economic-scenario-generators.pdf
