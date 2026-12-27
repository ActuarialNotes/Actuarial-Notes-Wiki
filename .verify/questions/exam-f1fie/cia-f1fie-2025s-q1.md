---
target: questions/exam-f1fie/cia-f1fie-2025s-q1.md
created: 2026-12-25
---

## [F-001] A blank column heading is missing
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-25T20:48Z/fadf
- date: 2026-12-25
- severity: minor
- status: open
- locus: part b, table heading
- claim: The table's first heading is Issuer A, so the row labels sit under Issuer A and every issuer's figures are one column out.
- evidence: The paper (p.3) prints an empty heading above the row labels, then Issuer A to Issuer E.
- source_rank: 1
- proposed_action: Start the heading row with an empty cell: | | Issuer A | Issuer B | Issuer C | Issuer D | Issuer E |, with six columns in the line below it.
- applied: false
- fingerprint: 2a1826ef4a52

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-25T20:48Z/fadf
- date: 2026-12-25
- status_set: verified
- confidence: high
- checks_run: The question and sample answers were compared with the CIA's paper and sample solutions. Every calculation was reworked in code. The answers to parts b and c written by Actuarial Notes were checked and agree.
- sources_checked: CIA, Exam F1FIE, Spring 2025: exam paper p.2-3; sample solutions p.5, sha256:dde2407670398a7e80efb8021b603402c811a95526756b8de17d89c1386d4c75 — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=850021&fid=850022

## [F-001/R] Correction checked
- entry_type: resolution
- author: agent:validate-chk-f1fie-c
- run_id: 2026-12-25T21:01Z/1ccb
- date: 2026-12-25
- resolves: F-001
- status: resolved
- note: The table now has an empty first heading cell and six columns, as on p.2 of the paper and in the workbook tab Q1b.

## [C-002] Validation pass — verified
- entry_type: comment
- author: agent:validate-chk-f1fie-c
- run_id: 2026-12-25T21:01Z/1ccb
- date: 2026-12-25
- status_set: verified
- confidence: high
- checks_run: part b table compared with the exam paper and the workbook
- sources_checked: CIA, Exam F1FIE, Spring 2025: exam paper p.2-3; sample solutions p.5, sha256:dde2407670398a7e80efb8021b603402c811a95526756b8de17d89c1386d4c75 — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=850021&fid=850022
