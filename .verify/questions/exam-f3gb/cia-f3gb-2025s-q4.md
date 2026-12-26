---
target: questions/exam-f3gb/cia-f3gb-2025s-q4.md
created: 2026-12-24
---

## [C-001] Validation pass — in_review
- entry_type: comment
- author: agent:validate-chk-f3gb
- run_id: 2026-12-24T04:30Z/66cb
- date: 2026-12-24
- status_set: in_review
- checks_run: Question, tables and published answer compared with the CIA paper, sample solutions and workbook by code; translations read; table recomputed; findings recorded with the note text to add
- sources_checked: CIA, Exam FCIA-3: Group benefits, April 2025, paper and sample solutions, sha256:4f1438f490f36b480c9c9d70dd74a18d7bfcc886d8ac1fcd0db20fd4c2d2a20d — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=824425&fid=824427

## [F-001] Published answers to c read growth in equity as the return and give no enhancements
- entry_type: finding
- author: agent:validate-chk-f3gb
- run_id: 2026-12-24T04:30Z/66cb
- date: 2026-12-24
- severity: major
- status: open
- locus: Part c (i) and (ii), Explanation
- claim: Dental exceeded its expected ROE; allocate more capital to dental
- evidence: The table gives the growth rate of equity, which also moves with dividends and capital paid in or out, so it is not the year's ROE. Part (ii) asks for two enhancements to the table and gets capital advice, which also contradicts (i): dental's 8.4% expected ROE is below the 15% cost of capital. NOTE TEXT for the Errors callout in part c: '- Part (i) treats the growth rate of equity as the year's return on equity. Equity also changes with dividends and with capital paid in or out, so the table does not show that dental beat its expected 8.4%. One year would not be enough to show it either.' and '- Part (ii) does not name two enhancements to the table. Two that would answer it are each line's net income and return on equity over several years, and each line's required capital with its return set against the 15% cost of capital, LTD included. Giving dental more capital would not create value while its expected return of 8.4% is below 15%.'
- source_rank: 2
- applied: false
- fingerprint: f2913a3e57fe

## [F-001/R] Correction applied
- entry_type: resolution
- author: agent:validate-chk2-f3gb
- run_id: 2026-12-24T04:47Z/d029
- date: 2026-12-24
- resolves: F-001
- status: resolved
- note: The note on part c says it, and adds the same point for life.

## [C-002] Validation pass — verified
- entry_type: comment
- author: agent:validate-chk2-f3gb
- run_id: 2026-12-24T04:47Z/d029
- date: 2026-12-24
- status_set: verified
- confidence: high
- checks_run: Worked from the paper and workbook before the note was read. Table recomputed: the last column is change in equity over beginning equity, not a return. Life's 12.6% is the highest expected return and dental's 8.4% is under 15%. Each sentence of the note stands.
- sources_checked: CIA, Exam FCIA-3: Group benefits, April 2025, paper and sample solutions, sha256:4f1438f490f36b480c9c9d70dd74a18d7bfcc886d8ac1fcd0db20fd4c2d2a20d — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=824425&fid=824427
