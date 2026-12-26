---
target: questions/exam-f3gb/cia-f3gb-2025s-q6.md
created: 2026-12-26
---

## [F-001] The note to the termination rate table is missing
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-26T01:08Z/c2be
- date: 2026-12-26
- severity: minor
- status: open
- locus: Termination rate table, first column heading
- claim: The heading "Duration of disability*" has an asterisk and no note.
- evidence: The Excel answer sheet, tab "F3GB Q6 Termination rates", cell A15, reads: "*The disability month takes the elimination period into account (i.e., month 1 is the first month after the elimination period)". The April 2025 download holding it is sha256:4f1438f490f36b480c9c9d70dd74a18d7bfcc886d8ac1fcd0db20fd4c2d2a20d.
- source_rank: 1
- proposed_action: Add the note under the table.
- applied: false
- fingerprint: 6732d0529be5

## [C-001] Comment
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-26T01:08Z/c2be
- date: 2026-12-26
- note: The CIA sample solutions (p.12) give one line for the whole of Question 6: "No solutions deemed sufficient were available." No part has a solution, and the solutions workbook has no tab for it. "The next 12 month" in Part b (iii) is the CIA's wording.

## [F-001/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-26T01:19Z/5bfc
- date: 2026-12-26
- resolves: F-001
- status: resolved
- note: The note is now under the table.

## [C-002] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-26T01:19Z/5bfc
- date: 2026-12-26
- status_set: verified
- confidence: high
- checks_run: whole corrected question read again beside the rendered paper: wording, numbers, tables, formulas, lists, part letters and points. The CIA found no sufficient solution to any part
- sources_checked: CIA FCIA Exam 3-GB, April 2025 download (exam PDF p.12, sample solutions p.12, answer sheet tab "F3GB Q6 Termination rates"), sha256:4f1438f490f36b480c9c9d70dd74a18d7bfcc886d8ac1fcd0db20fd4c2d2a20d — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=824425&fid=824427
