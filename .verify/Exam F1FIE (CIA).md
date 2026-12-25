---
target: Exam F1FIE (CIA).md
created: 2026-12-25
---

## [F-001] Mortgage-default models link to a page that doesn't cover them
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-25T20:48Z/fadf
- date: 2026-12-25
- severity: minor
- status: open
- locus: the line naming mortgage-default models
- claim: The words link to Mortgage-Backed Security.
- evidence: The CIA's syllabus asks for models of mortgage default. The linked page teaches prepayment and has no model of default, and no other page here does.
- source_rank: 1
- proposed_action: Add a section on mortgage default models to Mortgage-Backed Security, or write a page for it.
- applied: false
- fingerprint: b67ace124d08

## [F-002] Rating agency expectations link to a page with little on liquidity
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-25T20:48Z/fadf
- date: 2026-12-25
- severity: nit
- status: open
- locus: the line naming rating agency expectations for liquidity
- claim: The words link to Rating Agency.
- evidence: That page is written for property and casualty insurers and says almost nothing about liquidity. Liquidity Risk Management has a section on rating agencies.
- source_rank: 1
- proposed_action: Link to the Rating agencies section of Liquidity Risk Management.
- applied: false
- fingerprint: 10f96a3f99ed

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-25T20:48Z/fadf
- date: 2026-12-25
- status_set: verified
- confidence: high
- checks_run: Every objective, weight and reading was compared with the CIA's syllabus. Every link leads to an existing page and heading.
- sources_checked: FCIA Syllabus - Finance, Investments and ERM Track with Option in Banking, Exam F1FIE, pp.5-7, sha256:596ac4b5b2e73cdc20410d14652686301c4d219b2bf85fd838751770de91b539 — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=36225&fid=17007

## [F-001/R] Correction checked
- entry_type: resolution
- author: agent:validate-chk-f1fie-c
- run_id: 2026-12-25T21:01Z/1ccb
- date: 2026-12-25
- resolves: F-001
- status: resolved
- note: The link opens the new section Mortgage default models, which describes the models and uses one to value a pool.

## [F-002/R] Correction checked
- entry_type: resolution
- author: agent:validate-chk-f1fie-c
- run_id: 2026-12-25T21:01Z/1ccb
- date: 2026-12-25
- resolves: F-002
- status: resolved
- note: The link opens the section Rating agencies on Liquidity Risk Management, which covers expectations for liquidity and the effect on ratings.

## [C-002] Validation pass — verified
- entry_type: comment
- author: agent:validate-chk-f1fie-c
- run_id: 2026-12-25T21:01Z/1ccb
- date: 2026-12-25
- status_set: verified
- confidence: high
- checks_run: the two changed links
- sources_checked: FCIA Syllabus - Finance, Investments and ERM Track with Option in Banking, Exam F1FIE, pp.5-7, sha256:596ac4b5b2e73cdc20410d14652686301c4d219b2bf85fd838751770de91b539 — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=36225&fid=17007
