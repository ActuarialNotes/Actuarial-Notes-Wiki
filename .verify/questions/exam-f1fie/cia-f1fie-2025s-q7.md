---
target: questions/exam-f1fie/cia-f1fie-2025s-q7.md
created: 2026-12-25
---

## [F-001] The answer rests on one reading of the bond's term
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-25T20:48Z/fadf
- date: 2026-12-25
- severity: minor
- status: open
- locus: part b
- claim: The answer values the options on a bond that matures three years from today, two years after the options expire. It gives a call of 2.27 and a put of 0.54 per 100.
- evidence: The CIA's workbook (tab Q7b) uses that reading, and the table in the question runs to three years, which supports it. If the bond matures two years from today, the call is 5.70 and the put 0.0007.
- source_rank: 1
- proposed_action: Add a note under the answer that names the two readings and gives both results. It is not an error in the answer.
- applied: false
- fingerprint: 0fb6dc2f5cf9

## [F-002] A stray line in the answer
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-25T20:48Z/fadf
- date: 2026-12-25
- severity: nit
- status: open
- locus: part a, answer, first line
- claim: The answer opens with T Bond 1: 1.1041.
- evidence: The figure is in the CIA's own workbook (tab Q7a, cells C18 and D18). Nothing in the table uses it.
- source_rank: 1
- proposed_action: Keep the line and add a one-line note that it isn't part of the answer.
- applied: false
- fingerprint: 2bd144b9862e

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-25T20:48Z/fadf
- date: 2026-12-25
- status_set: verified
- confidence: high
- checks_run: The question and sample answers were compared with the CIA's paper and sample solutions. Every calculation was reworked in code.
- sources_checked: CIA, Exam F1FIE, Spring 2025: exam paper p.13; sample solutions p.11; sample solutions workbook, sha256:dde2407670398a7e80efb8021b603402c811a95526756b8de17d89c1386d4c75 — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=850021&fid=850022

## [F-001/R] Correction checked
- entry_type: resolution
- author: agent:validate-chk-f1fie-c
- run_id: 2026-12-25T21:01Z/1ccb
- date: 2026-12-25
- resolves: F-001
- status: resolved
- note: Both readings recomputed from the Vasicek parameters: a bond maturing in 3 years gives 2.265 and 0.539, one maturing in 2 years gives 5.697 and 0.00072. The note says so.

## [F-002/R] Correction checked
- entry_type: resolution
- author: agent:validate-chk-f1fie-c
- run_id: 2026-12-25T21:01Z/1ccb
- date: 2026-12-25
- resolves: F-002
- status: resolved
- note: The note is right: the workbook tab Q7a prints "T Bond 1, 1.1041", and none of the table's values use it. All 18 values in the table were recomputed.

## [C-002] Validation pass — verified
- entry_type: comment
- author: agent:validate-chk-f1fie-c
- run_id: 2026-12-25T21:01Z/1ccb
- date: 2026-12-25
- status_set: verified
- confidence: high
- checks_run: both notes; every value in parts a and b recomputed
- sources_checked: CIA, Exam F1FIE, Spring 2025: exam paper p.13; sample solutions p.11; sample solutions workbook, sha256:dde2407670398a7e80efb8021b603402c811a95526756b8de17d89c1386d4c75 — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=850021&fid=850022
