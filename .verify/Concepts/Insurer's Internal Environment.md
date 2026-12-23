---
target: Concepts/Insurer's Internal Environment.md
created: 2026-12-23
---

## [F-001] Portfolio link opened a different sense
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T22:12Z/dac9
- date: 2026-12-23
- severity: nit
- status: open
- locus: Effect on each use of the data, IFRS 17
- claim: The IFRS 17 portfolio linked to the page on a whole book of business.
- evidence: IFRS 17 paragraph 14 defines a portfolio as contracts with similar risks that are managed together. The Level of Aggregation page explains that portfolio and its groups.
- source_rank: 1
- proposed_action: Link to Level of Aggregation.
- applied: true
- fingerprint: d73a0e6099cb

## [F-001/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T22:12Z/dac9
- date: 2026-12-23
- resolves: F-001
- status: resolved
- note: Corrected on the page on 23 December 2026.

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-23T22:12Z/dac9
- date: 2026-12-23
- status_set: verified
- confidence: high
- checks_run: example recomputed in code; internal changes, department questions and method assumptions read in Friedland; IFRS 17 data requirements read; every link opened
- sources_checked: Friedland, Estimating Unpaid Claims Using Basic Techniques (CAS), PDF pp.33, 50-55, 75-80, 102 — https://www.casact.org/sites/default/files/2021-03/5_Friedland.pdf (sha256 5e9830823346d2001d9bdcebecd0d0d399cac32a9a63d5cf021a6c7f03d50464); Werner & Modlin, Basic Ratemaking (CAS, 5th ed., May 2016), PDF pp.20, 76, 112, 121-122 — https://www.casact.org/sites/default/files/2021-03/5_Werner_Modlin.pdf (sha256 6b214d4db52674df2e83343920c06781e491254bd77f27e32ba312faaff3782c); IFRS 17 Insurance Contracts (IFRS Foundation, 2026 issued standards), paras 14-16, 33(c), B37, B41(c) — https://www.ifrs.org/content/dam/ifrs/publications/html-standards/english/2026/issued/ifrs17.html (sha256 81fe96357c6c94d322df581daed3d3ade75c7273274b5fadd232aa4c5239cfdf)

## [F-002] Unsourced statement about IFRS 17 data
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T22:16Z/1915
- date: 2026-12-23
- severity: nit
- status: open
- locus: Effect on each use of the data, IFRS 17
- claim: IFRS 17 needs data that other work may not.
- evidence: IFRS 17 paragraphs 14-16 require contracts to be divided into portfolios and groups. They do not compare this with other work.
- source_rank: 1
- proposed_action: State the requirement only.
- applied: true
- fingerprint: 74e2b21565af

## [F-002/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T22:16Z/1915
- date: 2026-12-23
- resolves: F-002
- status: resolved
- note: Corrected on the page on 23 December 2026.

## [C-002] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-23T22:16Z/1915
- date: 2026-12-23
- status_set: verified
- confidence: high
- checks_run: every sentence, table cell and card reread against the cited sources; statements no source supported were cut or reworded; worked numbers unchanged since the previous pass
- sources_checked: Friedland, Estimating Unpaid Claims Using Basic Techniques (CAS), PDF pp.33, 50-55, 75-80, 102 — https://www.casact.org/sites/default/files/2021-03/5_Friedland.pdf (sha256 5e9830823346d2001d9bdcebecd0d0d399cac32a9a63d5cf021a6c7f03d50464); Werner & Modlin, Basic Ratemaking (CAS, 5th ed., May 2016), PDF pp.20, 76, 112, 121-122 — https://www.casact.org/sites/default/files/2021-03/5_Werner_Modlin.pdf (sha256 6b214d4db52674df2e83343920c06781e491254bd77f27e32ba312faaff3782c); IFRS 17 Insurance Contracts (IFRS Foundation, 2026 issued standards), paras 14-16, 33(c), B37, B41(c) — https://www.ifrs.org/content/dam/ifrs/publications/html-standards/english/2026/issued/ifrs17.html (sha256 81fe96357c6c94d322df581daed3d3ade75c7273274b5fadd232aa4c5239cfdf)
