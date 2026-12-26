---
target: Exam F3ILA (CIA).md
created: 2026-12-24
---

## [F-001] Some links open pages written for other insurers
- entry_type: finding
- author: agent:validate-chk-f3ila
- run_id: 2026-12-24T03:30Z/88af
- date: 2026-12-24
- severity: minor
- status: open
- locus: links in the learning objectives
- claim: The links for strategic risk, responsible investment, regulatory risk, physical risk, climate risk, climate liability risk, data issues, investment policy statement, foreign exchange risk and concentration risk.
- evidence: Each page defines its term correctly, but its examples are about property and casualty insurers or, for the investment policy statement, pension plans. The rules quoted for foreign exchange and concentration risk are from the capital test for property and casualty insurers, not LICAT.
- source_rank: 2
- proposed_action: Add a life insurance example or the LICAT rule to each page.
- applied: false
- fingerprint: d4f23beeff9a

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-chk-f3ila
- run_id: 2026-12-24T03:30Z/88af
- date: 2026-12-24
- status_set: verified
- confidence: high
- checks_run: Every objective, aim and instruction compared with the syllabus, both ways; every link opened and read against its line.
- sources_checked: CIA, FCIA syllabus, Exam F3ILA, PDF pp.13-16, sha256:ff0543bc33cd8d299931b668b66d589ebd03f5bc7595fd11ce67173d4e1a9097 — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=848063&fid=848064

## [F-001/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-24T03:45Z/d91e
- date: 2026-12-24
- resolves: F-001
- status: resolved
- note: Each of the ten pages now has a section on life insurers, and the foreign exchange and concentration pages give the LICAT rules. All ten sections were checked against their sources and their figures recomputed.
