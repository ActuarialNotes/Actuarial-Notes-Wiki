---
target: Concepts/Low-Frequency High-Severity Risk.md
created: 2026-12-23
---

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-23T22:12Z/dac9
- date: 2026-12-23
- status_set: verified
- confidence: high
- checks_run: probability and averages recomputed in code; data, pricing and reserving statements read in Friedland, Werner & Modlin, Clark and the CIA note; every link opened
- sources_checked: Friedland, Estimating Unpaid Claims Using Basic Techniques (CAS), PDF pp.35, 38, 102, 431 — https://www.casact.org/sites/default/files/2021-03/5_Friedland.pdf (sha256 5e9830823346d2001d9bdcebecd0d0d399cac32a9a63d5cf021a6c7f03d50464); Werner & Modlin, Basic Ratemaking (CAS, 5th ed., May 2016), PDF pp.109-111 — https://www.casact.org/sites/default/files/2021-03/5_Werner_Modlin.pdf (sha256 6b214d4db52674df2e83343920c06781e491254bd77f27e32ba312faaff3782c); Clark, Basics of Reinsurance Pricing (CAS study note, rev. 2014), s.5A, PDF pp.44-45 — https://www.casact.org/sites/default/files/old/studynotes_clark_2014.pdf (sha256 1c4429fee538cc8d90157c1849ca689a3a2173a2670fc57f212d866b493e2c63); SOA, General Insurance Operations (Study Note, May 2025), PDF p.22 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/study-note/2025-11-gi-201-study-note-gi-operations.pdf (sha256 8c08a87d1564bbc3745ba4bb69e18fdcf361c85eb2135ddbb4f94d84b4130bd2); CIA educational note, Application of IFRS 17 Insurance Contracts (October 2021), PDF p.42 — https://www.casact.org/sites/default/files/2022-05/6C_CIA_IRFS_Ins_Contracts.pdf (sha256 65a95da09b5890eeb227c41adb727139c2e1ee5162b276c77d91d8b591247735); IFRS 17 Insurance Contracts (IFRS Foundation, 2026 issued standards), B40 — https://www.ifrs.org/content/dam/ifrs/publications/html-standards/english/2026/issued/ifrs17.html (sha256 81fe96357c6c94d322df581daed3d3ade75c7273274b5fadd232aa4c5239cfdf)

## [F-001] Large claim and exposure statements went beyond the readings
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T22:16Z/1915
- date: 2026-12-23
- severity: minor
- status: open
- locus: What it means for data, third and fourth bullets
- claim: The actuary compares each large claim with the policy and reinsurance limits, and exposure data can matter more than claims data.
- evidence: Friedland (PDF p.38) lists those limits as considerations in choosing the large claim threshold. Clark (PDF p.44) lists the exposure data a model needs without comparing it with claims data.
- source_rank: 2
- proposed_action: Use the readings' wording.
- applied: true
- fingerprint: 3c042e960f38

## [F-001/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T22:16Z/1915
- date: 2026-12-23
- resolves: F-001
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
- sources_checked: Friedland, Estimating Unpaid Claims Using Basic Techniques (CAS), PDF pp.35, 38, 102, 431 — https://www.casact.org/sites/default/files/2021-03/5_Friedland.pdf (sha256 5e9830823346d2001d9bdcebecd0d0d399cac32a9a63d5cf021a6c7f03d50464); Werner & Modlin, Basic Ratemaking (CAS, 5th ed., May 2016), PDF pp.109-111 — https://www.casact.org/sites/default/files/2021-03/5_Werner_Modlin.pdf (sha256 6b214d4db52674df2e83343920c06781e491254bd77f27e32ba312faaff3782c); Clark, Basics of Reinsurance Pricing (CAS study note, rev. 2014), s.5A, PDF pp.44-45 — https://www.casact.org/sites/default/files/old/studynotes_clark_2014.pdf (sha256 1c4429fee538cc8d90157c1849ca689a3a2173a2670fc57f212d866b493e2c63); SOA, General Insurance Operations (Study Note, May 2025), PDF p.22 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/study-note/2025-11-gi-201-study-note-gi-operations.pdf (sha256 8c08a87d1564bbc3745ba4bb69e18fdcf361c85eb2135ddbb4f94d84b4130bd2); CIA educational note, Application of IFRS 17 Insurance Contracts (October 2021), PDF p.42 — https://www.casact.org/sites/default/files/2022-05/6C_CIA_IRFS_Ins_Contracts.pdf (sha256 65a95da09b5890eeb227c41adb727139c2e1ee5162b276c77d91d8b591247735); IFRS 17 Insurance Contracts (IFRS Foundation, 2026 issued standards), B40 — https://www.ifrs.org/content/dam/ifrs/publications/html-standards/english/2026/issued/ifrs17.html (sha256 81fe96357c6c94d322df581daed3d3ade75c7273274b5fadd232aa4c5239cfdf)
