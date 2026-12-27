---
target: questions/exam-f1fie/cia-f1fie-2025s-q12.md
created: 2026-12-25
---

## [F-001] The parameters are printed twice
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-25T20:48Z/fadf
- date: 2026-12-25
- severity: minor
- status: open
- locus: part c, after the instruction to use the Q12c tab
- claim: The sentence After calibrating the market data into the CIR model is repeated, followed by = 0.6, = 7% and = 6.25 % with no symbols.
- evidence: The paper prints the sentence and the parameters once. The picture earlier in part c already shows them with their symbols.
- source_rank: 1
- proposed_action: Delete the repeated sentence and the three lines after it.
- applied: false
- fingerprint: 6b3939105e1c

## [F-002] The chart of the coupons is missing
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-25T20:48Z/fadf
- date: 2026-12-25
- severity: minor
- status: open
- locus: part d
- claim: The question refers to a graph of the coupon payments and shows only its axis labels: 0.50 to 3.00 and Time.
- evidence: The paper (p.20) prints a bar chart with coupons of 10, 10, 20, 20, 30 and 30 at half-yearly times. The amounts are also in the question's text, so it can still be answered.
- source_rank: 1
- proposed_action: Replace the two lines of axis labels with a picture of the chart.
- applied: false
- fingerprint: c4ec9cf7024f

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-25T20:48Z/fadf
- date: 2026-12-25
- status_set: verified
- confidence: high
- checks_run: The question and sample answers were compared with the CIA's paper and sample solutions. Every calculation was reworked in code. The answer to part a written by Actuarial Notes was checked and agrees.
- sources_checked: CIA, Exam F1FIE, Spring 2025: exam paper p.19-20; sample solutions p.16; sample solutions workbook, sha256:dde2407670398a7e80efb8021b603402c811a95526756b8de17d89c1386d4c75 — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=850021&fid=850022

## [F-001/R] Correction checked
- entry_type: resolution
- author: agent:validate-chk-f1fie-c
- run_id: 2026-12-25T21:01Z/1ccb
- date: 2026-12-25
- resolves: F-001
- status: resolved
- note: The parameters and the table are printed once, with part c, as on p.19 of the paper. Compared line by line with the rendered page.

## [F-002/R] Correction checked
- entry_type: resolution
- author: agent:validate-chk-f1fie-c
- run_id: 2026-12-25T21:01Z/1ccb
- date: 2026-12-25
- resolves: F-002
- status: resolved
- note: The coupon chart is with part d and matches p.20: 10, 10, 20, 20, 30 and 30 at times 0.5 to 3.0, with the same axes.

## [C-002] Validation pass — verified
- entry_type: comment
- author: agent:validate-chk-f1fie-c
- run_id: 2026-12-25T21:01Z/1ccb
- date: 2026-12-25
- status_set: verified
- confidence: high
- checks_run: whole layout, four equation images and the chart compared with pp.19-20 of the paper; C, D and E recomputed
- sources_checked: CIA, Exam F1FIE, Spring 2025: exam paper p.19-20; sample solutions p.16; sample solutions workbook, sha256:dde2407670398a7e80efb8021b603402c811a95526756b8de17d89c1386d4c75 — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=850021&fid=850022
