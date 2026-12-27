---
target: Concepts/Insurance Contract.md
created: 2026-12-23
---

## [F-001] Priority between assignees misstated
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T22:12Z/dac9
- date: 2026-12-23
- severity: minor
- status: open
- locus: Changing and ending a contract, assignment bullet
- claim: An assignee who gives written notice has priority over later ones.
- evidence: B.C. Insurance Act s.69(1)(a) gives priority over any assignee except one who gave notice earlier. The order of notice decides, so an earlier assignee who gave no notice loses priority.
- source_rank: 1
- proposed_action: State the priority by order of notice.
- applied: true
- fingerprint: fed98090e876

## [F-001/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T22:12Z/dac9
- date: 2026-12-23
- resolves: F-001
- status: resolved
- note: Corrected on the page on 23 December 2026.

## [F-002] Provincial acts overstated
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T22:12Z/dac9
- date: 2026-12-23
- severity: minor
- status: open
- locus: Changing and ending a contract, first sentence
- claim: Each province has its own insurance act.
- evidence: The rules quoted are in the B.C. Insurance Act. The page's sources do not cover every province, and Quebec puts insurance contract rules in its Civil Code.
- source_rank: 3
- proposed_action: Say that the provinces set these rules.
- applied: true
- fingerprint: 65032751b61e

## [F-002/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T22:12Z/dac9
- date: 2026-12-23
- resolves: F-002
- status: resolved
- note: Corrected on the page on 23 December 2026.

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-23T22:12Z/dac9
- date: 2026-12-23
- status_set: verified
- confidence: high
- checks_run: refund recomputed in code; each B.C. rule read in the current Act and regulation; IFRS 17 definition, scope and four examples read paragraph by paragraph; every link opened
- sources_checked: IFRS 17 Insurance Contracts (IFRS Foundation, 2026 issued standards), paras 3, 7; App. A; B17-B27 — https://www.ifrs.org/content/dam/ifrs/publications/html-standards/english/2026/issued/ifrs17.html (sha256 81fe96357c6c94d322df581daed3d3ade75c7273274b5fadd232aa4c5239cfdf); Insurance Act [RSBC 2012] c.1, Part 1, current to 15 December 2026, s.1 — https://www.bclaws.gov.bc.ca/civix/document/id/complete/statreg/12001_01 (sha256 35d4067face153e34b531f49450812f442e13259f5376223fff984d7816eae4c); Insurance Act [RSBC 2012] c.1, Part 2, current to 15 December 2026, ss.8, 10, 16(3), 17, 29 (conditions 1, 3, 5), 35(2) — https://www.bclaws.gov.bc.ca/civix/document/id/complete/statreg/12001_02 (sha256 5d87c081cb72bd20f6283b0ba511bf103be27a137b0a917e628521f883958f9a); Insurance Act [RSBC 2012] c.1, Part 3, current to 15 December 2026, ss.45, 51, 66, 69 — https://www.bclaws.gov.bc.ca/civix/document/id/complete/statreg/12001_03 (sha256 b26e75de683989f4c9cb94a9f1d1f71972f1a43c7de6fccde54d02bf07e561a9); Insurance Regulation, B.C. Reg. 403/2012, current to 15 December 2026, s.5 — https://www.bclaws.gov.bc.ca/civix/document/id/complete/statreg/403_2012 (sha256 ade33492255552aaf3982845ae0da426249e35ee17ab5b724de01f484488fda2)
- note: The rules on changing and ending a contract are B.C. law only, as the page says. Other provinces were not checked.

## [F-003] Short rate premium said to be higher
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T22:16Z/1915
- date: 2026-12-23
- severity: minor
- status: open
- locus: Changing and ending a contract, refund bullet
- claim: If the insured terminates, the insurer keeps a higher short rate amount.
- evidence: B.C. Statutory Condition 5(3) says the insurer keeps the short rate premium specified in the contract, and does not say how it compares. Conditions 5(2) and 5(3) also let the contract set a minimum retained premium.
- source_rank: 1
- proposed_action: Follow the condition and add the minimum.
- applied: true
- fingerprint: 281c055db0b3

## [F-003/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T22:16Z/1915
- date: 2026-12-23
- resolves: F-003
- status: resolved
- note: Corrected on the page on 23 December 2026.

## [C-002] Comment
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-23T22:16Z/1915
- date: 2026-12-23
- note: The evidence for F-002 says Quebec puts insurance contract rules in its Civil Code. The Civil Code was not read at source, because the official site refused the request. Nothing on the page rests on that remark.

## [C-003] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-23T22:16Z/1915
- date: 2026-12-23
- status_set: verified
- confidence: high
- checks_run: every sentence, table cell and card reread against the cited sources; statements no source supported were cut or reworded; worked numbers unchanged since the previous pass
- sources_checked: IFRS 17 Insurance Contracts (IFRS Foundation, 2026 issued standards), paras 3, 7; App. A; B17-B27 — https://www.ifrs.org/content/dam/ifrs/publications/html-standards/english/2026/issued/ifrs17.html (sha256 81fe96357c6c94d322df581daed3d3ade75c7273274b5fadd232aa4c5239cfdf); Insurance Act [RSBC 2012] c.1, Part 1, current to 15 December 2026, s.1 — https://www.bclaws.gov.bc.ca/civix/document/id/complete/statreg/12001_01 (sha256 35d4067face153e34b531f49450812f442e13259f5376223fff984d7816eae4c); Insurance Act [RSBC 2012] c.1, Part 2, current to 15 December 2026, ss.8, 10, 16(3), 17, 29 (conditions 1, 3, 5), 35(2) — https://www.bclaws.gov.bc.ca/civix/document/id/complete/statreg/12001_02 (sha256 5d87c081cb72bd20f6283b0ba511bf103be27a137b0a917e628521f883958f9a); Insurance Act [RSBC 2012] c.1, Part 3, current to 15 December 2026, ss.45, 51, 66, 69 — https://www.bclaws.gov.bc.ca/civix/document/id/complete/statreg/12001_03 (sha256 b26e75de683989f4c9cb94a9f1d1f71972f1a43c7de6fccde54d02bf07e561a9); Insurance Regulation, B.C. Reg. 403/2012, current to 15 December 2026, s.5 — https://www.bclaws.gov.bc.ca/civix/document/id/complete/statreg/403_2012 (sha256 ade33492255552aaf3982845ae0da426249e35ee17ab5b724de01f484488fda2)
- note: The rules on changing and ending a contract are B.C. law only, as the page says. Other provinces were not checked.
